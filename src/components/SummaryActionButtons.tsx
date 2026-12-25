"use client";

import React, { useState } from "react";

interface SummaryActionButtonsProps {
  summaryText: string;
  copyLabel?: string;
  printLabel?: string;
}

export default function SummaryActionButtons({
  summaryText,
  copyLabel = "Copy Summary",
  printLabel = "Print-Ready Action Sheet",
}: SummaryActionButtonsProps) {
  const [copied, setCopied] = useState(false);

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(summaryText);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2200);
    } catch {
      const ta = document.createElement("textarea");
      ta.value = summaryText;
      ta.style.position = "fixed";
      ta.style.opacity = "0";
      document.body.appendChild(ta);
      ta.select();
      try {
        document.execCommand("copy");
        setCopied(true);
        window.setTimeout(() => setCopied(false), 2200);
      } finally {
        document.body.removeChild(ta);
      }
    }
  };

  const handlePrint = () => {
    window.print();
  };

  return (
    <div className="no-print flex flex-wrap items-center gap-3 pt-2">
      <button
        type="button"
        onClick={handleCopy}
        className={`inline-flex items-center justify-center gap-2 min-h-[44px] px-4 py-2.5 rounded-xl text-xs sm:text-sm font-bold transition cursor-pointer shadow-xs ${
          copied
            ? "bg-emerald-600 text-white"
            : "bg-[#0f2747] hover:bg-[#1a3b68] text-white"
        }`}
      >
        <span aria-hidden="true">{copied ? "✓" : "📋"}</span>
        <span>{copied ? "Copied to Clipboard" : copyLabel}</span>
      </button>
      <button
        type="button"
        onClick={handlePrint}
        className="inline-flex items-center justify-center gap-2 min-h-[44px] px-4 py-2.5 rounded-xl border border-slate-300 bg-white hover:bg-slate-50 text-[#0f2747] text-xs sm:text-sm font-bold transition cursor-pointer"
      >
        <span aria-hidden="true">🖨️</span>
        <span>{printLabel}</span>
      </button>
    </div>
  );
}
