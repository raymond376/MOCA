"use client";
/* eslint-disable @typescript-eslint/no-unused-vars */
import { useState, useEffect, useRef, useCallback } from "react";

const WORDS_TO_REMEMBER = ["FACE", "VELVET", "CHURCH", "DAISY", "RED"];

const TRAIL_SEQUENCE = [
  { label: "1", x: 10, y: 20 },
  { label: "A", x: 30, y: 60 },
  { label: "2", x: 55, y: 15 },
  { label: "B", x: 75, y: 55 },
  { label: "3", x: 45, y: 80 },
  { label: "C", x: 90, y: 25 },
  { label: "4", x: 20, y: 90 },
  { label: "D", x: 65, y: 90 },
  { label: "5", x: 90, y: 75 },
  { label: "E", x: 50, y: 45 },
];

const CORRECT_TRAIL = ["1","A","2","B","3","C","4","D","5","E"];

// Clock hand angles in degrees clockwise from 12 o'clock
// 11:10 correct: hour at (11 + 10/60)*30 = 335°, minute at 10*6 = 60°
const CLOCK_OPTIONS = [
  { id: "wrong_hands", label: "Clock A",
    numberOrder: [12,1,2,3,4,5,6,7,8,9,10,11], contourOk: true,
    hourDeg: 300, minuteDeg: 330, // hour at 10, minute at 11 — common error
  },
  { id: "correct", label: "Clock B",
    numberOrder: [12,1,2,3,4,5,6,7,8,9,10,11], contourOk: true,
    hourDeg: 335, minuteDeg: 60, // correct 11:10
  },
  { id: "wrong_numbers", label: "Clock C",
    numberOrder: [12,1,2,3,4,5,6,8,7,9,11,10], contourOk: true,
    hourDeg: 335, minuteDeg: 60, // correct hands but numbers swapped
  },
  { id: "wrong_all", label: "Clock D",
    numberOrder: [12,1,2,3,4,5,6,8,7,9,11,10], contourOk: false,
    hourDeg: 180, minuteDeg: 300, // hands totally wrong (6 and 10)
  },
];

const TAPPING_LETTERS = "FBACMNAAJKLBAFAKDEAAAJAMOFAAB";

const SENTENCES = [
  "I only know that John is the one to help today.",
  "The cat always hid under the couch when dogs were in the room."
];

const ABSTRACTION_PAIRS = [
  { a: "Train", b: "Bicycle", answer: "transport", acceptable: ["transport","transportation","vehicles","travel","means of transport","locomotion","ways to travel","you ride them","modes of transport","ways of getting around"] },
  { a: "Watch", b: "Ruler", answer: "measuring", acceptable: ["measuring","measurement","measuring instruments","instruments","tools","measure","they measure","used to measure","measuring devices","measuring tools"] },
];

