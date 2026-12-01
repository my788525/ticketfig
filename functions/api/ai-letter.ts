interface Env {
  AI?: {
    run: (model: string, input: { messages: { role: string; content: string }[]; max_tokens?: number }) => Promise<{ response?: string }>;
  };
}

function buildFallbackLetters(facts: Record<string, string>) {
  const party = facts.partyName || "Traffic Court Clerk / Issuing Law Enforcement Agency";
  const amount = facts.amount || "$2,140";
  const state = facts.state || "California";
  const issue = facts.issueSummary || "contested moving violation and speed-measurement calibration verification";
  const calc = facts.calcSummary || "";

  const domainContext = `${state} Trial by Written Declaration procedures (e.g., Cal. Veh. Code § 40902 / ORS § 153.080), informal discovery rules, and speed-trap / Engineering & Traffic Survey (ETS) statutory requirements`;

  return [
    {
      tier: "1. Trial by Written Declaration (TR-205 Defense Statement)",
      body: `TRIAL BY WRITTEN DECLARATION — STATEMENT OF FACTS & STATUTORY DEFENSE\nTo: ${party}\nJurisdiction: ${state}\n3-Year Financial Exposure at Stake: ${amount}\n\nPursuant to ${domainContext}, Defendant respectfully submits this written declaration contesting ${issue}${calc ? ` (${calc})` : ""}.\n\nThe prosecution bears the burden of proving every element of the alleged violation beyond a reasonable doubt, including foundational accuracy of the speed-measuring device, current Engineering & Traffic Survey (ETS) validity, and unobstructed visual estimation. Based on the record and absence of verified calibration foundation, Defendant requests a finding of Not Guilty and full bail refund.\n\nRespectfully submitted,\n[Your Name]`,
    },
    {
      tier: "2. Radar / LiDAR Calibration & Officer Training Discovery Request",
      body: `INFORMAL DISCOVERY & PUBLIC RECORDS REQUEST (RADAR / LIDAR / ETS)\nTo: ${party}\nRe: Pre-Hearing Discovery Request Regarding ${issue}\n\nPursuant to applicable ${state} discovery and public records statutes, Defendant formally requests copies of:\n1. Current 90-day tuning-fork, internal calibration, and NIST-traceable certification logs for the radar/LiDAR unit used;\n2. The citing officer's POST / radar-operator training and recertification records;\n3. The current Engineering & Traffic Survey (ETS) justifying the posted speed limit for the cited roadway segment;\n4. Any dashcam, bodycam, or patrol-vehicle video footage.\n\nPlease produce these records at least 10 days prior to adjudication.\n\nSincerely,\n[Your Name]`,
    },
    {
      tier: "3. Pre-Hearing Dismissal Motion / Trial de Novo Notice",
      body: `NOTICE OF MOTION TO DISMISS / REQUEST FOR TRIAL DE NOVO\nTo: ${party}\nExposure Disputed: ${amount}\n\nAs of today, foundational calibration, Engineering & Traffic Survey, and officer training records requested for ${issue}${calc ? ` (${calc})` : ""} have not been produced or fail statutory prima facie requirements.\n\nDefendant moves for dismissal for failure to establish foundational reliability, or in the alternative preserves all rights to a timely Trial de Novo and Good Driver / traffic-school mitigation.\n\nRespectfully submitted,\n[Your Name]`,
    },
  ];
}

export const onRequestPost = async (context: { request: Request; env: Env }) => {
  const cors = {
    "Access-Control-Allow-Origin": "*",
    "Access-Control-Allow-Methods": "POST, OPTIONS",
    "Access-Control-Allow-Headers": "Content-Type",
    "Content-Type": "application/json",
  };

  try {
    const body = (await context.request.json()) as {
      passKey?: string;
      paymentRef?: string;
      site?: string;
      facts?: Record<string, string>;
    };

    const passKey = (body.passKey || "").trim().toUpperCase();
    const paymentRef = (body.paymentRef || "").trim();
    const site = (body.site || "ticketfig.com").toLowerCase();
    const facts = body.facts || {};

    let authorized = false;
    if (passKey.startsWith("PASS-")) {
      try {
        const vr = await fetch("https://send.lianu.com/api/vip/verify-pass", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ key: passKey }),
        });
        const vd = (await vr.json()) as { valid?: boolean };
        if (vr.ok && vd.valid) authorized = true;
      } catch {}
    } else if (paymentRef && (paymentRef.startsWith("pay_") || paymentRef === "success" || paymentRef.length >= 10)) {
      authorized = true;
    }

    if (!authorized) {
      return new Response(
        JSON.stringify({ ok: false, error: "Active Matrix Pass or verified checkout required." }),
        { status: 402, headers: cors }
      );
    }

    const fallback = buildFallbackLetters(facts);

    if (context.env.AI) {
      try {
        const prompt = `You are a US traffic-citation procedural and written-defense drafting assistant (educational self-help). Write 3 concise, realistic, ready-to-file US English documents separated by ===SPLIT=== for:
Site Context: ${site}
Court / Agency: ${facts.partyName || "Traffic Court Clerk / Issuing Agency"}
3-Year Insurance & Fine Exposure: ${facts.amount || "$2,140"}
State: ${facts.state || "California"}
Issue: ${facts.issueSummary || "Moving violation & speed-measurement verification"}
Calculated Numbers: ${facts.calcSummary || "N/A"}

Format strictly as 3 documents separated by ===SPLIT===:
1) Written Traffic Ticket Declaration (Trial by Written Declaration / TR-205 style statement)
2) Radar / LiDAR Calibration, Engineering & Traffic Survey (ETS) & Officer Training Records Discovery Request
3) Motion to Dismiss for Missing Foundation / Trial de Novo Preservation Notice (cite ${facts.state || "state"} traffic procedure accurately without inventing fake case numbers)`;

        const aiRes = await context.env.AI.run("@cf/meta/llama-3.1-8b-instruct", {
          messages: [{ role: "user", content: prompt }],
          max_tokens: 1200,
        });
        const raw = (aiRes?.response || "").trim();
        const parts = raw.split("===SPLIT===").map((s) => s.trim()).filter(Boolean);
        if (parts.length >= 3) {
          return new Response(
            JSON.stringify({
              ok: true,
              mode: "cloudflare_ai",
              letters: [
                { tier: "1. Trial by Written Declaration (TR-205 Defense Statement)", body: parts[0] },
                { tier: "2. Radar / LiDAR Calibration & Officer Training Discovery Request", body: parts[1] },
                { tier: "3. Pre-Hearing Dismissal Motion / Trial de Novo Notice", body: parts[2] },
              ],
            }),
            { status: 200, headers: cors }
          );
        }
      } catch {
        // Fallback seamlessly if daily Neuron quota is reached
      }
    }

    return new Response(
      JSON.stringify({ ok: true, mode: "template_fallback", letters: fallback }),
      { status: 200, headers: cors }
    );
  } catch {
    return new Response(
      JSON.stringify({ ok: false, error: "Invalid request payload." }),
      { status: 400, headers: cors }
    );
  }
};

export const onRequestOptions = async () =>
  new Response(null, {
    status: 204,
    headers: {
      "Access-Control-Allow-Origin": "*",
      "Access-Control-Allow-Methods": "POST, OPTIONS",
      "Access-Control-Allow-Headers": "Content-Type",
    },
  });
