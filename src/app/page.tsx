"use client";
import { useState } from "react";

export default function Home() {
  const [age, setAge] = useState("");
  const [error, setError] = useState("");

  const handleProceed = () => {
    const ageNum = parseInt(age, 10);
    if (!age || isNaN(ageNum) || ageNum < 1 || ageNum > 120) {
      setError("Please enter a valid age.");
      return;
    }
    setError("");
    localStorage.setItem("acp_user_age", String(ageNum));

    if (ageNum > 65) {
      const alreadyPassed = localStorage.getItem("moca_passed") === "true";
      if (alreadyPassed) {
        window.location.href = "/acp";
      } else {
        window.location.href = "/moca";
      }
    } else {
      window.location.href = "/acp";
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-stone-50 via-white to-teal-50/30 flex items-center justify-center p-4">
      <link href="https://fonts.googleapis.com/css2?family=DM+Serif+Display&display=swap" rel="stylesheet" />
      <div className="max-w-lg mx-auto text-center">
        <div className="bg-white rounded-3xl shadow-lg border border-stone-200 p-8 md:p-10">
          <div className="w-24 h-24 rounded-full bg-gradient-to-br from-teal-50 to-emerald-50 flex items-center justify-center mx-auto mb-6 text-5xl">
            🌿
          </div>
          <h1
            className="text-3xl md:text-4xl font-bold text-stone-800 mb-3"
            style={{ fontFamily: "'DM Serif Display', Georgia, serif" }}
          >
            Care Planning Portal
          </h1>
          <p className="text-stone-500 text-sm leading-relaxed mb-8 max-w-sm mx-auto">
            This portal guides you through Advance Care Planning. For users above 65,
            a brief cognitive screening (MoCA) is completed first to ensure your plan
            accurately captures your wishes.
          </p>

          <div className="mb-6">
            <label className="block text-left text-sm font-semibold text-stone-600 mb-2">
              How old are you?
            </label>
            <input
              type="number"
              value={age}
              onChange={(e) => { setAge(e.target.value); setError(""); }}
              onKeyDown={(e) => e.key === "Enter" && handleProceed()}
              placeholder="Enter your age"
              min="1"
              max="120"
              className="w-full px-4 py-3 rounded-xl border-2 border-stone-200 text-stone-800 text-lg focus:outline-none focus:border-teal-400 transition-colors"
            />
            {error && (
              <p className="text-red-500 text-sm mt-2 text-left">{error}</p>
            )}
          </div>

          <button
            onClick={handleProceed}
            className="w-full py-4 px-6 rounded-xl bg-gradient-to-r from-teal-600 to-emerald-500 text-white font-bold text-lg hover:opacity-90 transition-opacity shadow-md"
          >
            Continue
          </button>

          <div className="mt-6 bg-stone-50 rounded-xl p-4 border border-stone-100">
            <p className="text-xs text-stone-400 leading-relaxed">
              <strong className="text-stone-500">How it works:</strong> If you are 65 or younger,
              you will proceed directly to the Advance Care Plan. If above 65, you will complete a
              brief MoCA cognitive screening first. A score of 26 or above allows you to proceed
              independently.
            </p>
          </div>
        </div>

        <div className="mt-6 flex justify-center gap-4">
          <a href="/moca" className="text-xs text-stone-400 hover:text-teal-600 transition-colors underline">
            MoCA Assessment
          </a>
          <a href="/acp" className="text-xs text-stone-400 hover:text-teal-600 transition-colors underline">
            ACP Guide
          </a>
        </div>
      </div>
    </div>
  );
}