const ANIMAL_SVGS = [
  {
    name: "lion",
    svg: (
      <svg viewBox="0 0 220 180" className="w-full h-full">
        {/* Side profile lion */}
        {/* Mane - big jagged circle */}
        <path d="M70 40 Q80 25 95 30 Q105 18 118 28 Q130 20 140 32 Q152 28 155 42 Q165 48 162 60 Q170 70 162 80 Q168 92 158 98 Q160 110 148 112 Q145 122 132 118 Q125 125 112 118 Q100 128 90 118 Q80 124 72 115 Q62 118 58 108 Q48 105 50 92 Q40 88 45 76 Q38 70 44 60 Q38 50 48 44 Q55 32 70 40Z"
          fill="#B8860B" stroke="#8B6508" strokeWidth="1.5" />
        {/* Face */}
        <ellipse cx="108" cy="72" rx="32" ry="30" fill="#D4A830" />
        {/* Inner face */}
        <ellipse cx="108" cy="76" rx="22" ry="20" fill="#E8C860" />
        {/* Eyes */}
        <ellipse cx="96" cy="66" rx="5" ry="4.5" fill="white" />
        <circle cx="97" cy="66" r="2.8" fill="#2D2D2D" />
        <ellipse cx="120" cy="66" rx="5" ry="4.5" fill="white" />
        <circle cx="121" cy="66" r="2.8" fill="#2D2D2D" />
        {/* Nose */}
        <path d="M104 76 Q108 73 112 76 Q108 80 104 76Z" fill="#2D2D2D" />
        {/* Mouth */}
        <path d="M108 80 Q102 88 98 85" stroke="#2D2D2D" fill="none" strokeWidth="1.5" strokeLinecap="round" />
        <path d="M108 80 Q114 88 118 85" stroke="#2D2D2D" fill="none" strokeWidth="1.5" strokeLinecap="round" />
        {/* Whisker dots */}
        <circle cx="92" cy="80" r="1" fill="#2D2D2D" />
        <circle cx="89" cy="78" r="1" fill="#2D2D2D" />
        <circle cx="89" cy="82" r="1" fill="#2D2D2D" />
        <circle cx="124" cy="80" r="1" fill="#2D2D2D" />
        <circle cx="127" cy="78" r="1" fill="#2D2D2D" />
        <circle cx="127" cy="82" r="1" fill="#2D2D2D" />
        {/* Ears */}
        <ellipse cx="82" cy="44" rx="10" ry="8" fill="#D4A830" />
        <ellipse cx="82" cy="44" rx="6" ry="5" fill="#C49020" />
        <ellipse cx="134" cy="44" rx="10" ry="8" fill="#D4A830" />
        <ellipse cx="134" cy="44" rx="6" ry="5" fill="#C49020" />
        {/* Body */}
        <path d="M130 95 Q150 100 170 105 Q185 110 185 125 L175 125 Q178 115 170 112 L82 112 Q68 112 65 125 L55 125 Q55 110 68 105 Q85 98 90 95" fill="#D4A830" />
        {/* Legs */}
        <rect x="62" y="122" width="16" height="32" rx="6" fill="#C49020" />
        <rect x="80" y="122" width="16" height="32" rx="6" fill="#D4A830" />
        <rect x="148" y="122" width="16" height="32" rx="6" fill="#C49020" />
        <rect x="166" y="122" width="16" height="32" rx="6" fill="#D4A830" />
        {/* Paws */}
        <ellipse cx="70" cy="155" rx="10" ry="4" fill="#C49020" />
        <ellipse cx="88" cy="155" rx="10" ry="4" fill="#D4A830" />
        <ellipse cx="156" cy="155" rx="10" ry="4" fill="#C49020" />
        <ellipse cx="174" cy="155" rx="10" ry="4" fill="#D4A830" />
        {/* Tail */}
        <path d="M185 108 Q200 100 195 90 Q192 85 196 82" stroke="#C49020" fill="none" strokeWidth="3" strokeLinecap="round" />
        <ellipse cx="197" cy="80" rx="5" ry="4" fill="#8B6508" />
        <text x="110" y="174" textAnchor="middle" fontSize="13" fill="#999" fontFamily="serif">?</text>
      </svg>
    ),
  },
  {
    name: "rhinoceros",
    svg: (
      <svg viewBox="0 0 240 180" className="w-full h-full">
        {/* Side profile rhinoceros */}
        {/* Main body - massive barrel shape */}
        <path d="M65 65 Q70 45 100 42 Q140 38 170 45 Q195 52 200 72 Q205 95 195 110 Q185 122 170 125 L75 125 Q55 122 50 108 Q45 90 50 75Z"
          fill="#808080" stroke="#606060" strokeWidth="1.5" />
        {/* Skin folds */}
        <path d="M95 48 Q98 80 92 120" stroke="#6A6A6A" fill="none" strokeWidth="2" strokeLinecap="round" />
        <path d="M155 50 Q158 82 152 120" stroke="#6A6A6A" fill="none" strokeWidth="2" strokeLinecap="round" />
        {/* Belly line */}
        <path d="M75 118 Q120 130 170 118" stroke="#6A6A6A" fill="none" strokeWidth="1.5" />
        {/* Head */}
        <path d="M50 75 Q38 65 28 62 Q15 58 10 65 Q5 72 10 82 Q15 90 28 92 Q38 94 50 90Z"
          fill="#888888" stroke="#606060" strokeWidth="1.5" />
        {/* Large front horn */}
        <path d="M18 62 Q15 38 22 25 Q28 38 25 58" fill="#555" stroke="#444" strokeWidth="1" />
        {/* Small rear horn */}
        <path d="M30 58 Q29 46 34 40 Q38 46 35 56" fill="#666" stroke="#555" strokeWidth="1" />
        {/* Eye */}
        <ellipse cx="42" cy="72" rx="4" ry="3.5" fill="white" />
        <circle cx="43" cy="72" r="2.2" fill="#2D2D2D" />
        {/* Ear */}
        <path d="M48 58 Q52 48 58 52 Q56 60 50 62" fill="#888" stroke="#666" strokeWidth="1" />
        {/* Nostril */}
        <ellipse cx="12" cy="78" rx="3" ry="2.5" fill="#555" />
        {/* Mouth line */}
        <path d="M10 82 Q18 86 28 85" stroke="#555" fill="none" strokeWidth="1.2" />
        {/* Front legs - thick, stumpy */}
        <path d="M72 120 L68 155 Q68 160 74 160 L82 160 Q88 160 88 155 L84 120" fill="#777" stroke="#606060" strokeWidth="1" />
        <path d="M95 120 L91 155 Q91 160 97 160 L105 160 Q111 160 111 155 L107 120" fill="#808080" stroke="#606060" strokeWidth="1" />
        {/* Back legs */}
        <path d="M148 120 L144 155 Q144 160 150 160 L158 160 Q164 160 164 155 L160 120" fill="#777" stroke="#606060" strokeWidth="1" />
        <path d="M172 120 L168 155 Q168 160 174 160 L182 160 Q188 160 188 155 L184 120" fill="#808080" stroke="#606060" strokeWidth="1" />
        {/* Toenails */}
        <path d="M74 158 L82 158" stroke="#555" fill="none" strokeWidth="1.5" />
        <path d="M97 158 L105 158" stroke="#555" fill="none" strokeWidth="1.5" />
        <path d="M150 158 L158 158" stroke="#555" fill="none" strokeWidth="1.5" />
        <path d="M174 158 L182 158" stroke="#555" fill="none" strokeWidth="1.5" />
        {/* Tail */}
        <path d="M200 72 Q210 65 212 58 Q214 55 215 58" stroke="#777" fill="none" strokeWidth="2.5" strokeLinecap="round" />
        <text x="120" y="174" textAnchor="middle" fontSize="13" fill="#999" fontFamily="serif">?</text>
      </svg>
    ),
  },
  {
    name: "camel",
    svg: (
      <svg viewBox="0 0 240 190" className="w-full h-full">
        {/* Side profile camel (dromedary - single hump) */}
        {/* Body with prominent single hump */}
        <path d="M55 95 Q60 85 75 82 Q85 80 95 75 Q105 55 120 45 Q135 55 145 75 Q155 80 170 82 Q185 85 190 95 Q195 108 188 118 L62 118 Q50 108 55 95Z"
          fill="#C8A060" stroke="#A08040" strokeWidth="1.5" />
        {/* Hump highlight */}
        <path d="M95 75 Q105 55 120 45 Q135 55 145 75" fill="#D8B070" stroke="none" />
        {/* Belly */}
        <path d="M68 115 Q120 125 182 115" stroke="#B09050" fill="none" strokeWidth="1.2" />
        {/* Long neck */}
        <path d="M62 90 Q55 80 48 65 Q42 50 38 38 Q36 30 40 28 Q48 24 52 30 Q55 36 52 45"
          fill="#D0A858" stroke="#A08040" strokeWidth="1.5" />
        {/* Head */}
        <path d="M38 28 Q30 22 20 24 Q12 26 10 34 Q12 42 20 42 Q28 42 36 38 Q40 34 38 28Z"
          fill="#D0A858" stroke="#A08040" strokeWidth="1.5" />
        {/* Eye */}
        <ellipse cx="24" cy="30" rx="3.5" ry="3" fill="white" />
        <circle cx="24" cy="30" r="2" fill="#2D2D2D" />
        {/* Eyelash */}
        <path d="M22 27 Q20 25 19 24" stroke="#2D2D2D" fill="none" strokeWidth="0.8" />
        {/* Nostril */}
        <ellipse cx="13" cy="34" rx="2.5" ry="2" fill="#8B7040" />
        {/* Mouth */}
        <path d="M12 38 Q16 42 22 40" stroke="#8B7040" fill="none" strokeWidth="1.2" />
        {/* Ear */}
        <path d="M34 24 Q32 16 36 14 Q40 16 38 24" fill="#C8A060" stroke="#A08040" strokeWidth="1" />
        {/* Front legs - long and thin */}
        <path d="M68 115 L65 155 Q64 162 68 164 L74 164 Q78 162 77 155 L74 115" fill="#B89850" stroke="#A08040" strokeWidth="1" />
        <path d="M82 115 L79 155 Q78 162 82 164 L88 164 Q92 162 91 155 L88 115" fill="#C8A060" stroke="#A08040" strokeWidth="1" />
        {/* Knee bumps front */}
        <ellipse cx="67" cy="142" rx="4" ry="3" fill="#C8A060" />
        <ellipse cx="81" cy="142" rx="4" ry="3" fill="#D0A858" />
        {/* Back legs */}
        <path d="M155 115 L152 155 Q151 162 155 164 L161 164 Q165 162 164 155 L161 115" fill="#B89850" stroke="#A08040" strokeWidth="1" />
        <path d="M170 115 L167 155 Q166 162 170 164 L176 164 Q180 162 179 155 L176 115" fill="#C8A060" stroke="#A08040" strokeWidth="1" />
        {/* Knee bumps back */}
        <ellipse cx="154" cy="142" rx="4" ry="3" fill="#C8A060" />
        <ellipse cx="169" cy="142" rx="4" ry="3" fill="#D0A858" />
        {/* Hooves */}
        <ellipse cx="71" cy="165" rx="6" ry="3" fill="#8B7040" />
        <ellipse cx="85" cy="165" rx="6" ry="3" fill="#8B7040" />
        <ellipse cx="158" cy="165" rx="6" ry="3" fill="#8B7040" />
        <ellipse cx="173" cy="165" rx="6" ry="3" fill="#8B7040" />
        {/* Tail */}
        <path d="M190 95 Q200 88 205 82 Q207 78 210 80" stroke="#B89850" fill="none" strokeWidth="2.5" strokeLinecap="round" />
        <path d="M210 80 Q212 76 210 74 Q208 76 210 80Z" fill="#8B7040" />
        <text x="120" y="183" textAnchor="middle" fontSize="13" fill="#999" fontFamily="serif">?</text>
      </svg>
    ),
  },
];

