"use client";
import { useEffect, useState } from "react";
import ACPGuide from "@/components/ACPGuide";

export default function ACPPage() {
  const [allowed, setAllowed] = useState<boolean | null>(null);
  const [mocaScore, setMocaScore] = useState<number | null>(null);

  useEffect(() => {
    const age = parseInt(localStorage.getItem("acp_user_age") || "0", 10);
    if (age > 65) {
      const passed = localStorage.getItem("moca_passed") === "true";
      const score = parseInt(localStorage.getItem("moca_score") || "0", 10);
      setMocaScore(score);
      setAllowed(passed);
    } else {
      setAllowed(true);
    }
  }, []);

  if (allowed === null) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-stone-50 via-white to-teal-50/30 flex items-center justify-center p-4">
        <div className="text-center text-stone-400">Loading...</div>
      </div>
    );
  }

  if (!allowed) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-stone-50 via-white to-teal-50/30 flex items-center justify-center p-4">
        <link href="https://fonts.googleapis.com/css2?family=DM+Serif+Display&display=swap" rel="stylesheet" />
        <div className="max-w-md mx-auto bg-white rounded-3xl shadow-lg border border-stone-200 p-8 text-center">
          <div className="w-20 h-20 rounded-full bg-amber-50 flex items-center justify-center mx-auto mb-6 text-4xl">
            ⚠️
          </div>
          <h2 className="text-2xl font-bold text-stone-800 mb-3" style={{ fontFamily: "'DM Serif Display', Georgia, serif" }}>
            MoCA Assessment Required
          </h2>
          <p className="text-stone-500 text-sm leading-relaxed mb-4">
            As you are above 65, a cognitive screening is recommended before completing
            your Advance Care Plan. This helps ensure your responses accurately reflect
            your wishes.
          </p>
          {mocaScore !== null && mocaScore > 0 && (
            <div className="bg-amber-50 border border-amber-200 rounded-xl p-4 mb-4">
              <p className="text-amber-800 text-sm">
                Your MoCA score was <strong>{mocaScore}/30</strong>, which is below the threshold of 26.
                Please consult a healthcare professional for further evaluation before completing your ACP.
              </p>
            </div>
          )}
          <div className="flex flex-col gap-3">
            <a
              href="/moca"
              className="block w-full py-3 px-6 rounded-xl bg-gradient-to-r from-teal-600 to-emerald-500 text-white font-semibold text-center hover:opacity-90 transition-opacity"
            >
              Take MoCA Assessment
            </a>
            <a
              href="/"
              className="block w-full py-3 px-6 rounded-xl border-2 border-stone-200 text-stone-600 font-semibold text-center hover:bg-stone-50 transition-colors"
            >
              Back to Home
            </a>
          </div>
        </div>
      </div>
    );
  }

  return <ACPGuide />;
}
