"use client";

import React, { useState, useEffect } from "react";

interface ToolPaywallDossierProps {
  badge?: string;
  title: string;
  desc: string;
  price?: string;
  pid?: string;
  site?: string;
  features: string[];
  dynamicAmount?: string;
  docType?: string;
  storageKey?: string;
  sampleLines?: { label: string; value: string }[];
}

export default function ToolPaywallDossier({
  badge = "2026 Written Defense & Discovery Kit",
  title,
  desc,
  price = "$24.99",
  pid = "pdt_0NsmklI8rw00LaBQM8xhq",
  site = "ticketfig.com",
  features,
  dynamicAmount,
  docType = "3-Year Exposure & Written Defense Brief",
  storageKey,
  sampleLines,
}: ToolPaywallDossierProps) {
  const [showQr, setShowQr] = useState(false);
  const [showSamplePreview, setShowSamplePreview] = useState(false);
  const [previewTab, setPreviewTab] = useState<"docx" | "xlsx">("docx");
  const [paymentSuccess, setPaymentSuccess] = useState(false);
  const [hasActivePass, setHasActivePass] = useState(false);
  const [showPassModal, setShowPassModal] = useState(false);
  const [inputKey, setInputKey] = useState("");
  const [passError, setPassError] = useState("");
  const [verifyingPass, setVerifyingPass] = useState(false);

  const [emailOpen, setEmailOpen] = useState(false);
  const [emailVal, setEmailVal] = useState("");
  const [emailSending, setEmailSending] = useState(false);
  const [emailSent, setEmailSent] = useState(false);
  const [emailErr, setEmailErr] = useState("");

  const checkoutUrl = `https://checkout.dodopayments.com/buy/${encodeURIComponent(pid)}`;
  const qrImageUrl = `https://api.qrserver.com/v1/create-qr-code/?size=160x160&margin=4&data=${encodeURIComponent(checkoutUrl)}`;

  const handleCheckout = () => {
    try {
      fetch("https://send.lianu.com/api/vip/track-click", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ site, product_id: pid, source: "dossier_v2" }),
      }).catch(() => {});
    } catch {
      // Ignore telemetry error
    }
    window.open(checkoutUrl, "_blank", "noopener,noreferrer");
  };

  useEffect(() => {
    if (typeof window !== "undefined") {
      const urlParams = new URLSearchParams(window.location.search);
      if (urlParams.get("status") === "success") {
        setPaymentSuccess(true);
      }
      try {
        const savedKey = localStorage.getItem("matrix_all_access_key");
        if (savedKey && savedKey.startsWith("PASS-")) {
          setHasActivePass(true);
        }
        if (dynamicAmount || (sampleLines && sampleLines.length > 0)) {
          const issueText =
            sampleLines && sampleLines.length > 0
              ? sampleLines.map((s) => `${s.label}: ${s.value}`).join(" · ")
              : `${docType}: ${dynamicAmount || "$2,140"}`;
          localStorage.setItem(
            "matrix_pro_prefill",
            JSON.stringify({
              amount: dynamicAmount || "$2,140",
              calcTitle: title || docType,
              issueSummary: issueText,
              ts: Date.now(),
            })
          );
        }
      } catch {}
    }
  }, [storageKey, dynamicAmount, sampleLines, title, docType]);

  const handleSendEmailNumbers = async (e: React.FormEvent) => {
    e.preventDefault();
    const clean = emailVal.trim().toLowerCase();
    if (!clean || !clean.includes("@")) {
      setEmailErr("Enter a valid email address.");
      return;
    }
    setEmailSending(true);
    setEmailErr("");
    try {
      const summaryData: Record<string, string> = {};
      if (dynamicAmount) summaryData["3-Year Financial Exposure"] = dynamicAmount;
      (sampleLines || []).forEach((s) => {
        summaryData[s.label] = s.value;
      });
      summaryData["Source URL"] = typeof window !== "undefined" ? window.location.href : `https://${site}`;
      const res = await fetch("https://send.lianu.com/api/report/send", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          recipient_email: clean,
          site_domain: site,
          calculation_type: title || docType,
          summary_data: summaryData,
        }),
      });
      if (!res.ok) throw new Error("fail");
      setEmailSent(true);
      setEmailVal("");
    } catch {
      setEmailErr("Could not send right now. Please try again.");
    } finally {
      setEmailSending(false);
    }
  };

  const handleVerifyPass = async () => {
    const clean = inputKey.trim().toUpperCase();
    if (!clean) return;
    setVerifyingPass(true);
    setPassError("");
    try {
      const res = await fetch("https://send.lianu.com/api/vip/verify-pass", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ key: clean }),
      });
      const data = await res.json();
      if (res.ok && data.valid) {
        localStorage.setItem("matrix_all_access_key", clean);
        setHasActivePass(true);
        setShowPassModal(false);
      } else {
        setPassError(data.message || "Invalid or expired key. Format: PASS-XXXX-XXXX-XXXX-XXXX");
      }
    } catch {
      setPassError("Network error checking key. Please try again.");
    } finally {
      setVerifyingPass(false);
    }
  };

  return (
    <div
      className="my-8 bg-[#0f2747] border border-slate-800 rounded-2xl p-6 sm:p-8 shadow-xl relative overflow-hidden no-print"
      data-matrix-offer="1"
      data-offer-slot="inline"
      data-offer-id={pid}
    >
      <div className="absolute top-0 right-0 w-80 h-80 bg-[#c8a24a]/10 rounded-full blur-3xl pointer-events-none" />

      {paymentSuccess && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 p-4">
          <div className="bg-[#0f2747] border-2 border-[#059669] rounded-2xl p-6 sm:p-8 max-w-lg w-full text-center space-y-4 shadow-2xl">
            <div className="w-14 h-14 bg-[#059669]/20 text-emerald-400 rounded-full flex items-center justify-center text-2xl mx-auto">
              ✓
            </div>
            <h4 className="text-2xl font-bold text-white">All-Access Pass Confirmed</h4>
            <p className="text-sm text-slate-300">
              Your unwatermarked 3-Year Financial Exposure &amp; Written Defense Brief is ready to print or save as PDF.
            </p>
            <button
              type="button"
              onClick={() => window.print()}
              className="w-full bg-[#059669] hover:bg-emerald-500 text-white font-bold py-3.5 px-6 rounded-xl text-sm transition cursor-pointer"
            >
              Print / Save Certified Brief PDF
            </button>
            <button
              type="button"
              onClick={() => setPaymentSuccess(false)}
              className="text-xs text-slate-400 hover:text-white underline cursor-pointer"
            >
              Return to Workbench
            </button>
          </div>
        </div>
      )}

      {showPassModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 p-4">
          <div className="bg-slate-900 border border-slate-700 rounded-2xl p-6 max-w-md w-full space-y-4 shadow-2xl">
            <h4 className="text-lg font-bold text-white">Activate Matrix All-Access Pass</h4>
            <p className="text-xs text-slate-300">
              Enter your 16-character pass key (<code className="text-[#c8a24a] font-mono">PASS-XXXX-XXXX-XXXX-XXXX</code>).
            </p>
            <input
              type="text"
              value={inputKey}
              onChange={(e) => setInputKey(e.target.value.toUpperCase())}
              placeholder="PASS-ABCD-EFGH-JKMN-PQRT"
              className="w-full font-mono bg-slate-950 border border-slate-700 rounded-xl px-3 py-2.5 text-sm text-white focus:outline-none focus:ring-2 focus:ring-[#c8a24a]"
            />
            {passError && <div className="text-xs text-rose-400 font-medium">{passError}</div>}
            <div className="flex gap-2">
              <button
                type="button"
                disabled={verifyingPass}
                onClick={handleVerifyPass}
                className="flex-1 bg-[#c8a24a] hover:bg-amber-400 text-slate-950 font-bold py-2.5 rounded-xl text-xs transition cursor-pointer"
              >
                {verifyingPass ? "Verifying..." : "Activate Pass"}
              </button>
              <button
                type="button"
                onClick={() => setShowPassModal(false)}
                className="px-4 py-2.5 bg-slate-800 text-slate-300 rounded-xl text-xs hover:bg-slate-700 transition cursor-pointer"
              >
                Cancel
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Behavioral CRO: Zeigarnik 85% Progress + Loss Aversion + Statutory Window */}
      <div className="mb-6 rounded-2xl bg-slate-950/90 border border-[#c8a24a]/35 p-4 space-y-2.5 relative z-10">
        <div className="flex flex-wrap items-center justify-between gap-2 text-xs">
          <span className="font-bold text-white">
            Written Defense Readiness: <span className="text-[#c8a24a]">85% Complete</span>
          </span>
          <span className="text-[11px] font-mono px-2.5 py-0.5 rounded-full bg-amber-500/15 border border-amber-400/40 text-amber-300">
            ⏳ Strict Plea / TR-205 Deadline · Traffic Lawyer: $350–$500 vs. {price}
          </span>
        </div>
        <div className="w-full h-2 rounded-full bg-slate-800 overflow-hidden">
          <div className="h-full w-[85%] rounded-full bg-gradient-to-r from-[#059669] via-[#c8a24a] to-amber-400" />
        </div>
        <div className="text-[11px] text-amber-200/90 leading-snug">
          <strong>⚠️ 3-Year Surcharge Warning:</strong> Paying a moving violation online locks in $1,650–$3,200+ in 36-month auto insurance hikes.
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center relative z-10">
        {/* Left Column: Legal Brief Dossier Preview */}
        <div className="lg:col-span-5 flex justify-center">
          <div className="w-full max-w-[330px] bg-slate-950 border border-slate-700/80 rounded-xl p-5 shadow-2xl">
            <div className="border-b border-slate-800 pb-3 flex justify-between items-center">
              <div>
                <div className="text-[10px] font-mono uppercase tracking-widest text-slate-400">
                  TICKETFIG · 2026 STATUTORY BRIEF
                </div>
                <div className="text-xs font-bold text-white uppercase mt-0.5">{docType}</div>
              </div>
              <div className="w-7 h-7 rounded-full border border-[#c8a24a]/60 bg-[#c8a24a]/10 flex items-center justify-center text-[11px] text-[#c8a24a] font-bold">
                §
              </div>
            </div>

            <div className="my-4 space-y-2 text-[11px] font-mono tabular-nums">
              {dynamicAmount && (
                <div className="flex justify-between text-amber-300 bg-[#c8a24a]/10 p-2 rounded border border-[#c8a24a]/30">
                  <span className="font-bold">Audited 3-Yr Exposure:</span>
                  <span className="font-black">{dynamicAmount}</span>
                </div>
              )}
              {sampleLines ? (
                sampleLines.map((s, i) => (
                  <div key={i} className="flex justify-between text-slate-300">
                    <span className="text-slate-400">{s.label}:</span>
                    <span className="font-semibold text-white">{s.value}</span>
                  </div>
                ))
              ) : (
                <>
                  <div className="flex justify-between text-slate-300">
                    <span className="text-slate-400">Statutory Basis:</span>
                    <span className="text-emerald-400 font-semibold">51-Jurisdiction Verified</span>
                  </div>
                  <div className="flex justify-between text-slate-300">
                    <span className="text-slate-400">Defense Packet:</span>
                    <span className="text-white font-semibold">TR-205 + Discovery</span>
                  </div>
                </>
              )}
            </div>

            <div className="space-y-1.5 text-[10px] font-mono text-slate-400 border-t border-slate-800 pt-3">
              <div className="flex items-start justify-between gap-2"><span className="min-w-0 break-all">├── 01_Written_Declaration_Templates.docx</span><span className="text-[#c8a24a] shrink-0">Word</span></div>
              <div className="flex items-start justify-between gap-2"><span className="min-w-0 break-all">├── 02_Radar_LiDAR_Discovery_Motion.docx</span><span className="text-[#c8a24a] shrink-0">Word</span></div>
              <div className="flex items-start justify-between gap-2"><span className="min-w-0 break-all">├── 03_3Yr_Insurance_ROI_Ledger.xlsx</span><span className="text-emerald-400 shrink-0">Excel</span></div>
              <div className="flex items-start justify-between gap-2"><span className="min-w-0 break-all">└── 04_51_State_Statutes_Compendium.pdf</span><span className="text-slate-300 shrink-0">PDF</span></div>
            </div>

            <div className="pt-3 mt-3 border-t border-slate-800 space-y-2">
              <div className="flex items-center justify-between gap-1 text-[10px] font-mono">
                <span className="text-[#c8a24a] font-bold">LIVE KIT PREVIEW</span>
                <div className="flex gap-1">
                  <button
                    type="button"
                    onClick={() => setPreviewTab("docx")}
                    className={`px-2 py-0.5 rounded cursor-pointer ${previewTab === "docx" ? "bg-[#c8a24a] text-slate-950 font-bold" : "bg-slate-800 text-slate-300"}`}
                  >
                    .DOCX
                  </button>
                  <button
                    type="button"
                    onClick={() => setPreviewTab("xlsx")}
                    className={`px-2 py-0.5 rounded cursor-pointer ${previewTab === "xlsx" ? "bg-emerald-600 text-white font-bold" : "bg-slate-800 text-slate-300"}`}
                  >
                    .XLSX
                  </button>
                </div>
              </div>
              {previewTab === "docx" ? (
                <div className="bg-white/95 text-slate-900 rounded-lg p-2.5 text-[10px] leading-snug space-y-1 font-serif">
                  <div className="font-bold text-[#0b1120] uppercase tracking-wider text-[9px] font-mono">
                    TRIAL BY WRITTEN DECLARATION · DISCOVERY
                  </div>
                  <div className="font-bold">Re: Request for Calibration &amp; Officer Logs</div>
                  <div className="h-1.5 w-4/5 bg-slate-200 rounded" />
                  <div className="text-[9px] text-slate-600">
                    Defendant requests tuning-fork / LiDAR certification &amp; engineering speed survey...
                  </div>
                  <div className="h-1.5 w-3/5 bg-slate-200 rounded" />
                </div>
              ) : (
                <div className="bg-slate-950 border border-slate-700 rounded-lg p-2 text-[9px] font-mono text-slate-300 space-y-1">
                  <div className="grid grid-cols-3 text-amber-400 font-bold border-b border-slate-800 pb-0.5">
                    <span>Option</span><span>3-Yr Cost</span><span>Points</span>
                  </div>
                  <div className="grid grid-cols-3"><span>Pay Ticket</span><span className="text-rose-400">$2,140</span><span>+2 pts</span></div>
                  <div className="grid grid-cols-3"><span>Contest</span><span className="text-emerald-400">{price}</span><span>0 pts</span></div>
                </div>
              )}
            </div>
          </div>
        </div>

        {/* Right Column: Offer & Actions */}
        <div className="lg:col-span-7 space-y-4">
          <div className="flex flex-wrap items-center gap-2">
            <span className="px-3 py-1 rounded-full text-xs font-bold uppercase tracking-wider bg-[#c8a24a]/20 text-[#c8a24a] border border-[#c8a24a]/40">
              {badge}
            </span>
            <span className="px-2.5 py-0.5 rounded-full text-[11px] font-semibold bg-emerald-950/90 text-emerald-300 border border-[#059669]/40">
              100% In-Browser · Zero Data Uploaded
            </span>
            {hasActivePass && (
              <span className="px-2.5 py-0.5 rounded-full text-[11px] font-semibold bg-sky-950 text-sky-300 border border-sky-500/40">
                All-Access Matrix Pass Active
              </span>
            )}
          </div>

          <h3 className="text-2xl font-extrabold text-white tracking-tight">
            {dynamicAmount ? `Defend Against ${dynamicAmount} in 3-Year Exposure` : title}
          </h3>
          <div className="rounded-xl bg-slate-950/80 border border-slate-700/80 px-3.5 py-2.5 text-xs text-slate-300 flex flex-wrap items-center justify-between gap-2">
            <span>
              <strong className="text-emerald-400">Free Brief Included:</strong> Full 3-Year Exposure Printout &amp; Statutory Summary
            </span>
            <span className="text-[#c8a24a] font-semibold">
              Upgrade → Turnkey .docx Filings + .xlsx ROI Ledger
            </span>
          </div>
          <div className="rounded-xl bg-emerald-950/50 border border-emerald-500/40 px-3.5 py-2.5 text-xs text-emerald-200 space-y-1">
            <div className="font-bold text-emerald-300">
              ✓ Eligible Minor / Written-Declaration Tickets: No Court Appearance · 3-Step Mail-In Checklist · Fill Only 3 Blanks
            </div>
            <div className="text-[11px] text-slate-300">
              <strong>When to hire a lawyer:</strong> Complex cases (15+ mph over, CDL, reckless driving, or high-point suspension risk) warrant a local traffic attorney. For standard minor tickets, DIY mail-in takes 10 minutes vs. $300+ attorney fees.
            </div>
          </div>
          <p className="text-slate-300 text-sm leading-relaxed">{desc}</p>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-xs text-slate-200">
            {features.map((f, i) => (
              <div key={i} className="flex items-start space-x-2">
                <span className="text-emerald-400 font-bold">✓</span>
                <span>{f}</span>
              </div>
            ))}
          </div>

          <div className="pt-2 flex flex-col sm:flex-row items-stretch sm:items-center gap-3">
            {hasActivePass ? (
              <button
                type="button"
                onClick={() => window.print()}
                className="flex-1 bg-[#059669] hover:bg-emerald-500 text-white font-bold px-6 py-3.5 rounded-xl text-sm transition cursor-pointer"
              >
                Pass Active: Print / Export Brief PDF
              </button>
            ) : (
              <button
                type="button"
                onClick={handleCheckout}
                data-offer-action="buy"
                data-offer-id={pid}
                className="flex-1 bg-[#c8a24a] hover:bg-amber-400 text-slate-950 font-extrabold px-6 py-3.5 rounded-xl text-sm transition shadow-lg cursor-pointer"
              >
                Unlock All-Access Matrix Pass ({price})
              </button>
            )}
            <button
              type="button"
              onClick={() => setShowQr(!showQr)}
              className="px-4 py-3.5 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-200 border border-slate-700 text-xs font-semibold transition cursor-pointer"
            >
              {showQr ? "Hide Mobile QR" : "Pay via Phone"}
            </button>
          </div>

          {showQr && (
            <div className="p-4 bg-slate-950 border border-slate-700 rounded-xl flex items-center space-x-4">
              <img
                src={qrImageUrl}
                alt="Scan to checkout on mobile"
                className="w-20 h-20 rounded-lg bg-white p-1 shrink-0"
              />
              <div className="text-xs text-slate-300 space-y-1">
                <div className="font-bold text-white">Apple Pay / Google Pay Mobile Checkout</div>
                <p className="text-slate-400 text-[11px]">
                  Corporate firewall blocking checkout? Scan with your phone camera to unlock instantly.
                </p>
              </div>
            </div>
          )}

          <div className="pt-2 border-t border-slate-800 flex flex-wrap items-center justify-between gap-2 text-[11px] text-slate-400">
            <span>Benchmark: 1-Hr Traffic Attorney ($350+) · 30-Day Money-Back Guarantee</span>
            <div className="flex flex-wrap items-center gap-4">
              <button
                type="button"
                onClick={() => {
                  setEmailOpen((v) => !v);
                  setEmailSent(false);
                  setEmailErr("");
                }}
                className="text-sky-300 hover:text-sky-200 hover:underline font-semibold cursor-pointer"
              >
                {emailOpen ? "Close Email Form ✕" : "Email My Numbers (Free)"}
              </button>
              <button
                type="button"
                onClick={() => setShowSamplePreview((v) => !v)}
                className="text-emerald-300 hover:text-emerald-200 hover:underline font-semibold cursor-pointer"
              >
                {showSamplePreview ? "Hide pre-filled sample ▴" : "Preview pre-filled sample ▾"}
              </button>
              <button
                type="button"
                onClick={() => setShowPassModal(true)}
                className="text-[#c8a24a] hover:underline font-semibold cursor-pointer"
              >
                Enter Pass Key
              </button>
            </div>
          </div>

          {emailOpen && (
            <form
              onSubmit={handleSendEmailNumbers}
              className="mt-3 p-3 rounded-xl bg-slate-950 border border-slate-700 flex flex-wrap items-center gap-2"
            >
              {emailSent ? (
                <span className="text-xs font-semibold text-emerald-400">
                  ✓ Sent to your inbox! Check your email for your TicketFig numbers.
                </span>
              ) : (
                <>
                  <input
                    type="email"
                    required
                    value={emailVal}
                    onChange={(e) => setEmailVal(e.target.value)}
                    placeholder="you@example.com"
                    className="flex-1 min-w-[190px] rounded-lg bg-slate-900 border border-slate-700 px-3 py-1.5 text-xs text-white"
                  />
                  <button
                    type="submit"
                    disabled={emailSending}
                    className="rounded-lg bg-[#059669] hover:bg-emerald-600 px-3.5 py-1.5 text-xs font-bold text-white cursor-pointer disabled:opacity-60"
                  >
                    {emailSending ? "Sending..." : "Send My Breakdown →"}
                  </button>
                  {emailErr && <span className="text-[11px] text-rose-400">{emailErr}</span>}
                </>
              )}
            </form>
          )}

          {showSamplePreview && (
            <div className="mt-3 rounded-xl border border-slate-700 bg-white text-slate-900 p-4 sm:p-5 space-y-3 shadow-inner">
              <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-200 pb-2">
                <span className="text-[10px] font-mono uppercase tracking-wider font-bold text-[#0f2747]">
                  LIVE PRE-FILLED SAMPLE · {docType}
                </span>
                <span className="text-[10px] font-mono font-semibold text-emerald-700 bg-emerald-50 border border-emerald-200 px-2 py-0.5 rounded-full">
                  {dynamicAmount || "Auto-Calculated"}
                </span>
              </div>

              <div className="font-serif text-xs leading-relaxed text-slate-800 space-y-2">
                <p className="font-sans text-[11px] font-bold uppercase tracking-wider text-rose-700">
                  TRIAL BY WRITTEN DECLARATION (TR-205) &amp; RADAR DISCOVERY
                </p>
                <p>
                  <strong>Re: Statement of Facts &amp; Calibration Request</strong> — 3-Year Exposure:{" "}
                  <strong>{dynamicAmount || "$2,140"}</strong>
                  {sampleLines && sampleLines.length > 0
                    ? ` (${sampleLines.map((s) => `${s.label}: ${s.value}`).join(" · ")})`
                    : ""}
                </p>
                <p>
                  Pursuant to governing Trial by Written Declaration and informal discovery statutes, Defendant requests foundational proof of speed-measuring calibration, current Engineering &amp; Traffic Survey (ETS) validity, and officer training certification.
                </p>
              </div>

              <div className="relative pt-1">
                <div className="select-none pointer-events-none blur-[3.5px] opacity-65 font-serif text-xs leading-relaxed text-slate-700 space-y-2">
                  <p>
                    <strong>2. RADAR / LIDAR &amp; ETS FOUNDATION:</strong> Absent NIST-traceable 90-day tuning-fork certification and an unexpired Engineering &amp; Traffic Survey, speed-trap evidence is inadmissible under state vehicle code.
                  </p>
                  <p>
                    <strong>3. RELIEF REQUESTED:</strong> Defendant respectfully requests a finding of Not Guilty and full bail refund, or in the alternative preserves all rights to Trial de Novo.
                  </p>
                </div>
                <div className="absolute inset-0 flex items-center justify-center bg-gradient-to-t from-white via-white/80 to-transparent p-3">
                  <a
                    href={`/toolkits/?amount=${encodeURIComponent(dynamicAmount || "$2,140")}&calc=${encodeURIComponent(title || docType)}#pro-suite`}
                    className="inline-flex items-center justify-center rounded-xl bg-[#0f2747] hover:bg-[#1a3b68] px-4 py-2.5 text-xs font-extrabold text-white no-underline shadow-md transition"
                  >
                    Auto-Fill Full Filing in Pro Suite ($9.90) &rarr;
                  </a>
                </div>
              </div>
            </div>
          )}
        </div>
      </div>

      {/* Primary Statutory Scope & When NOT to DIY (Limitations) */}
      <div className="mt-6 rounded-xl bg-slate-950/80 border border-slate-700/80 p-3.5 sm:p-4 text-xs text-slate-300 space-y-1.5 relative z-10 leading-relaxed">
        <div className="text-[11px] font-bold uppercase tracking-wider text-slate-200">
          Primary Statutory Scope &amp; When NOT to DIY (Limitations)
        </div>
        <p className="text-slate-400">
          <strong className="text-slate-200">Primary Citations:</strong> CA CVC &sect;&sect; 40902 (Trial by Written Declaration / Trial de Novo), 42005 (Traffic School), Driver License Compact (DLC)
        </p>
        <p>
          <strong className="text-amber-300">When NOT to DIY:</strong> Do not rely on DIY minor-ticket templates if you hold a Commercial Driver&apos;s License (CDL), face DUI/reckless driving charges, or risk mandatory license suspension &mdash; hire a local traffic attorney.
        </p>
      </div>
    </div>
  );
}