function ClockSVG({ option, size = 120 }: { option: typeof CLOCK_OPTIONS[number]; size?: number }) {
  const r = size / 2 - 5;
  const cx = size / 2, cy = size / 2;
  const toRad = (deg: number) => deg * Math.PI / 180;
  // Hand endpoint: angle is degrees clockwise from 12
  const handX = (deg: number, len: number) => cx + len * Math.sin(toRad(deg));
  const handY = (deg: number, len: number) => cy - len * Math.cos(toRad(deg));
  const hourLen = r * 0.55;
  const minLen = r * 0.78;
  return (
    <svg width={size} height={size} viewBox={`0 0 ${size} ${size}`}>
      <circle cx={cx} cy={cy} r={r} fill="none" stroke="#333"
        strokeWidth={option.contourOk ? 2 : 3}
        strokeDasharray={option.contourOk ? "none" : "4 2"} />
      {option.numberOrder.map((n, i) => {
        const angle = toRad(i * 30);
        const nx = cx + (r - 14) * Math.sin(angle);
        const ny = cy - (r - 14) * Math.cos(angle);
        return <text key={i} x={nx} y={ny} textAnchor="middle" dominantBaseline="central" fontSize="11" fill="#333" fontFamily="monospace">{n}</text>;
      })}
      {/* Hour hand (thick, short) */}
      <line x1={cx} y1={cy}
        x2={handX(option.hourDeg, hourLen)} y2={handY(option.hourDeg, hourLen)}
        stroke="#333" strokeWidth="3" strokeLinecap="round" />
      {/* Minute hand (thin, long) */}
      <line x1={cx} y1={cy}
        x2={handX(option.minuteDeg, minLen)} y2={handY(option.minuteDeg, minLen)}
        stroke="#333" strokeWidth="1.8" strokeLinecap="round" />
      <circle cx={cx} cy={cy} r="3" fill="#333" />
    </svg>
  );
}

const SECTIONS = [
  "welcome", "trail", "cube_clock", "naming", "memory_learn",
  "digit_forward", "digit_backward", "tapping", "serial7",
  "sentence", "fluency", "abstraction", "recall", "orientation", "results"
];

const DOMAIN_LABELS: Record<string, string> = {
  trail: "Visuospatial / Executive",
  cube_clock: "Visuospatial / Executive",
  naming: "Naming",
  digit_forward: "Attention",
  digit_backward: "Attention",
  tapping: "Attention",
  serial7: "Attention",
  sentence: "Language",
  fluency: "Language",
  abstraction: "Abstraction",
  recall: "Delayed Recall",
  orientation: "Orientation",
};

