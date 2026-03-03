import { NextRequest, NextResponse } from "next/server";
import { fetchRepoFiles } from "../../lib/github";
import { roastCode } from "../../lib/groq";

export async function POST(req: NextRequest) {
  try {
    const { url } = await req.json();

    if (!url) {
      return NextResponse.json(
        { error: "GitHub URL is required" },
        { status: 400 },
      );
    }

    const { repoName, code } = await fetchRepoFiles(url);

    if (!code) {
      return NextResponse.json(
        { error: "Could not fetch repo files" },
        { status: 400 },
      );
    }

    const roast = await roastCode(repoName, code);

    return NextResponse.json({ roast, repoName });
  } catch (err: unknown) {
    const message = err instanceof Error ? err.message : "Something went wrong";
    return NextResponse.json({ error: message }, { status: 500 });
  }
}
