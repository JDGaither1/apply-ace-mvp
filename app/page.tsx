import Link from "next/link";

export default function Home() {
  return (
    <div style={{ background: "#f9f6f1", minHeight: "100vh", fontFamily: "system-ui, sans-serif", display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", padding: "40px 24px", textAlign: "center" }}>
      <div style={{ width: 48, height: 48, borderRadius: 12, background: "#c96442", display: "flex", alignItems: "center", justifyContent: "center", marginBottom: 24, boxShadow: "0 4px 16px rgba(201,100,66,0.3)" }}>
        <svg width="24" height="24" viewBox="0 0 16 16" fill="none"><path d="M8 2L13 6V14H3V6L8 2Z" stroke="white" strokeWidth="1.5" strokeLinejoin="round"/><path d="M6 14V9H10V14" stroke="white" strokeWidth="1.5" strokeLinejoin="round"/></svg>
      </div>
      <h1 style={{ fontFamily: "Georgia, serif", fontSize: "clamp(32px, 5vw, 56px)", fontWeight: 700, color: "#2c2420", marginBottom: 16, letterSpacing: "-0.02em", lineHeight: 1.1 }}>
        Ace every application.<br /><span style={{ color: "#c96442" }}>Land more interviews.</span>
      </h1>
      <p style={{ fontSize: 18, color: "#6b5e58", maxWidth: 480, marginBottom: 36, lineHeight: 1.7 }}>
        Paste your resume and a job description. Get an ATS-optimized resume, tailored cover letter, and match score in under 30 seconds.
      </p>
      <Link href="/dashboard" style={{ display: "inline-flex", alignItems: "center", gap: 8, background: "#c96442", color: "#fff", textDecoration: "none", borderRadius: 8, padding: "14px 32px", fontSize: 16, fontWeight: 500, boxShadow: "0 2px 12px rgba(201,100,66,0.35)" }}>
        Get started — it's free
      </Link>
      <p style={{ fontSize: 13, color: "#a0948e", marginTop: 16 }}>No account required · Takes 30 seconds</p>
    </div>
  );
}