export default function MoCAAssessment() {
  const [section, setSection] = useState(0);
  const [scores, setScores] = useState<Record<string, number>>({});
  const [education, setEducation] = useState<string | null>(null);
  const [trailClicked, setTrailClicked] = useState<string[]>([]);
  const [trailError, setTrailError] = useState(false);
  const [clockChoice, setClockChoice] = useState<string | null>(null);
  const [namingAnswers, setNamingAnswers] = useState(["", "", ""]);
  const [memoryPhase, setMemoryPhase] = useState("show");
  const [memoryTrial, setMemoryTrial] = useState(1);
  const [digitInput, setDigitInput] = useState("");
  const [digitPhase, setDigitPhase] = useState("show");
  const [digitSequence] = useState({ forward: "21854", backward: "742" });
  const [tapCount, setTapCount] = useState(0);
  const [tapPhase, setTapPhase] = useState("ready");
  const [tapIndex, setTapIndex] = useState(0);
  const [tapErrors, setTapErrors] = useState(0);
  const [tapMisses, setTapMisses] = useState(0);
  const [serialAnswers, setSerialAnswers] = useState(["", "", "", "", ""]);
  const [sentenceInput, setSentenceInput] = useState("");
  const [sentenceIndex, setSentenceIndex] = useState(0);
  const [sentencePhase, setSentencePhase] = useState("show");
  const [sentenceScores, setSentenceScores] = useState<number[]>([]);
  const [fluencyWords, setFluencyWords] = useState("");
  const [fluencyTimer, setFluencyTimer] = useState(60);
  const [fluencyRunning, setFluencyRunning] = useState(false);
  const [absInputs, setAbsInputs] = useState(["", ""]);
  const [recallInputs, setRecallInputs] = useState(["", "", "", "", ""]);
  const [orientAnswers, setOrientAnswers] = useState<Record<string, string>>({ date: "", month: "", year: "", day: "", place: "", city: "" });
  const [showCueResults, setShowCueResults] = useState(false);
  const timerRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const tapTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  const currentKey = SECTIONS[section];

  const addScore = (key: string, pts: number) => setScores(s => ({ ...s, [key]: pts }));

  // Fluency timer
  useEffect(() => {
    if (fluencyRunning && fluencyTimer > 0) {
      timerRef.current = setTimeout(() => setFluencyTimer(t => t - 1), 1000);
    }
    if (fluencyTimer === 0) setFluencyRunning(false);
    return () => { if (timerRef.current) clearTimeout(timerRef.current); };
  }, [fluencyRunning, fluencyTimer]);

  // Tapping auto-advance
  useEffect(() => {
    if (tapPhase === "running" && tapIndex < TAPPING_LETTERS.length) {
      tapTimerRef.current = setTimeout(() => setTapIndex(i => i + 1), 1100);
    }
    if (tapIndex >= TAPPING_LETTERS.length && tapPhase === "running") {
      setTapPhase("done");
    }
    return () => { if (tapTimerRef.current) clearTimeout(tapTimerRef.current); };
  }, [tapPhase, tapIndex]);

  const next = () => setSection(s => Math.min(s + 1, SECTIONS.length - 1));
  const prev = () => setSection(s => Math.max(s - 1, 0));

  const totalScore = () => {
    let s = Object.values(scores).reduce((a, b) => a + b, 0);
    if (education === "<=12") s = Math.min(s + 1, 30);
    return s;
  };

  const domainScores = () => {
    const d: Record<string, number> = {};
    for (const [key, val] of Object.entries(scores)) {
      const domain = DOMAIN_LABELS[key] || key;
      d[domain] = (d[domain] || 0) + val;
    }
    return d;
  };

  const domainMax = {
    "Visuospatial / Executive": 5,
    "Naming": 3,
    "Attention": 6,
    "Language": 3,
    "Abstraction": 2,
    "Delayed Recall": 5,
    "Orientation": 6,
  };

  // Trail Making handlers
  const handleTrailClick = (label: string) => {
    if (trailError) return;
    const expected = CORRECT_TRAIL[trailClicked.length];
    if (label === expected) {
      setTrailClicked([...trailClicked, label]);
    } else {
      setTrailError(true);
    }
  };

  // Serial 7 scoring
  const scoreSerial7 = () => {
    const expected = [93, 86, 79, 72, 65];
    let correct = 0;
    let prev2 = 100;
    for (let i = 0; i < 5; i++) {
      const val = parseInt(serialAnswers[i]);
      if (!isNaN(val)) {
        if (val === prev2 - 7 || val === expected[i]) correct++;
        prev2 = val;
      }
    }
    if (correct >= 4) return 3;
    if (correct >= 2) return 2;
    if (correct >= 1) return 1;
    return 0;
  };

  const scoreFluency = () => {
    const words = fluencyWords.split(/[\s,;]+/).filter(w => w.length > 0 && w.toLowerCase().startsWith("f"));
    const unique = new Set(words.map(w => w.toLowerCase()));
    return unique.size >= 11 ? 1 : 0;
  };

  const scoreAbstraction = (idx: number) => {
    const input = absInputs[idx].toLowerCase().trim();
    return ABSTRACTION_PAIRS[idx].acceptable.some(a => input.includes(a)) ? 1 : 0;
  };

  const scoreRecall = () => {
    let pts = 0;
    recallInputs.forEach((inp, i) => {
      if (inp.trim().toUpperCase() === WORDS_TO_REMEMBER[i]) pts++;
    });
    return pts;
  };

  const scoreOrientation = () => {
    const now = new Date();
    const days = ["Sunday","Monday","Tuesday","Wednesday","Thursday","Friday","Saturday"];
    const months = ["January","February","March","April","May","June","July","August","September","October","November","December"];
    let pts = 0;
    if (orientAnswers.year.trim() === String(now.getFullYear())) pts++;
    if (months.indexOf(orientAnswers.month.trim()) === now.getMonth() ||
        orientAnswers.month.trim().toLowerCase() === months[now.getMonth()].toLowerCase()) pts++;
    if (parseInt(orientAnswers.date.trim()) === now.getDate()) pts++;
    if (orientAnswers.day.trim().toLowerCase() === days[now.getDay()].toLowerCase()) pts++;
    if (orientAnswers.place.trim().length > 0) pts++;
    if (orientAnswers.city.trim().length > 0) pts++;
    return pts;
  };

  const inputClass = "w-full px-4 py-3 border-2 border-stone-200 rounded-xl bg-white text-stone-800 text-lg focus:outline-none focus:border-teal-500 focus:ring-2 focus:ring-teal-100 transition-all font-mono";
  const btnPrimary = "px-8 py-3 bg-teal-600 text-white rounded-xl font-semibold tracking-wide hover:bg-teal-700 active:scale-95 transition-all shadow-lg shadow-teal-600/20";
  const btnSecondary = "px-6 py-3 bg-stone-100 text-stone-600 rounded-xl font-semibold hover:bg-stone-200 active:scale-95 transition-all";
  const cardClass = "bg-white rounded-2xl shadow-xl shadow-stone-200/50 border border-stone-100 p-8";

  const ProgressBar = () => {
    const pct = ((section) / (SECTIONS.length - 1)) * 100;
    return (
      <div className="w-full h-2 bg-stone-100 rounded-full overflow-hidden mb-8">
        <div className="h-full bg-gradient-to-r from-teal-500 to-emerald-400 rounded-full transition-all duration-700 ease-out" style={{ width: `${pct}%` }} />
      </div>
    );
  };

  const DomainBadge = () => {
    const label = DOMAIN_LABELS[currentKey];
    if (!label) return null;
    return (
      <div className="inline-flex items-center gap-2 px-4 py-1.5 bg-teal-50 text-teal-700 rounded-full text-sm font-semibold mb-4 tracking-wide">
        <div className="w-2 h-2 bg-teal-500 rounded-full" />
        {label}
      </div>
    );
  };

  const renderSection = () => {
    switch (currentKey) {
      case "welcome":
        return (
          <div className="text-center max-w-2xl mx-auto">
            <div className="w-20 h-20 mx-auto mb-6 bg-gradient-to-br from-teal-500 to-emerald-500 rounded-2xl flex items-center justify-center shadow-xl shadow-teal-500/30 rotate-3">
              <svg width="40" height="40" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="2" strokeLinecap="round"><path d="M12 2a8 8 0 0 1 8 8c0 6-8 12-8 12S4 16 4 10a8 8 0 0 1 8-8z"/><circle cx="12" cy="10" r="3"/></svg>
            </div>
            <h1 className="text-4xl font-bold text-stone-800 mb-3 tracking-tight" style={{ fontFamily: "'DM Serif Display', Georgia, serif" }}>
              MoCA Self-Assessment
            </h1>
            <p className="text-lg text-stone-500 mb-8 leading-relaxed">
              Montreal Cognitive Assessment — Interactive Screening Tool
            </p>
            <div className="bg-amber-50 border-2 border-amber-200 rounded-2xl p-6 mb-8 text-left">
              <p className="text-amber-800 font-semibold text-sm mb-2 flex items-center gap-2">
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5"><path d="M10.29 3.86L1.82 18a2 2 0 001.71 3h16.94a2 2 0 001.71-3L13.71 3.86a2 2 0 00-3.42 0z"/><line x1="12" y1="9" x2="12" y2="13"/><line x1="12" y1="17" x2="12.01" y2="17"/></svg>
                Important Disclaimer
              </p>
              <p className="text-amber-700 text-sm leading-relaxed">
                This digital adaptation is for <strong>educational and screening purposes only</strong>. It is not a substitute for a clinician-administered MoCA. Some tasks (e.g. clock drawing, cube copy) have been adapted for digital use. For a definitive assessment, consult a qualified healthcare professional.
              </p>
            </div>
            <div className="bg-stone-50 rounded-2xl p-6 mb-8 text-left">
              <p className="text-stone-700 text-sm mb-4 font-semibold">This assessment covers 7 cognitive domains:</p>
              <div className="grid grid-cols-2 gap-2 text-sm text-stone-600">
                {["Visuospatial / Executive","Naming","Memory","Attention","Language","Abstraction","Orientation"].map(d => (
                  <div key={d} className="flex items-center gap-2">
                    <div className="w-1.5 h-1.5 rounded-full bg-teal-500" />
                    {d}
                  </div>
                ))}
              </div>
            </div>
            <div className="mb-6">
              <p className="text-stone-600 text-sm mb-3 font-semibold">Years of formal education:</p>
              <div className="flex gap-3 justify-center">
                {[["<=12", "12 years or fewer"], [">12", "More than 12 years"]].map(([val, label]) => (
                  <button key={val} onClick={() => setEducation(val)}
                    className={`px-5 py-3 rounded-xl text-sm font-semibold transition-all border-2 ${
                      education === val ? "border-teal-500 bg-teal-50 text-teal-700" : "border-stone-200 bg-white text-stone-500 hover:border-stone-300"
                    }`}>
                    {label}
                  </button>
                ))}
              </div>
            </div>
            <button onClick={next} disabled={!education} className={`${btnPrimary} ${!education ? "opacity-40 cursor-not-allowed" : ""}`}>
              Begin Assessment
            </button>
          </div>
        );

      case "trail":
        return (
          <div>
            <DomainBadge />
            <h2 className="text-2xl font-bold text-stone-800 mb-2" style={{ fontFamily: "'DM Serif Display', Georgia, serif" }}>Trail Making</h2>
            <p className="text-stone-500 mb-6 text-sm">Tap the circles in order, alternating numbers and letters: <strong>1 → A → 2 → B → 3 → C → 4 → D → 5 → E</strong></p>
            <div className="relative bg-stone-50 rounded-2xl border-2 border-stone-200 mx-auto" style={{ width: "100%", maxWidth: 500, height: 400 }}>
              <svg className="absolute inset-0 w-full h-full" viewBox="0 0 100 100" preserveAspectRatio="none">
                {trailClicked.length > 1 && trailClicked.slice(0, -1).map((label, i) => {
                  const from = TRAIL_SEQUENCE.find(t => t.label === label)!;
                  const to = TRAIL_SEQUENCE.find(t => t.label === trailClicked[i + 1])!;
                  return <line key={i} x1={from.x} y1={from.y} x2={to.x} y2={to.y} stroke="#14b8a6" strokeWidth="0.5" opacity="0.5" />;
                })}
              </svg>
              {TRAIL_SEQUENCE.map((node) => {
                const isClicked = trailClicked.includes(node.label);
                const isNext = CORRECT_TRAIL[trailClicked.length] === node.label;
                return (
                  <button key={node.label} onClick={() => handleTrailClick(node.label)}
                    className={`absolute w-11 h-11 rounded-full flex items-center justify-center text-sm font-bold transition-all border-2 ${
                      isClicked ? "bg-teal-500 text-white border-teal-600 scale-90" :
                      isNext && !trailError ? "bg-white text-stone-700 border-stone-300 hover:border-teal-400 hover:shadow-lg" :
                      "bg-white text-stone-500 border-stone-200"
                    }`}
                    style={{ left: `calc(${node.x}% - 22px)`, top: `calc(${node.y}% - 22px)` }}
                    disabled={isClicked || trailError}>
                    {node.label}
                  </button>
                );
              })}
              {trailError && (
                <div className="absolute inset-0 flex items-center justify-center bg-white/80 rounded-2xl">
                  <div className="text-center">
                    <p className="text-red-500 font-semibold mb-2">Incorrect sequence</p>
                    <button onClick={() => { setTrailClicked([]); setTrailError(false); }} className={btnSecondary}>Try Again</button>
                  </div>
                </div>
              )}
              {trailClicked.length === 10 && (
                <div className="absolute inset-0 flex items-center justify-center bg-white/80 rounded-2xl">
                  <div className="text-center">
                    <p className="text-teal-600 font-bold text-lg mb-1">Completed!</p>
                    <p className="text-stone-500 text-sm">Trail completed without errors</p>
                  </div>
                </div>
              )}
            </div>
            <div className="flex justify-end mt-6">
              <button onClick={() => { addScore("trail", trailClicked.length === 10 && !trailError ? 1 : 0); next(); }} className={btnPrimary}>
                Next
              </button>
            </div>
          </div>
        );

      case "cube_clock":
        return (
          <div>
            <DomainBadge />
            <h2 className="text-2xl font-bold text-stone-800 mb-2" style={{ fontFamily: "'DM Serif Display', Georgia, serif" }}>Clock Recognition</h2>
            <p className="text-stone-500 mb-2 text-sm">This adapts the clock drawing task for digital use.</p>
            <p className="text-stone-600 mb-6 text-sm font-medium">Select the clock that correctly shows <strong>11:10</strong> (ten past eleven), with all numbers correctly placed and a proper circular contour:</p>
            <div className="grid grid-cols-2 gap-4 max-w-md mx-auto mb-6">
              {CLOCK_OPTIONS.map((opt) => (
                <button key={opt.id} onClick={() => setClockChoice(opt.id)}
                  className={`p-4 rounded-2xl border-2 transition-all flex flex-col items-center gap-2 ${
                    clockChoice === opt.id ? "border-teal-500 bg-teal-50 shadow-lg" : "border-stone-200 bg-white hover:border-stone-300"
                  }`}>
                  <ClockSVG option={opt} size={110} />
                  <span className="text-xs font-semibold text-stone-500">{opt.label}</span>
                </button>
              ))}
            </div>
            <div className="flex justify-between">
              <button onClick={prev} className={btnSecondary}>Back</button>
              <button onClick={() => {
                const pts = clockChoice === "correct" ? 4 : clockChoice === "wrong_hands" ? 2 : clockChoice === "wrong_numbers" ? 1 : 0;
                addScore("cube_clock", pts);
                next();
              }} className={btnPrimary} disabled={!clockChoice}>Next</button>
            </div>
          </div>
        );

      case "naming":
        return (
          <div>
            <DomainBadge />
            <h2 className="text-2xl font-bold text-stone-800 mb-2" style={{ fontFamily: "'DM Serif Display', Georgia, serif" }}>Animal Naming</h2>
            <p className="text-stone-500 mb-6 text-sm">Name each animal shown below. Type the name of each animal.</p>
            <div className="grid grid-cols-3 gap-4 mb-6">
              {ANIMAL_SVGS.map((animal, i) => (
                <div key={i} className="flex flex-col items-center gap-3">
                  <div className="w-full aspect-square bg-stone-50 rounded-2xl border-2 border-stone-200 p-3 flex items-center justify-center">
                    {animal.svg}
                  </div>
                  <input type="text" placeholder={`Animal ${i + 1}`} value={namingAnswers[i]}
                    onChange={e => { const a = [...namingAnswers]; a[i] = e.target.value; setNamingAnswers(a); }}
                    className={`${inputClass} text-center text-base`} />
                </div>
              ))}
            </div>
            <div className="flex justify-between">
              <button onClick={prev} className={btnSecondary}>Back</button>
              <button onClick={() => {
                let pts = 0;
                const correct = ["lion", "rhinoceros", "camel"];
                const alts = [["lion"], ["rhinoceros","rhino"], ["camel","dromedary"]];
                namingAnswers.forEach((a, i) => { if (alts[i].includes(a.trim().toLowerCase())) pts++; });
                addScore("naming", pts);
                next();
              }} className={btnPrimary}>Next</button>
            </div>
          </div>
        );

      case "memory_learn":
        return (
          <div className="text-center">
            <DomainBadge />
            <h2 className="text-2xl font-bold text-stone-800 mb-2" style={{ fontFamily: "'DM Serif Display', Georgia, serif" }}>Memory — Word Learning</h2>
            <p className="text-stone-500 mb-2 text-sm">
              {memoryPhase === "show" ? `Trial ${memoryTrial}: Study these 5 words carefully. You will be asked to recall them later.` :
               `Trial ${memoryTrial}: Now close your eyes and try to recall all 5 words. Click "Show Words Again" for Trial 2, or continue.`}
            </p>
            {memoryPhase === "show" ? (
              <>
                <div className="flex flex-wrap justify-center gap-3 my-8">
                  {WORDS_TO_REMEMBER.map(w => (
                    <div key={w} className="px-6 py-4 bg-gradient-to-br from-teal-50 to-emerald-50 border-2 border-teal-200 rounded-2xl">
                      <span className="text-2xl font-bold text-teal-800 tracking-wider">{w}</span>
                    </div>
                  ))}
                </div>
                <p className="text-stone-400 text-xs mb-6">Take your time to memorize these words</p>
                <button onClick={() => setMemoryPhase("hide")} className={btnPrimary}>I've memorized them</button>
              </>
            ) : (
              <div className="my-8">
                <p className="text-stone-400 text-sm mb-6">Words are hidden. Try to recall them mentally.</p>
                <div className="flex gap-3 justify-center flex-wrap">
                  {memoryTrial < 2 && (
                    <button onClick={() => { setMemoryTrial(2); setMemoryPhase("show"); }} className={btnSecondary}>
                      Show Words Again (Trial 2)
                    </button>
                  )}
                  <button onClick={next} className={btnPrimary}>Continue to Next Section</button>
                </div>
              </div>
            )}
          </div>
        );

      case "digit_forward":
        return (
          <div className="text-center">
            <DomainBadge />
            <h2 className="text-2xl font-bold text-stone-800 mb-2" style={{ fontFamily: "'DM Serif Display', Georgia, serif" }}>Digit Span — Forward</h2>
            {digitPhase === "show" ? (
              <>
                <p className="text-stone-500 mb-6 text-sm">Memorize this sequence of numbers, then type them back in the same order.</p>
                <div className="flex justify-center gap-3 my-8">
                  {digitSequence.forward.split("").map((d, i) => (
                    <div key={i} className="w-14 h-14 bg-stone-800 rounded-xl flex items-center justify-center">
                      <span className="text-2xl font-bold text-white">{d}</span>
                    </div>
                  ))}
                </div>
                <button onClick={() => setDigitPhase("input")} className={btnPrimary}>I'm ready to type</button>
              </>
            ) : (
              <>
                <p className="text-stone-500 mb-6 text-sm">Type the numbers in the <strong>same order</strong>:</p>
                <input type="text" value={digitInput} onChange={e => setDigitInput(e.target.value.replace(/[^0-9]/g, ""))}
                  className={`${inputClass} max-w-xs mx-auto text-center text-2xl tracking-[0.5em]`}
                  maxLength={5} autoFocus placeholder="_ _ _ _ _" />
                <div className="flex justify-center mt-6">
                  <button onClick={() => {
                    addScore("digit_forward", digitInput === digitSequence.forward ? 1 : 0);
                    setDigitInput("");
                    setDigitPhase("show");
                    next();
                  }} className={btnPrimary}>Submit</button>
                </div>
              </>
            )}
          </div>
        );

      case "digit_backward":
        return (
          <div className="text-center">
            <DomainBadge />
            <h2 className="text-2xl font-bold text-stone-800 mb-2" style={{ fontFamily: "'DM Serif Display', Georgia, serif" }}>Digit Span — Backward</h2>
            {digitPhase === "show" ? (
              <>
                <p className="text-stone-500 mb-6 text-sm">Memorize this sequence, then type them back in <strong>reverse order</strong>.</p>
                <div className="flex justify-center gap-3 my-8">
                  {digitSequence.backward.split("").map((d, i) => (
                    <div key={i} className="w-14 h-14 bg-stone-800 rounded-xl flex items-center justify-center">
                      <span className="text-2xl font-bold text-white">{d}</span>
                    </div>
                  ))}
                </div>
                <button onClick={() => setDigitPhase("input")} className={btnPrimary}>I'm ready to type</button>
              </>
            ) : (
              <>
                <p className="text-stone-500 mb-6 text-sm">Type the numbers in <strong>reverse order</strong>:</p>
                <input type="text" value={digitInput} onChange={e => setDigitInput(e.target.value.replace(/[^0-9]/g, ""))}
                  className={`${inputClass} max-w-xs mx-auto text-center text-2xl tracking-[0.5em]`}
                  maxLength={3} autoFocus placeholder="_ _ _" />
                <div className="flex justify-center mt-6">
                  <button onClick={() => {
                    const reversed = digitSequence.backward.split("").reverse().join("");
                    addScore("digit_backward", digitInput === reversed ? 1 : 0);
                    setDigitInput("");
                    setDigitPhase("show");
                    next();
                  }} className={btnPrimary}>Submit</button>
                </div>
              </>
            )}
          </div>
        );

      case "tapping":
        return (
          <div className="text-center">
            <DomainBadge />
            <h2 className="text-2xl font-bold text-stone-800 mb-2" style={{ fontFamily: "'DM Serif Display', Georgia, serif" }}>Sustained Attention — Letter Tapping</h2>
            <p className="text-stone-500 mb-6 text-sm">
              Letters will appear one at a time. <strong>Tap the button ONLY when you see the letter "A"</strong>.
            </p>
            {tapPhase === "ready" && (
              <button onClick={() => { setTapPhase("running"); setTapIndex(0); setTapCount(0); setTapErrors(0); setTapMisses(0); }} className={btnPrimary}>Start</button>
            )}
            {tapPhase === "running" && tapIndex < TAPPING_LETTERS.length && (
              <div>
                <div className="w-28 h-28 mx-auto bg-stone-800 rounded-2xl flex items-center justify-center mb-6">
                  <span className="text-5xl font-bold text-white font-mono">{TAPPING_LETTERS[tapIndex]}</span>
                </div>
                <button
                  onClick={() => {
                    if (TAPPING_LETTERS[tapIndex] === "A") {
                      setTapCount(c => c + 1);
                    } else {
                      setTapErrors(e => e + 1);
                    }
                  }}
                  className="w-32 h-32 rounded-full bg-teal-500 text-white text-xl font-bold active:scale-90 transition-all shadow-xl shadow-teal-500/30 hover:bg-teal-600">
                  TAP
                </button>
                <p className="text-stone-400 text-xs mt-4">{tapIndex + 1} / {TAPPING_LETTERS.length}</p>
              </div>
            )}
            {tapPhase === "done" && (
              <div>
                <p className="text-stone-600 mb-4">
                  Task complete. The total A's were {TAPPING_LETTERS.split("").filter(l => l === "A").length}.
                  You tapped correctly {tapCount} times with {tapErrors} false taps.
                </p>
                <button onClick={() => {
                  const totalA = TAPPING_LETTERS.split("").filter(l => l === "A").length;
                  const missed = totalA - tapCount;
                  const totalErrors = tapErrors + Math.max(missed, 0);
                  addScore("tapping", totalErrors <= 1 ? 1 : 0);
                  next();
                }} className={btnPrimary}>Next</button>
              </div>
            )}
          </div>
        );

      case "serial7":
        return (
          <div>
            <DomainBadge />
            <h2 className="text-2xl font-bold text-stone-800 mb-2" style={{ fontFamily: "'DM Serif Display', Georgia, serif" }}>Serial 7 Subtraction</h2>
            <p className="text-stone-500 mb-6 text-sm">Starting from <strong>100</strong>, subtract 7 each time. Fill in the 5 results:</p>
            <div className="flex flex-wrap items-center justify-center gap-3 mb-6">
              <span className="text-2xl font-bold text-stone-400">100</span>
              {serialAnswers.map((val, i) => (
                <div key={i} className="flex items-center gap-2">
                  <span className="text-stone-300 text-xl">→</span>
                  <input type="text" value={val}
                    onChange={e => { const a = [...serialAnswers]; a[i] = e.target.value.replace(/[^0-9]/g, ""); setSerialAnswers(a); }}
                    className={`w-20 px-3 py-3 border-2 border-stone-200 rounded-xl text-center text-xl font-mono focus:outline-none focus:border-teal-500 transition-all`}
                    maxLength={3} placeholder="?" />
                </div>
              ))}
            </div>
            <div className="flex justify-between">
              <button onClick={prev} className={btnSecondary}>Back</button>
              <button onClick={() => { addScore("serial7", scoreSerial7()); next(); }} className={btnPrimary}>Next</button>
            </div>
          </div>
        );

      case "sentence":
        return (
          <div>
            <DomainBadge />
            <h2 className="text-2xl font-bold text-stone-800 mb-2" style={{ fontFamily: "'DM Serif Display', Georgia, serif" }}>Sentence Repetition</h2>
            {sentencePhase === "show" ? (
              <>
                <p className="text-stone-500 mb-4 text-sm">Read this sentence carefully, then click to hide it and type it exactly:</p>
                <div className="bg-stone-50 rounded-2xl p-6 border-2 border-stone-200 mb-6">
                  <p className="text-xl text-stone-800 font-medium leading-relaxed">{SENTENCES[sentenceIndex]}</p>
                </div>
                <button onClick={() => setSentencePhase("input")} className={btnPrimary}>I've read it — Hide & Type</button>
              </>
            ) : (
              <>
                <p className="text-stone-500 mb-4 text-sm">Type the sentence exactly as it was shown (Sentence {sentenceIndex + 1} of 2):</p>
                <textarea value={sentenceInput} onChange={e => setSentenceInput(e.target.value)}
                  className={`${inputClass} h-24 resize-none`} autoFocus placeholder="Type the sentence here..." />
                <div className="flex justify-end mt-4">
                  <button onClick={() => {
                    const isExact = sentenceInput.trim().replace(/[^\w\s]/g, "").toLowerCase() ===
                      SENTENCES[sentenceIndex].replace(/[^\w\s]/g, "").toLowerCase();
                    const newScores = [...sentenceScores, isExact ? 1 : 0];
                    setSentenceScores(newScores);
                    if (sentenceIndex < 1) {
                      setSentenceIndex(1);
                      setSentenceInput("");
                      setSentencePhase("show");
                    } else {
                      addScore("sentence", newScores.reduce((a, b) => a + b, 0));
                      next();
                    }
                  }} className={btnPrimary}>Submit</button>
                </div>
              </>
            )}
          </div>
        );

      case "fluency":
        return (
          <div>
            <DomainBadge />
            <h2 className="text-2xl font-bold text-stone-800 mb-2" style={{ fontFamily: "'DM Serif Display', Georgia, serif" }}>Verbal Fluency</h2>
            <p className="text-stone-500 mb-4 text-sm">
              Type as many words as you can that begin with the letter <strong>"F"</strong> in 60 seconds.
              Separate words with spaces. No proper nouns, numbers, or variations (e.g. fish, fishing, fished = 1 word).
            </p>
            <div className="flex items-center justify-center gap-4 mb-4">
              <div className={`text-4xl font-mono font-bold ${fluencyTimer <= 10 ? "text-red-500" : "text-stone-700"}`}>
                {String(Math.floor(fluencyTimer / 60)).padStart(1, "0")}:{String(fluencyTimer % 60).padStart(2, "0")}
              </div>
              {!fluencyRunning && fluencyTimer === 60 && (
                <button onClick={() => setFluencyRunning(true)} className={btnPrimary}>Start Timer</button>
              )}
            </div>
            <textarea value={fluencyWords} onChange={e => setFluencyWords(e.target.value)}
              disabled={!fluencyRunning && fluencyTimer === 60}
              className={`${inputClass} h-32 resize-none ${!fluencyRunning && fluencyTimer === 60 ? "opacity-50" : ""}`}
              placeholder="Type F-words separated by spaces..." />
            {(fluencyTimer === 0 || (fluencyRunning)) && (
              <div className="flex justify-end mt-4">
                <button onClick={() => { setFluencyRunning(false); addScore("fluency", scoreFluency()); next(); }} className={btnPrimary}>
                  {fluencyTimer === 0 ? "Next" : "Stop & Continue"}
                </button>
              </div>
            )}
          </div>
        );

      case "abstraction":
        return (
          <div>
            <DomainBadge />
            <h2 className="text-2xl font-bold text-stone-800 mb-2" style={{ fontFamily: "'DM Serif Display', Georgia, serif" }}>Abstraction</h2>
            <p className="text-stone-500 mb-6 text-sm">How are these two items similar? Type what category or concept they share:</p>
            {ABSTRACTION_PAIRS.map((pair, i) => (
              <div key={i} className="bg-stone-50 rounded-2xl p-5 border border-stone-200 mb-4">
                <p className="text-lg font-semibold text-stone-700 mb-3">
                  <span className="text-teal-600">{pair.a}</span> &amp; <span className="text-teal-600">{pair.b}</span>
                </p>
                <input type="text" value={absInputs[i]}
                  onChange={e => { const a = [...absInputs]; a[i] = e.target.value; setAbsInputs(a); }}
                  className={inputClass} placeholder="They are both..." />
              </div>
            ))}
            <div className="flex justify-between mt-4">
              <button onClick={prev} className={btnSecondary}>Back</button>
              <button onClick={() => {
                addScore("abstraction", scoreAbstraction(0) + scoreAbstraction(1));
                next();
              }} className={btnPrimary}>Next</button>
            </div>
          </div>
        );

      case "recall":
        return (
          <div>
            <DomainBadge />
            <h2 className="text-2xl font-bold text-stone-800 mb-2" style={{ fontFamily: "'DM Serif Display', Georgia, serif" }}>Delayed Recall</h2>
            <p className="text-stone-500 mb-6 text-sm">
              Earlier, you memorized 5 words. Without any hints, type as many as you can remember:
            </p>
            <div className="grid grid-cols-1 gap-3 max-w-md mx-auto mb-6">
              {recallInputs.map((val, i) => (
                <input key={i} type="text" value={val}
                  onChange={e => { const a = [...recallInputs]; a[i] = e.target.value; setRecallInputs(a); }}
                  className={inputClass} placeholder={`Word ${i + 1}`} />
              ))}
            </div>
            <div className="flex justify-between">
              <button onClick={prev} className={btnSecondary}>Back</button>
              <button onClick={() => { addScore("recall", scoreRecall()); next(); }} className={btnPrimary}>Next</button>
            </div>
          </div>
        );

      case "orientation":
        return (
          <div>
            <DomainBadge />
            <h2 className="text-2xl font-bold text-stone-800 mb-2" style={{ fontFamily: "'DM Serif Display', Georgia, serif" }}>Orientation</h2>
            <p className="text-stone-500 mb-6 text-sm">Answer the following questions about today's date and your current location:</p>
            <div className="grid grid-cols-2 gap-4 max-w-lg mx-auto mb-6">
              {[
                { key: "date", label: "Today's Date (number)", placeholder: "e.g. 17" },
                { key: "month", label: "Month", placeholder: "e.g. March" },
                { key: "year", label: "Year", placeholder: "e.g. 2026" },
                { key: "day", label: "Day of the Week", placeholder: "e.g. Tuesday" },
                { key: "place", label: "Name of this place", placeholder: "e.g. Home, Office" },
                { key: "city", label: "City", placeholder: "e.g. Singapore" },
              ].map(f => (
                <div key={f.key}>
                  <label className="text-xs font-semibold text-stone-500 mb-1 block">{f.label}</label>
                  <input type="text" value={orientAnswers[f.key]}
                    onChange={e => setOrientAnswers({ ...orientAnswers, [f.key]: e.target.value })}
                    className={inputClass} placeholder={f.placeholder} />
                </div>
              ))}
            </div>
            <div className="flex justify-between">
              <button onClick={prev} className={btnSecondary}>Back</button>
              <button onClick={() => { addScore("orientation", scoreOrientation()); next(); }} className={btnPrimary}>See Results</button>
            </div>
          </div>
        );

      case "results": {
        const total = totalScore();
        const ds = domainScores();
        const passed = total >= 26;
        const interpretation = passed ? { label: "Normal Cognition", color: "text-emerald-600", bg: "bg-emerald-50", border: "border-emerald-200" }
          : total >= 18 ? { label: "Possible Mild Cognitive Impairment", color: "text-amber-600", bg: "bg-amber-50", border: "border-amber-200" }
          : total >= 10 ? { label: "Possible Moderate Impairment", color: "text-orange-600", bg: "bg-orange-50", border: "border-orange-200" }
          : { label: "Possible Severe Impairment", color: "text-red-600", bg: "bg-red-50", border: "border-red-200" };

        // Save results for ACP flow
        if (typeof window !== "undefined") {
          localStorage.setItem("moca_score", String(total));
          localStorage.setItem("moca_passed", String(passed));
        }
        const fromACP = typeof window !== "undefined" && !!localStorage.getItem("acp_user_age");

        return (
          <div className="text-center">
            <h2 className="text-3xl font-bold text-stone-800 mb-2" style={{ fontFamily: "'DM Serif Display', Georgia, serif" }}>Assessment Results</h2>
            <p className="text-stone-400 text-sm mb-6">MoCA Self-Assessment Summary</p>
            <div className={`inline-block px-8 py-6 rounded-3xl ${interpretation.bg} border-2 ${interpretation.border} mb-6`}>
              <p className="text-6xl font-bold text-stone-800 mb-1">{total}<span className="text-2xl text-stone-400">/30</span></p>
              <p className={`text-lg font-semibold ${interpretation.color}`}>{interpretation.label}</p>
              {education === "<=12" && <p className="text-xs text-stone-400 mt-1">+1 point education adjustment applied</p>}
            </div>

            <div className="max-w-md mx-auto mb-6">
              <h3 className="text-sm font-bold text-stone-500 uppercase tracking-wider mb-4">Domain Breakdown</h3>
              {Object.entries(domainMax).map(([domain, max]) => {
                const score = ds[domain] || 0;
                const pct = (score / max) * 100;
                return (
                  <div key={domain} className="mb-3">
                    <div className="flex justify-between text-sm mb-1">
                      <span className="text-stone-600 font-medium">{domain}</span>
                      <span className="font-bold text-stone-800">{score}/{max}</span>
                    </div>
                    <div className="h-3 bg-stone-100 rounded-full overflow-hidden">
                      <div className={`h-full rounded-full transition-all duration-1000 ${pct >= 70 ? "bg-teal-500" : pct >= 40 ? "bg-amber-400" : "bg-red-400"}`}
                        style={{ width: `${Math.max(pct, 4)}%` }} />
                    </div>
                  </div>
                );
              })}
            </div>

            <div className="max-w-md mx-auto bg-stone-50 rounded-2xl p-5 border border-stone-200 mb-6 text-left">
              <p className="text-xs font-bold text-stone-400 uppercase tracking-wider mb-2">Score Interpretation Guide</p>
              <div className="space-y-1 text-sm">
                <p><span className="font-semibold text-emerald-600">26–30:</span> <span className="text-stone-600">Normal cognition</span></p>
                <p><span className="font-semibold text-amber-600">18–25:</span> <span className="text-stone-600">Mild cognitive impairment</span></p>
                <p><span className="font-semibold text-orange-600">10–17:</span> <span className="text-stone-600">Moderate cognitive impairment</span></p>
                <p><span className="font-semibold text-red-600">&lt;10:</span> <span className="text-stone-600">Severe cognitive impairment</span></p>
              </div>
            </div>

            <div className="max-w-md mx-auto bg-amber-50 border-2 border-amber-200 rounded-2xl p-5 text-left mb-6">
              <p className="text-amber-800 text-sm leading-relaxed">
                <strong>Reminder:</strong> This is an adapted self-administered screening tool and does not replace a formal clinical MoCA administered by a healthcare professional. If your score indicates possible impairment, please consult a qualified physician or neuropsychologist for comprehensive evaluation.
              </p>
            </div>

            {fromACP && passed && (
              <a
                href="/acp"
                className="inline-block w-full max-w-xs mx-auto py-4 px-6 rounded-xl bg-gradient-to-r from-teal-600 to-emerald-500 text-white font-bold text-lg hover:opacity-90 transition-opacity shadow-md text-center mb-4"
              >
                Proceed to Advance Care Plan →
              </a>
            )}
            {fromACP && !passed && (
              <div className="max-w-md mx-auto bg-orange-50 border-2 border-orange-200 rounded-2xl p-5 text-left mb-4">
                <p className="text-orange-800 text-sm leading-relaxed">
                  <strong>Note:</strong> Your score is below 26, which suggests possible cognitive impairment.
                  We recommend consulting a healthcare professional before completing your Advance Care Plan.
                  A caregiver or family member may assist you with the ACP process.
                </p>
                <a
                  href="/"
                  className="inline-block mt-3 py-2 px-4 rounded-lg bg-orange-100 border border-orange-300 text-orange-800 font-semibold text-sm hover:bg-orange-200 transition-colors"
                >
                  Back to Home
                </a>
              </div>
            )}
            <button onClick={() => {
              setSection(0);
              setScores({});
              setEducation(null);
              setTrailClicked([]);
              setTrailError(false);
              setClockChoice(null);
              setNamingAnswers(["","",""]);
              setMemoryPhase("show");
              setMemoryTrial(1);
              setDigitInput("");
              setDigitPhase("show");
              setTapPhase("ready");
              setTapIndex(0);
              setTapCount(0);
              setTapErrors(0);
              setSerialAnswers(["","","","",""]);
              setSentenceInput("");
              setSentenceIndex(0);
              setSentencePhase("show");
              setSentenceScores([]);
              setFluencyWords("");
              setFluencyTimer(60);
              setFluencyRunning(false);
              setAbsInputs(["",""]);
              setRecallInputs(["","","","",""]);
              setOrientAnswers({ date: "", month: "", year: "", day: "", place: "", city: "" });
            }} className={btnSecondary}>
              Restart Assessment
            </button>
          </div>
        );
      }
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-stone-50 via-white to-teal-50/30 p-4 md:p-8">
      <link href="https://fonts.googleapis.com/css2?family=DM+Serif+Display&display=swap" rel="stylesheet" />
      <div className="max-w-2xl mx-auto">
        {section > 0 && section < SECTIONS.length - 1 && <ProgressBar />}
        <div className={cardClass}>
          {renderSection()}
        </div>
        <p className="text-center text-xs text-stone-300 mt-6">
          Adapted from the Montreal Cognitive Assessment (Nasreddine et al., 2005) — For educational purposes only
        </p>
      </div>
    </div>
  );
}
