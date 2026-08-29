"use client";

import { useMemo, useState } from "react";

type Prediction = {
  label: "SPAM" | "NOT SPAM";
  confidence: number;
  reason: string;
};

const spamTerms = [
  "free", "winner", "won", "prize", "cash", "claim", "urgent", "congratulations",
  "offer", "limited time", "click", "buy now", "bonus", "money", "loan",
  "selected", "reward", "gift", "promo", "discount", "guaranteed", "call now",
  "credit", "investment", "earn", "viagra", "lottery", "unsubscribe"
];

const hamTerms = [
  "meeting", "project", "assignment", "class", "tomorrow", "schedule", "report",
  "team", "thanks", "thank you", "please", "attached", "notes", "college",
  "family", "home", "call me", "see you", "work"
];

function classify(text: string): Prediction {
  const normalized = text.toLowerCase().replace(/[^a-z0-9@.\s$₹]/g, " ");
  const words = normalized.split(/\s+/).filter(Boolean);
  if (!words.length) return { label: "NOT SPAM", confidence: 0, reason: "Enter an email to classify it." };

  let spam = 0;
  let ham = 0;
  const hits: string[] = [];

  for (const term of spamTerms) {
    const re = new RegExp(`\\b${term.replace(/[.*+?^${}()|[\]\\]/g, "\\$&")}\\b`, "i");
    if (re.test(normalized)) {
      spam += term.includes(" ") ? 2.5 : 1.8;
      hits.push(term);
    }
  }
  for (const term of hamTerms) {
    if (new RegExp(`\\b${term.replace(/[.*+?^${}()|[\]\\]/g, "\\$&")}\\b`, "i").test(normalized)) ham += 1.1;
  }

  if (/\b\d{4,}\b/.test(normalized)) spam += 1;
  if (/[$₹]\s?\d+|free money|act now|click here/i.test(text)) spam += 2;
  if (/https?:\/\/|www\./i.test(text)) spam += 1.2;
  if (/[!]{2,}/.test(text)) spam += .8;
  if (text === text.toUpperCase() && /[A-Z]/.test(text)) spam += .8;

  const raw = spam - ham;
  const probability = 1 / (1 + Math.exp(-raw / 2.6));
  const label = probability >= .5 ? "SPAM" : "NOT SPAM";
  const confidence = Math.round((label === "SPAM" ? probability : 1 - probability) * 100);

  return {
    label,
    confidence: Math.max(51, Math.min(99, confidence)),
    reason: label === "SPAM"
      ? `Suspicious signals detected${hits.length ? `: ${hits.slice(0, 4).join(", ")}` : "."}`
      : "No strong spam indicators were detected."
  };
}

export default function SpamClassifier() {
  const [text, setText] = useState("");
  const [result, setResult] = useState<Prediction | null>(null);
  const [loading, setLoading] = useState(false);

  const examples = useMemo(() => ({
    spam: "Congratulations! You have won a $1000 cash prize. Claim your reward now by clicking this link. Limited time offer!",
    ham: "Hi team, just a reminder that our project meeting is tomorrow at 10 AM. Please bring the updated report. Thanks!"
  }), []);

  function predict() {
    if (!text.trim()) return;
    setLoading(true);
    setTimeout(() => {
      setResult(classify(text));
      setLoading(false);
    }, 350);
  }

  return (
    <main className="page">
      <nav className="nav">
        <div className="brand"><div className="logo">S</div>SpamIt</div>
        <div className="badge">AI Email Security • Next.js</div>
      </nav>

      <section className="hero">
        <div className="eyebrow">Smart inbox protection</div>
        <h1>Detect <span className="gradient">spam</span> before it reaches you.</h1>
        <p className="subtitle">
          Paste an email or message below. SpamIt analyzes linguistic and suspicious-message
          signals and instantly predicts whether it looks like spam.
        </p>

        <div className="card">
          <div className="card-top">
            <div className="card-title">Email content</div>
            <div className="counter">{text.length}/5000</div>
          </div>
          <textarea
            maxLength={5000}
            value={text}
            onChange={(e) => { setText(e.target.value); setResult(null); }}
            placeholder="Paste the email body here..."
          />
          <div className="actions">
            <button className="secondary" onClick={() => { setText(""); setResult(null); }}>Clear</button>
            <button className="primary" disabled={!text.trim() || loading} onClick={predict}>
              {loading ? "Analyzing…" : "Analyze Email →"}
            </button>
          </div>

          {result && (
            <div className={`result ${result.label === "SPAM" ? "spam" : "ham"}`}>
              <div>
                <h3>{result.label === "SPAM" ? "🚨 Likely Spam" : "✓ Looks Safe"}</h3>
                <p>{result.reason}</p>
              </div>
              <div className="score">{result.confidence}%</div>
            </div>
          )}
        </div>

        <div className="examples">
          <button className="example" onClick={() => { setText(examples.spam); setResult(null); }}>
            <small>Try a spam example</small>
            “Congratulations! You have won a $1000 cash prize…”
          </button>
          <button className="example" onClick={() => { setText(examples.ham); setResult(null); }}>
            <small>Try a normal example</small>
            “Hi team, just a reminder that our project meeting…”
          </button>
        </div>

        <div className="footer">SpamIt • Built with Next.js • Designed for Vercel deployment</div>
      </section>
    </main>
  );
}