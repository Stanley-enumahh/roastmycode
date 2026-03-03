"use client";

import { useSearchParams, useRouter } from "next/navigation";
import { Suspense, useState, useEffect } from "react";

function RoastContent() {
  const params = useSearchParams();
  const router = useRouter();
  const raw = params.get("data");
  const [copied, setCopied] = useState(false);

  // Safe redirect
  useEffect(() => {
    if (!raw) router.push("/");
  }, [raw, router]);

  if (!raw) return null;

  let roast = "";
  let repoName = "";

  try {
    const parsed = JSON.parse(decodeURIComponent(raw));
    roast = parsed.roast;
    repoName = parsed.repoName;
  } catch {
    router.push("/");
    return null;
  }

  const paragraphs = roast.split("\n\n").filter(Boolean);

  function copyRoast() {
    navigator.clipboard.writeText(
      `${repoName} just got roasted on roastmycode 🔥\n\n${roast}`,
    );
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  }

  const tweetText = `My repo just got destroyed by roastmycode 🔥\n\n"${roast.slice(
    0,
    180,
  )}..."\n\nroastmycode.vercel.app`;

  return (
    <main
      style={{
        minHeight: "100vh",
        background: "#ffffff",
        padding: "40px 20px 80px",
        fontFamily: "var(--font-dm-sans)",
      }}
    >
      <div style={{ maxWidth: 700, margin: "0 auto" }}>
        {/* Back */}
        <button
          onClick={() => router.push("/")}
          style={{
            background: "none",
            border: "none",
            color: "#bbb",
            fontSize: 12,
            fontFamily: "var(--font-dm-mono)",
            cursor: "pointer",
            marginBottom: 40,
            padding: 0,
            display: "flex",
            alignItems: "center",
            gap: 6,
            transition: "color 0.15s",
          }}
        >
          ← roast another victim
        </button>

        {/* Repo name */}
        <div style={{ marginBottom: 32 }}>
          <div
            style={{
              display: "flex",
              alignItems: "center",
              gap: 10,
              flexWrap: "wrap",
              marginBottom: 8,
            }}
          >
            <h1
              style={{
                fontSize: "clamp(20px, 4vw, 32px)",
                fontWeight: 800,
                color: "#0a0a0a",
                letterSpacing: -1,
                wordBreak: "break-all",
              }}
            >
              {repoName}
            </h1>
          </div>
          <p
            style={{
              color: "#bbb",
              fontSize: 12,
              fontFamily: "var(--font-dm-mono)",
            }}
          >
            has been reduced to absolute ashes 💀
          </p>
        </div>

        {/* Roast box */}
        <div
          style={{
            background: "#fafafa",
            border: "1.5px solid #e5e5e5",
            borderLeft: "4px solid #e63333",
            borderRadius: 16,
            padding: "clamp(24px, 4vw, 40px)",
            marginBottom: 24,
          }}
        >
          {paragraphs.map((para: string, i: number) => (
            <p
              key={i}
              style={{
                color: i === paragraphs.length - 1 ? "#e63333" : "#333",
                fontSize: "clamp(14px, 2vw, 16px)",
                lineHeight: 1.9,
                marginBottom: i === paragraphs.length - 1 ? 0 : 20,
                fontWeight: i === paragraphs.length - 1 ? 700 : 400,
                fontStyle: i === 0 ? "italic" : "normal",
              }}
            >
              {para}
            </p>
          ))}
        </div>

        {/* Actions */}
        <div style={{ display: "flex", gap: 10, flexWrap: "wrap" }}>
          {/* FIXED ANCHOR */}
          <a
            href={`https://twitter.com/intent/tweet?text=${encodeURIComponent(
              tweetText,
            )}`}
            target="_blank"
            rel="noreferrer"
            style={{
              padding: "12px 22px",
              background: "#fafafa",
              color: "#555",
              border: "1.5px solid #e5e5e5",
              borderRadius: 10,
              fontSize: 13,
              fontWeight: 600,
              textDecoration: "none",
              fontFamily: "var(--font-dm-mono)",
              display: "inline-flex",
              alignItems: "center",
              gap: 6,
              transition: "all 0.15s",
            }}
          >
            share on X
          </a>

          <button
            onClick={() => router.push("/")}
            style={{
              padding: "12px 22px",
              background: "#fafafa",
              color: "#555",
              border: "1.5px solid #e5e5e5",
              borderRadius: 10,
              fontSize: 13,
              fontWeight: 600,
              cursor: "pointer",
              fontFamily: "var(--font-dm-mono)",
            }}
          >
            roast another
          </button>
        </div>

        {/* Footer */}
        <p
          style={{
            marginTop: 48,
            fontSize: 11,
            color: "#ddd",
            fontFamily: "var(--font-dm-mono)",
            textAlign: "center",
          }}
        >
          built by stanley-enumah
        </p>
      </div>
    </main>
  );
}

export default function RoastPage() {
  return (
    <Suspense fallback={null}>
      <RoastContent />
    </Suspense>
  );
}
