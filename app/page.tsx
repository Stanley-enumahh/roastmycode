"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";

export default function Home() {
  const [url, setUrl] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const router = useRouter();

  async function handleRoast() {
    if (!url) return;
    setLoading(true);
    setError("");
    try {
      const res = await fetch("/api/roast", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ url }),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error);
      const encoded = encodeURIComponent(
        JSON.stringify({ roast: data.roast, repoName: data.repoName }),
      );
      router.push(`/roast?data=${encoded}`);
    } catch (err: unknown) {
      setError(err instanceof Error ? err.message : "Something went wrong");
    } finally {
      setLoading(false);
    }
  }

  return (
    <main
      style={{
        minHeight: "100vh",
        background: "#ffffff",
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        justifyContent: "center",
        padding: "24px 20px",
        fontFamily: "var(--font-dm-sans)",
      }}
    >
      {/* Badge */}
      <div
        style={{
          display: "inline-flex",
          alignItems: "center",
          gap: 8,
          background: "#fff0f0",
          border: "1px solid #ffcccc",
          borderRadius: 100,
          padding: "6px 16px",
          marginBottom: 28,
        }}
      >
        <span style={{ fontSize: 14 }}>🔥</span>
        <span
          style={{
            fontSize: 11,
            color: "#cc0000",
            fontFamily: "var(--font-dm-mono)",
            letterSpacing: 1,
            fontWeight: 600,
          }}
        >
          SAVAGE MODE — ALWAYS ON
        </span>
      </div>

      {/* Title */}
      <h1
        style={{
          fontSize: "clamp(52px, 12vw, 120px)",
          fontWeight: 800,
          color: "#0a0a0a",
          textAlign: "center",
          lineHeight: 0.95,
          letterSpacing: -4,
          marginBottom: 20,
        }}
      >
        roast<span style={{ color: "#e63333" }}>my</span>code
      </h1>

      <p
        style={{
          fontSize: "clamp(14px, 2vw, 17px)",
          color: "#666",
          textAlign: "center",
          marginBottom: 40,
          maxWidth: 420,
          lineHeight: 1.7,
          padding: "0 8px",
        }}
      >
        Paste your GitHub repo, that your dog water code, let's see if it
        survives
      </p>

      {/* Input */}
      <div
        style={{
          width: "100%",
          maxWidth: 560,
          display: "flex",
          flexDirection: "column",
          gap: 10,
          padding: "0 4px",
        }}
      >
        <div
          className="input-row"
          style={{
            display: "flex",
            flexDirection: "column",
            border: "1.5px solid #e5e5e5",
            borderRadius: 14,
            overflow: "hidden",
            background: "#fafafa",
            transition: "border-color 0.2s",
          }}
        >
          <input
            type="text"
            value={url}
            onChange={(e) => setUrl(e.target.value)}
            onKeyDown={(e) => e.key === "Enter" && handleRoast()}
            placeholder="https://github.com/username/repo"
            style={{
              width: "100%",
              padding: "16px 20px",
              background: "none",
              border: "none",
              outline: "none",
              color: "#0a0a0a",
              fontSize: 14,
              fontFamily: "var(--font-dm-mono)",
            }}
          />
          <button
            onClick={handleRoast}
            disabled={loading || !url}
            style={{
              padding: "15px 28px",
              background: loading ? "#f5f5f5" : "#e63333",
              color: loading ? "#999" : "white",
              border: "none",
              borderTop: "1.5px solid #e5e5e5",
              cursor: loading || !url ? "not-allowed" : "pointer",
              fontSize: 14,
              fontWeight: 700,
              transition: "all 0.2s",
              opacity: !url ? 0.5 : 1,
              width: "100%",
              letterSpacing: 0.3,
            }}
          >
            {loading ? "💀 destroying your code..." : "🔥 roast it"}
          </button>
        </div>

        {error && (
          <p
            style={{
              color: "#e63333",
              fontSize: 12,
              fontFamily: "var(--font-dm-mono)",
              textAlign: "center",
              padding: "4px 0",
            }}
          >
            ⚠ {error}
          </p>
        )}

        <p
          style={{
            color: "#bbb",
            fontSize: 11,
            textAlign: "center",
            fontFamily: "var(--font-dm-mono)",
          }}
        >
          public repos only · results may cause permanent emotional damage
        </p>
      </div>

      {/* Example repos */}
      <div
        style={{
          marginTop: 52,
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          gap: 12,
        }}
      >
        <p
          style={{
            color: "#bbb",
            fontSize: 11,
            fontFamily: "var(--font-dm-mono)",
            letterSpacing: 0.5,
          }}
        >
          sacrifice these if you dare:
        </p>
        <div
          style={{
            display: "flex",
            gap: 8,
            flexWrap: "wrap",
            justifyContent: "center",
            padding: "0 16px",
          }}
        >
          {["vercel/next.js", "tailwindlabs/tailwindcss"].map((repo) => (
            <button
              key={repo}
              onClick={() => setUrl(`https://github.com/${repo}`)}
              style={{
                background: "#fafafa",
                border: "1.5px solid #e5e5e5",
                borderRadius: 8,
                padding: "7px 14px",
                color: "#888",
                fontSize: 11,
                fontFamily: "var(--font-dm-mono)",
                cursor: "pointer",
                transition: "all 0.15s",
              }}
              onMouseEnter={(e) => {
                (e.currentTarget as HTMLButtonElement).style.borderColor =
                  "#e63333";
                (e.currentTarget as HTMLButtonElement).style.color = "#e63333";
                (e.currentTarget as HTMLButtonElement).style.background =
                  "#fff5f5";
              }}
              onMouseLeave={(e) => {
                (e.currentTarget as HTMLButtonElement).style.borderColor =
                  "#e5e5e5";
                (e.currentTarget as HTMLButtonElement).style.color = "#888";
                (e.currentTarget as HTMLButtonElement).style.background =
                  "#fafafa";
              }}
            >
              {repo}
            </button>
          ))}
        </div>
      </div>

      {/* Footer note */}
      <p
        style={{
          marginTop: 36,
          fontSize: 11,
          color: "#ddd",
          fontFamily: "var(--font-dm-mono)",
        }}
      >
        built by stanlee
      </p>

      <style>{`
        @media (min-width: 500px) {
          .input-row { flex-direction: row !important; }
          .input-row button {
            border-top: none !important;
            border-left: 1.5px solid #e5e5e5 !important;
            width: auto !important;
            white-space: nowrap;
          }
        }
        input::placeholder { color: #bbb; }
      `}</style>
    </main>
  );
}
