import { useState } from "react";
import { Link } from "react-router-dom";
import { HiOutlineArrowLeft, HiOutlineShieldCheck } from "react-icons/hi";

const sections = [
  {
    id: "intro",
    num: "01",
    title: "Introduction",
    body: [
      "KRYVEX Crypto Trading operates an AI-powered digital asset analytics, automated signal, and portfolio execution platform. This Privacy Policy explains what information we collect, how we safeguard it, and the rights available to you when using our website, live TradingView market tools, and trading dashboards.",
      "By accessing KRYVEX, registering an account, or connecting a read/trade-only exchange API key, you agree to the practices described in this Policy.",
    ],
  },
  {
    id: "collect",
    num: "02",
    title: "Information We Collect",
    bullets: [
      "Account & Contact Details: Name, email address, and support inquiries submitted via our registration or contact forms.",
      "Non-Custodial Exchange API Keys: Encrypted, trade-only API credentials. We never request or store withdrawal permissions or private wallet seed phrases.",
      "Public Blockchain Identifiers: Public wallet addresses you voluntarily submit for portfolio tracking or on-chain verification.",
      "Usage & Telemetry Data: Browser type, IP-derived region, session logs, and platform performance metrics used strictly for security and latency optimization.",
    ],
  },
  {
    id: "usage",
    num: "03",
    title: "How We Use Your Data",
    bullets: [
      "Delivering real-time AI breakout alerts, bot guardrails, and sub-millisecond order routing.",
      "Securing user accounts with 2FA, anomaly detection, and anti-abuse monitoring.",
      "Responding to trading desk inquiries, technical support tickets, and product updates you subscribe to.",
      "Complying with applicable financial, cybersecurity, and regulatory obligations.",
    ],
  },
  {
    id: "security",
    num: "04",
    title: "Custody & API Security",
    body: [
      "Your digital assets remain under your own custody at all times. Exchange API keys are encrypted at rest with AES-256 and restricted strictly to market data and trade execution.",
      "On-chain blockchain transactions are public and immutable once broadcast. We never sell, rent, or trade your personal information with third-party brokers or advertisers.",
    ],
  },
  {
    id: "rights",
    num: "05",
    title: "Your Rights & Contact",
    body: [
      "You may request access, correction, export, or deletion of your personal account data at any time, or unsubscribe from market intelligence emails with a single click.",
      "For privacy requests or security inquiries, reach our compliance team at support@KRYVEXtrading.io.",
    ],
  },
];

export default function Privacy() {
  const [activeId, setActiveId] = useState(sections[0].id);

  return (
    <section
      style={{
        background:
          "linear-gradient(180deg, #000000 0%, #07030e 50%, #000000 100%)",
      }}
      className="relative isolate min-h-screen pt-28 pb-24 text-white overflow-hidden"
    >
      <div className="pointer-events-none absolute inset-0 -z-10 overflow-hidden">
        <div className="absolute -top-24 left-[12%] w-[420px] h-[420px] rounded-full bg-purple-600/20 blur-[140px]" />
        <div className="absolute bottom-10 right-[10%] w-[360px] h-[360px] rounded-full bg-[#eaff00]/[0.05] blur-[140px]" />
      </div>

      <div className="w-full max-w-[1440px] mx-auto px-4 sm:px-8 lg:px-12">
        {/* Top Back Link + Header */}
        <div className="mb-12">
          <Link
            to="/"
            className="inline-flex items-center gap-2 text-xs font-mono uppercase tracking-[0.16em] text-zinc-400 hover:text-[#eaff00] transition-colors mb-6"
          >
            <HiOutlineArrowLeft className="w-4 h-4" />
            Back to Home
          </Link>

          <div className="flex flex-wrap items-center gap-3 mb-3">
            <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-purple-950/60 border border-purple-400/35 text-[10px] font-mono font-bold uppercase tracking-[0.18em] text-[#eaff00]">
              <HiOutlineShieldCheck className="w-3.5 h-3.5" />
              Data &amp; Custody Protection
            </span>
            <span className="text-xs font-mono text-zinc-500">
              Updated 2026
            </span>
          </div>

          <h1 className="font-heading text-4xl sm:text-5xl font-extrabold tracking-tight text-white">
            Privacy{" "}
            <span className="bg-gradient-to-r from-purple-400 via-fuchsia-400 to-[#eaff00] bg-clip-text text-transparent">
              Policy
            </span>
          </h1>
          <p className="mt-3 text-sm text-zinc-400 max-w-2xl leading-relaxed">
            How KRYVEX Crypto Trading protects your account details,
            non-custodial exchange API keys, and on-chain privacy.
          </p>
        </div>

        {/* Main 2-Column Layout */}
        <div className="grid lg:grid-cols-12 gap-8 items-start">
          {/* Left TOC */}
          <aside className="lg:col-span-4 lg:sticky lg:top-28 rounded-2xl bg-[#090414]/90 border border-purple-500/25 p-5">
            <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-purple-300 mb-4">
              Sections
            </p>
            <nav className="space-y-1.5">
              {sections.map((s) => {
                const active = activeId === s.id;
                return (
                  <a
                    key={s.id}
                    href={`#${s.id}`}
                    onClick={() => setActiveId(s.id)}
                    className={`flex items-center gap-3 px-3.5 py-2.5 rounded-xl text-xs sm:text-sm transition-colors ${
                      active
                        ? "bg-purple-500/20 text-[#eaff00] border border-[#eaff00]/35 font-semibold"
                        : "text-zinc-400 hover:text-white hover:bg-white/[0.03]"
                    }`}
                  >
                    <span className="font-mono text-[11px] opacity-80">
                      {s.num}
                    </span>
                    <span>{s.title}</span>
                  </a>
                );
              })}
            </nav>
          </aside>

          {/* Right Policy Cards */}
          <div className="lg:col-span-8 space-y-5">
            {sections.map((s) => (
              <article
                key={s.id}
                id={s.id}
                className="scroll-mt-28 rounded-2xl bg-[#07050c] border border-white/[0.08] p-6 sm:p-8"
              >
                <div className="flex items-center gap-3 mb-4">
                  <span className="font-mono text-xs font-bold text-[#eaff00]">
                    {s.num}
                  </span>
                  <h2 className="font-heading text-xl sm:text-2xl font-bold text-white">
                    {s.title}
                  </h2>
                </div>

                {s.body && (
                  <div className="space-y-3 text-sm leading-relaxed text-zinc-300/90">
                    {s.body.map((p) => (
                      <p key={p}>{p}</p>
                    ))}
                  </div>
                )}

                {s.bullets && (
                  <ul className="space-y-2.5 text-sm leading-relaxed text-zinc-300/90">
                    {s.bullets.map((b) => (
                      <li key={b} className="flex items-start gap-2.5">
                        <span className="mt-2 w-1.5 h-1.5 rounded-full bg-[#eaff00] shrink-0" />
                        <span>{b}</span>
                      </li>
                    ))}
                  </ul>
                )}
              </article>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
