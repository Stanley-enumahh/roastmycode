import axios from "axios";

const GITHUB_API = "https://api.github.com";

const IGNORED = [
  "node_modules",
  ".next",
  ".git",
  "dist",
  "build",
  ".cache",
  "pnpm-lock.yaml",
  "package-lock.json",
  "yarn.lock",
  ".env",
];

const IMPORTANT = [
  "README.md",
  "package.json",
  "next.config",
  "vite.config",
  "tsconfig.json",
  ".eslintrc",
  "tailwind.config",
];

const headers = {
  Accept: "application/vnd.github.v3+json",
  Authorization: `Bearer ${process.env.GITHUB_TOKEN}`,
};

export function parseGithubUrl(url: string) {
  const match = url.match(/github\.com\/([^/]+)\/([^/]+)/);
  if (!match) throw new Error("Invalid GitHub URL");
  return { owner: match[1], repo: match[2].replace(".git", "") };
}

async function getTree(owner: string, repo: string) {
  const { data } = await axios.get(
    `${GITHUB_API}/repos/${owner}/${repo}/git/trees/HEAD?recursive=1`,
    { headers },
  );
  return data.tree.filter(
    (f: { type: string; path: string }) =>
      f.type === "blob" && !IGNORED.some((ig) => f.path.includes(ig)),
  );
}

async function getFileContent(owner: string, repo: string, path: string) {
  try {
    const { data } = await axios.get(
      `${GITHUB_API}/repos/${owner}/${repo}/contents/${path}`,
      { headers },
    );
    return Buffer.from(data.content, "base64").toString("utf-8");
  } catch {
    return null;
  }
}

function pickFiles(files: { path: string }[]) {
  const important = files.filter((f) =>
    IMPORTANT.some((i) => f.path.toLowerCase().includes(i.toLowerCase())),
  );
  const source = files.filter(
    (f) =>
      (f.path.startsWith("src/") ||
        f.path.startsWith("app/") ||
        f.path.startsWith("components/")) &&
      (f.path.endsWith(".ts") ||
        f.path.endsWith(".tsx") ||
        f.path.endsWith(".js") ||
        f.path.endsWith(".jsx")),
  );
  const combined = [...important, ...source];
  const unique = combined.filter(
    (f, i, self) => self.findIndex((x) => x.path === f.path) === i,
  );
  return unique.slice(0, 10);
}

export async function fetchRepoFiles(url: string) {
  const { owner, repo } = parseGithubUrl(url);
  const tree = await getTree(owner, repo);
  const picked = pickFiles(tree);

  const files = await Promise.all(
    picked.map(async (f: { path: string }) => {
      const content = await getFileContent(owner, repo, f.path);
      return content ? `// FILE: ${f.path}\n${content}` : null;
    }),
  );

  return {
    repoName: `${owner}/${repo}`,
    code: files.filter(Boolean).join("\n\n---\n\n"),
  };
}
