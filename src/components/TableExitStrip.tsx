"use client";

import { useState } from "react";

interface TableExitStripProps {
  calculationType: string;
  summaryData: Record<string, string | number | boolean>;
  label?: string;
}

export default function TableExitStrip({
  calculationType,
  summaryData,
  label = "Export this 50-state table / Email your state checklist →",
}: TableExitStripProps) {
  const [email, setEmail] = useState("");
  const [status, setStatus] = useState<"idle" | "sending" | "sent" | "error">("idle");
  const [errorMsg, setErrorMsg] = useState("");

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    const trimmed = email.trim();
    if (!trimmed || !trimmed.includes("@")) {
      setErrorMsg("Enter a valid email address.");
      setStatus("error");
      return;
    }
    setStatus("sending");
    setErrorMsg("");

    try {
      const res = await fetch("https://send.lianu.com/api/report/send", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          recipient_email: trimmed,
          site_domain: "ticketfig.com",
          calculation_type: calculationType,
          summary_data: summaryData,
        }),
      });
      if (!res.ok) throw new Error(`HTTP ${res.status}`);

      if (typeof window !== "undefined") {
        const w = window as unknown as {
          matrixTrack?: (event: string, payload?: Record<string, unknown>) => void;
        };
        if (typeof w.matrixTrack === "function") {
          w.matrixTrack("EmailSubmitted", { source: "table_exit_strip" });
        }
      }
      setStatus("sent");
    } catch {
      setErrorMsg("Unable to send right now. Please try again.");
      setStatus("error");
    }
  }

  return (
    <div className="bg-white border border-slate-200 rounded-2xl p-4 sm:p-5 shadow-xs flex flex-col lg:flex-row lg:items-center justify-between gap-4">
      <div className="space-y-0.5">
        <div className="text-sm font-bold text-[#0f2747]">{label}</div>
        <p className="text-xs text-slate-500">
          Receive the 2026 statutory reference table and defense checklist directly in your inbox.
        </p>
      </div>

      {status === "sent" ? (
        <div className="px-4 py-2 rounded-xl bg-emerald-50 border border-emerald-200 text-xs font-bold text-emerald-800">
          Checklist sent to {email}. Check your inbox.
        </div>
      ) : (
        <form onSubmit={handleSubmit} className="flex flex-col sm:flex-row gap-2 w-full lg:w-auto">
          <input
            type="email"
            required
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="you@example.com"
            aria-label="Email address for state checklist"
            className="px-3.5 py-2 rounded-xl border border-slate-300 text-xs text-slate-900 bg-white focus:outline-none focus:ring-2 focus:ring-[#0f2747] min-w-[220px]"
          />
          <button
            type="submit"
            disabled={status === "sending"}
            className="px-4 py-2 rounded-xl bg-[#0f2747] hover:bg-slate-800 disabled:opacity-60 text-white text-xs font-bold whitespace-nowrap transition cursor-pointer"
          >
            {status === "sending" ? "Sending..." : "Email Checklist"}
          </button>
        </form>
      )}
      {status === "error" && errorMsg && (
        <p className="text-xs text-rose-600 font-semibold">{errorMsg}</p>
      )}
    </div>
  );
}
