"use client";
import { useState } from "react";
import Link from "next/link";

export default function DashboardPage() {
  const [resumeText, setResumeText] = useState("");
  const [jobText, setJobText] = useState("");
  const [loading, setLoading] = useState(false);
  const [results, setResults] = useState<null | { resume: string; coverLetter: string; matchScore: number; suggestions: string[]; }>(null);
  const [error, setError] = useState("");
  const [activeTab, setActiveTab] = useState<"resume" | "cover">(
cat > ~/Downloads/apply-ace-mvp/app/dashboard/page.tsx << 'ENDOFFILE'
"use client";
import { useState } from "react";
import Link from "next/link";

export default function DashboardPage() {
  const [resumeText, setResumeText] = useState("");
  const [jobText, setJobText] = useState("");
  const [loading, setLoading] = useState(false);
  const [results, setResults] = useState<null | { resume: string; coverLetter: string; matchScore: number; suggestions: string[]; }>(null);
  const [error, setError] = useState("");
  const [activeTab, setActiveTab] = useState<"resume" | "cover">("resume");
  const [copied, setCopied] = useState<string | null>(null);

  async function handleGenerate() {
    if (!resumeText.trim()) { setError("Please paste your resume text."); return; }
    if (!jobText.trim()) { setError("Please paste the job description."); return; }
    setError(""); setLoading(true); setResults(null);
    try {
      const res = await fetch("/api/generate", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ resumeText, jobDescription: jobText }),
      });
      if (!res.ok) { const d = await res.json(); throw new Error(d.error || "Failed"); }
      setResults(await res.json());
    } catch (err: unknown) {
      setError(err instanceof Error ? err.message : "Something went wrong.");
    } finally { setLoading(false); }
  }

  function copyText(which: string, text: string) {
    navigator.clipboard.writeText(text).catch(() => {});
    setCopied(which);
    setTimeout(() => setCopied(null), 2000);
  }

  const scoreColor = !results ? "#22a06b" : results.matchScore >= 75 ? "#22a06b" : results.matchScore >= 50 ? "#e9740a" : "#e05252";

  return (
    <div style={{ background: "#f9f6f1", minHeight: "100vh", fontFamily: "system-ui, sans-serif" }}>
      <style>{`@keyframes spin { to { transform: rotate(360deg); } }`}</style>
      <div style={{ position: "sticky", top: 0, zIndex: 50, borderBottom: "1px solid #e5dfd6", background: "rgba(249,246,241,0.95)", backdropFilter: "blur(12px)", padding: "0 24px", height: 60, display: "flex", alignItems: "center", justifyContent: "space-between" }}>
        <Link href="/" style={{ display: "flex", alignItems: "center", gap: 10, textDecoration: "none" }}>
          <div style={{ width: 30, height: 30, borderRadius: 8, background: "#c96442", display: "flex", alignItems: "center", justifyContent: "center" }}>
            <svg width="16" height="16" viewBox="0 0 16 16" fill="none"><path d="M8 2L13 6V14H3V6L8 2Z" stroke="white" strokeWidth="1.5" strokeLinejoin="round"/><path d="M6 14V9H10V14" stroke="white" strokeWidth="1.5" strokeLinejoin="round"/></svg>
          </div>
          <span style={{ fontFamily: "Georgia, serif", fontWeight: 700, fontSize: 17, color: "#2c2420" }}>Apply<span style={{ color: "#c96442" }}>Ace</span></span>
        </Link>
        <span style={{ fontSize: 13, color: "#a0948e" }}>Beta</span>
      </div>
      <div style={{ maxWidth: 760, margin: "0 auto", padding: "48px 24px" }}>
        <div style={{ marginBottom: 32 }}>
          <div style={{ fontSize: 12, fontWeight: 600, textTransform: "uppercase", letterSpacing: "0.08em", color: "#c96442", marginBottom: 10 }}>New Application</div>
          <h1 style={{ fontFamily: "Georgia, serif", fontSize: 28, fontWeight: 700, color: "#2c2420", marginBottom: 8 }}>Let's ace this application.</h1>
          <p style={{ color: "#6b5e58", fontSize: 15 }}>Paste your resume and the job description. We'll handle the rest.</p>
        </div>

        {!results ? (
          <div>
            <div style={{ background: "#fff", border: "1px solid #e5dfd6", borderRadius: 12, padding: 24, marginBottom: 20 }}>
              <div style={{ fontSize: 12, fontWeight: 600, textTransform: "uppercase", letterSpacing: "0.08em", color: "#c96442", marginBottom: 12 }}>Step 1 — Your Resume</div>
              <div style={{ fontSize: 13, fontWeight: 500, color: "#6b5e58", marginBottom: 8 }}>Paste your full resume text</div>
              <textarea value={resumeText} onChange={e => setResumeText(e.target.value)} placeholder="Paste your resume here..." rows={10} style={{ width: "100%", background: "#f3efe8", border: "1px solid #e5dfd6", borderRadius: 8, padding: "12px 14px", color: "#2c2420", fontFamily: "monospace", fontSize: 13, outline: "none", resize: "vertical", boxSizing: "border-box", lineHeight: 1.6 }} />
              <p style={{ fontSize: 12, color: "#a0948e", marginTop: 8 }}>Tip: Open your resume, press Cmd+A to select all, Cmd+C to copy, then paste here.</p>
            </div>
            <div style={{ background: "#fff", border: "1px solid #e5dfd6", borderRadius: 12, padding: 24, marginBottom: 20 }}>
              <div style={{ fontSize: 12, fontWeight: 600, textTransform: "uppercase", letterSpacing: "0.08em", color: "#c96442", marginBottom: 12 }}>Step 2 — Job Description</div>
              <div style={{ fontSize: 13, fontWeight: 500, color: "#6b5e58", marginBottom: 8 }}>Paste the full job posting text</div>
              <textarea value={jobText} onChange={e => setJobText(e.target.value)} placeholder="Paste the job description here..." rows={8} style={{ width: "100%", background: "#f3efe8", border: "1px solid #e5dfd6", borderRadius: 8, padding: "12px 14px", color: "#2c2420", fontFamily: "monospace", fontSize: 13, outline: "none", resize: "vertical", boxSizing: "border-box", lineHeight: 1.6 }} />
              <p style={{ fontSize: 12, color: "#a0948e", marginTop: 8 }}>Tip: Go to the job posting, select all the text, copy it, and paste it here.</p>
            </div>
            {error && (
              <div style={{ background: "#fef2f2", border: "1px solid #fecaca", borderRadius: 8, padding: "12px 16px", color: "#dc2626", fontSize: 14, marginBottom: 20 }}>{error}</div>
            )}
            <button onClick={handleGenerate} disabled={loading} style={{ width: "100%", background: loading ? "#e5dfd6" : "#c96442", color: loading ? "#a0948e" : "#fff", border: "none", borderRadius: 8, padding: 15, fontSize: 16, fontWeight: 500, cursor: loading ? "not-allowed" : "pointer", fontFamily: "inherit", display: "flex", alignItems: "center", justifyContent: "center", gap: 10 }}>
              {loading ? "Generating... (10-20 seconds)" : "Generate my application package →"}
            </button>
          </div>
        ) : (
          <div>
            <div style={{ background: "#fff", border: "1px solid #e5dfd6", borderRadius: 12, padding: 24, marginBottom: 20 }}>
              <div style={{ fontSize: 12, fontWeight: 600, textTransform: "uppercase", letterSpacing: "0.08em", color: "#c96442", marginBottom: 16 }}>Match Score</div>
              <div style={{ display: "flex", alignItems: "center", gap: 24, flexWrap: "wrap" }}>
                <div style={{ textAlign: "center" }}>
                  <div style={{ fontFamily: "Georgia, serif", fontSize: 64, fontWeight: 700, color: scoreColor, lineHeight: 1 }}>{results.matchScore}<span style={{ fontSize: 28, color: "#a0948e" }}>%</span></div>
                  <div style={{ fontSize: 13, color: scoreColor, fontWeight: 600, marginTop: 4 }}>{results.matchScore >= 75 ? "Strong match" : results.matchScore >= 50 ? "Good match" : "Needs work"}</div>
                </div>
                <div style={{ flex: 1, minWidth: 180 }}>
                  <div style={{ height: 10, background: "#f3efe8", borderRadius: 5, overflow: "hidden", marginBottom: 8 }}>
                    <div style={{ height: "100%", width: results.matchScore + "%", background: scoreColor, borderRadius: 5 }} />
                  </div>
                  <p style={{ fontSize: 14, color: "#6b5e58", lineHeight: 1.6 }}>Use the rewritten resume and cover letter below. Apply the 3 tips to strengthen your application further.</p>
                </div>
              </div>
            </div>
            <div style={{ background: "#fff", border: "1px solid #e5dfd6", borderRadius: 12, padding: 24, marginBottom: 20 }}>
              <div style={{ fontSize: 12, fontWeight: 600, textTransform: "uppercase", letterSpacing: "0.08em", color: "#c96442", marginBottom: 16 }}>3 Ways to Strengthen Your Candidacy</div>
              {results.suggestions.map((tip, i) => (
                <div key={i} style={{ display: "flex", gap: 14, marginBottom: i < 2 ? 16 : 0, paddingBottom: i < 2 ? 16 : 0, borderBottom: i < 2 ? "1px solid #f3efe8" : "none" }}>
                  <div style={{ width: 26, height: 26, borderRadius: 6, background: "#fdf0eb", border: "1px solid #f0cfc3", display: "flex", alignItems: "center", justifyContent: "center", fontSize: 13, fontWeight: 700, color: "#c96442", flexShrink: 0 }}>{i + 1}</div>
                  <p style={{ fontSize: 14, color: "#6b5e58", lineHeight: 1.7 }}>{tip}</p>
                </div>
              ))}
            </div>
            <div style={{ background: "#fff", border: "1px solid #e5dfd6", borderRadius: 12, padding: 24, marginBottom: 20 }}>
              <div style={{ display: "flex", gap: 4, background: "#f3efe8", borderRadius: 8, padding: 4, marginBottom: 20 }}>
                {(["resume", "cover"] as const).map(t => (
                  <button key={t} onClick={() => setActiveTab(t)} style={{ flex: 1, padding: 8, borderRadius: 6, border: "none", background: activeTab === t ? "#fff" : "transparent", color: activeTab === t ? "#2c2420" : "#a0948e", fontSize: 14, fontWeight: activeTab === t ? 500 : 400, cursor: "pointer", fontFamily: "inherit" }}>
                    {t === "resume" ? "ATS Resume" : "Cover Letter"}
                  </button>
                ))}
              </div>
              <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 10 }}>
                <span style={{ fontSize: 12, fontWeight: 600, textTransform: "uppercase", letterSpacing: "0.08em", color: "#a0948e" }}>{activeTab === "resume" ? "ATS-Optimized Resume" : "Tailored Cover Letter"}</span>
                <button onClick={() => copyText(activeTab, activeTab === "resume" ? results.resume : results.coverLetter)} style={{ fontSize: 13, color: copied === activeTab ? "#c96442" : "#a0948e", background: "none", border: "none", cursor: "pointer", fontFamily: "inherit", fontWeight: 500 }}>
                  {copied === activeTab ? "✓ Copied!" : "⧉ Copy"}
                </button>
              </div>
              <div style={{ background: "#f9f6f1", border: "1px solid #e5dfd6", borderRadius: 8, padding: 16, maxHeight: 400, overflowY: "auto" }}>
                <pre style={{ fontFamily: "monospace", fontSize: 12, color: "#6b5e58", lineHeight: 1.8, whiteSpace: "pre-wrap", wordBreak: "break-word", margin: 0 }}>{activeTab === "resume" ? results.resume : results.coverLetter}</pre>
              </div>
            </div>
            <button onClick={() => { setResults(null); setResumeText(""); setJobText(""); }} style={{ width: "100%", background: "#fff", color: "#2c2420", border: "1px solid #e5dfd6", borderRadius: 8, padding: 13, fontSize: 15, fontWeight: 500, cursor: "pointer", fontFamily: "inherit" }}>↺ Try another job</button>
          </div>
        )}
      </div>
    </div>
  );
}
