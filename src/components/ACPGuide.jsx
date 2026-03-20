import React from "react";
import { useState, useRef, useCallback } from "react";
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  ResponsiveContainer,
  RadarChart,
  Radar,
  PolarGrid,
  PolarAngleAxis,
  PolarRadiusAxis,
} from "recharts";

const STEPS = [
  "welcome",
  "experiences",
  "enjoyLife",
  "support",
  "concerns",
  "treatmentViews",
  "endOfLifeViews",
  "scenarios",
  "carePlace",
  "endOfLifePlace",
  "priorities",
  "spokesperson",
  "review",
];

const STEP_LABELS = [
  "Welcome",
  "My Experiences",
  "Things I Enjoy",
  "My Support",
  "My Concerns",
  "Treatment Views",
  "End-of-Life Views",
  "Scenarios",
  "Care Options",
  "End-of-Life Place",
  "My Priorities",
  "Spokesperson",
  "My Draft ACP",
];

const C = {
  bg: "#FFF9F2",
  bgAlt: "#FFF3E6",
  primary: "#E85D26",
  primaryLight: "#FF8A5C",
  primarySoft: "#FFE8DC",
  accent: "#D4A24E",
  accentLight: "#F5DEB3",
  olive: "#8B9A46",
  oliveLight: "#E8EDCC",
  text: "#2D2A26",
  textMuted: "#7A746C",
  white: "#FFFFFF",
  border: "#E8DFD4",
  card: "#FFFFFF",
  shadow: "rgba(45,42,38,0.08)",
  info: "#E3F0FC",
  infoBorder: "#90C4E8",
  infoText: "#1A5276",
};

const font = "'Source Serif 4', Georgia, serif";

const RESIDENTIAL_SUBSIDY = [
  { tier: "≤$800", sc: 75, pr: 50 },
  { tier: "$801–1.2k", sc: 75, pr: 50 },
  { tier: "$1.2–1.6k", sc: 60, pr: 40 },
  { tier: "$1.6–2k", sc: 50, pr: 35 },
  { tier: "$2–2.6k", sc: 40, pr: 25 },
  { tier: "$2.6–3.6k", sc: 10, pr: 10 },
  { tier: ">$3.6k", sc: 0, pr: 0 },
];

const NON_RESIDENTIAL_SUBSIDY = [
  { tier: "≤$800", sc: 80, pr: 55 },
  { tier: "$801–1.2k", sc: 80, pr: 55 },
  { tier: "$1.2–1.6k", sc: 60, pr: 40 },
  { tier: "$1.6–2k", sc: 50, pr: 35 },
  { tier: "$2–2.6k", sc: 40, pr: 25 },
  { tier: "$2.6–3.6k", sc: 30, pr: 15 },
  { tier: ">$3.6k", sc: 0, pr: 0 },
];

const PALLIATIVE_SUBSIDY = [
  { tier: "≤$800", sc: 80, pr: 50 },
  { tier: "$801–1.2k", sc: 80, pr: 50 },
  { tier: "$1.2–1.6k", sc: 65, pr: 40 },
  { tier: "$1.6–2k", sc: 55, pr: 35 },
  { tier: "$2–2.6k", sc: 45, pr: 25 },
  { tier: "$2.6–3.6k", sc: 35, pr: 15 },
  { tier: ">$3.6k", sc: 0, pr: 0 },
];

function useWindowWidth() {
  const [width, setWidth] = React.useState(
    typeof window !== "undefined" ? window.innerWidth : 520
  );
  React.useEffect(() => {
    const handle = () => setWidth(window.innerWidth);
    window.addEventListener("resize", handle);
    return () => window.removeEventListener("resize", handle);
  }, []);
  return width;
}

function ChipSelect({ options, selected, onToggle }) {
  return (
    <div style={{ display: "flex", flexWrap: "wrap", gap: "10px" }}>
      {options.map((opt) => {
        const isSel = selected.includes(opt);
        return (
          <button
            key={opt}
            onClick={() => onToggle(opt)}
            style={{
              padding: "12px 20px",
              borderRadius: "28px",
              border: `2px solid ${isSel ? C.primary : C.border}`,
              background: isSel ? C.primarySoft : C.white,
              color: isSel ? C.primary : C.text,
              fontFamily: font,
              fontSize: "15px",
              fontWeight: isSel ? "600" : "400",
              cursor: "pointer",
              transition: "all 0.25s ease",
              lineHeight: "1.3",
              textAlign: "center",
            }}
          >
            {opt}
          </button>
        );
      })}
    </div>
  );
}

function SliderScale({ value, onChange, leftLabel, rightLabel, labels }) {
  const w = useWindowWidth();
  const btnSize = w < 380 ? "44px" : "52px";
  return (
    <div style={{ margin: "16px 0" }}>
      <div
        style={{
          display: "flex",
          justifyContent: "space-between",
          marginBottom: "10px",
        }}
      >
        <span
          style={{
            fontSize: "13px",
            color: C.textMuted,
            maxWidth: "40%",
            fontFamily: font,
          }}
        >
          {leftLabel}
        </span>
        <span
          style={{
            fontSize: "13px",
            color: C.textMuted,
            maxWidth: "40%",
            textAlign: "right",
            fontFamily: font,
          }}
        >
          {rightLabel}
        </span>
      </div>
      <div style={{ display: "flex", gap: "8px", justifyContent: "center" }}>
        {[1, 2, 3, 4, 5].map((n) => (
          <button
            key={n}
            onClick={() => onChange(n)}
            style={{
              width: btnSize,
              height: btnSize,
              borderRadius: "50%",
              border: `2px solid ${value === n ? C.primary : C.border}`,
              background: value === n ? C.primary : C.white,
              color: value === n ? C.white : C.text,
              fontSize: "18px",
              fontWeight: "600",
              cursor: "pointer",
              transition: "all 0.2s ease",
              fontFamily: font,
            }}
          >
            {n}
          </button>
        ))}
      </div>
      {labels && (
        <div
          style={{
            textAlign: "center",
            marginTop: "8px",
            fontSize: "14px",
            color: C.primary,
            fontWeight: "500",
            fontFamily: font,
          }}
        >
          {value ? labels[value - 1] : "Select a value"}
        </div>
      )}
    </div>
  );
}

function TextInput({ value, onChange, placeholder, multiline = false }) {
  const baseStyle = {
    width: "100%",
    padding: "14px 18px",
    borderRadius: "14px",
    border: `2px solid ${C.border}`,
    background: C.white,
    color: C.text,
    fontSize: "15px",
    fontFamily: font,
    outline: "none",
    transition: "border-color 0.2s",
    resize: multiline ? "vertical" : "none",
    boxSizing: "border-box",
  };
  const handlers = {
    onFocus: (e) => (e.target.style.borderColor = C.primary),
    onBlur: (e) => (e.target.style.borderColor = C.border),
  };
  if (multiline) {
    return (
      <textarea
        value={value}
        onChange={(e) => onChange(e.target.value)}
        placeholder={placeholder}
        rows={3}
        style={baseStyle}
        {...handlers}
      />
    );
  }
  return (
    <input
      type="text"
      value={value}
      onChange={(e) => onChange(e.target.value)}
      placeholder={placeholder}
      style={baseStyle}
      {...handlers}
    />
  );
}

function SectionCard({ title, subtitle, children, icon }) {
  return (
    <div
      style={{
        background: C.card,
        borderRadius: "20px",
        padding: "clamp(20px, 4vw, 28px) clamp(16px, 3.5vw, 24px)",
        marginBottom: "20px",
        boxShadow: `0 2px 16px ${C.shadow}`,
        border: `1px solid ${C.border}`,
      }}
    >
      {icon && (
        <div style={{ fontSize: "28px", marginBottom: "8px" }}>{icon}</div>
      )}
      {title && (
        <h3
          style={{
            fontFamily: font,
            fontSize: "20px",
            fontWeight: "700",
            color: C.text,
            margin: "0 0 4px 0",
          }}
        >
          {title}
        </h3>
      )}
      {subtitle && (
        <p
          style={{
            fontFamily: font,
            fontSize: "14px",
            color: C.textMuted,
            margin: "0 0 18px 0",
            lineHeight: "1.5",
          }}
        >
          {subtitle}
        </p>
      )}
      {children}
    </div>
  );
}

function CostTag({ label, amount }) {
  return (
    <div
      style={{
        display: "inline-flex",
        alignItems: "center",
        gap: "6px",
        background: C.accentLight,
        borderRadius: "8px",
        padding: "4px 10px",
        margin: "3px 4px 3px 0",
        fontSize: "13px",
        fontWeight: "600",
        color: C.text,
      }}
    >
      <span style={{ opacity: 0.7, fontWeight: "400" }}>{label}:</span>{" "}
      {amount}
    </div>
  );
}

function SubsidyChart({ data, title }) {
  return (
    <div style={{ marginTop: "12px" }}>
      {title && (
        <p
          style={{
            fontFamily: font,
            fontSize: "13px",
            fontWeight: "700",
            color: C.text,
            margin: "0 0 8px 0",
          }}
        >
          {title}
        </p>
      )}
      <ResponsiveContainer width="100%" height={200}>
        <BarChart
          data={data}
          margin={{ top: 5, right: 5, left: -20, bottom: 5 }}
        >
          <CartesianGrid strokeDasharray="3 3" stroke={C.border} />
          <XAxis
            dataKey="tier"
            tick={{ fontSize: 10, fill: C.textMuted, fontFamily: font }}
            interval={0}
            angle={-25}
            textAnchor="end"
            height={50}
          />
          <YAxis
            tick={{ fontSize: 11, fill: C.textMuted }}
            tickFormatter={(v) => `${v}%`}
            domain={[0, 100]}
          />
          <Tooltip
            formatter={(v) => `${v}%`}
            contentStyle={{
              fontFamily: font,
              fontSize: "13px",
              borderRadius: "10px",
              border: `1px solid ${C.border}`,
            }}
          />
          <Legend
            wrapperStyle={{ fontSize: "12px", fontFamily: font }}
            iconType="circle"
          />
          <Bar
            dataKey="sc"
            name="SG Citizen"
            fill={C.olive}
            radius={[4, 4, 0, 0]}
          />
          <Bar
            dataKey="pr"
            name="PR"
            fill={C.accent}
            radius={[4, 4, 0, 0]}
          />
        </BarChart>
      </ResponsiveContainer>
      <p
        style={{
          fontSize: "11px",
          color: C.textMuted,
          fontFamily: font,
          marginTop: "4px",
          textAlign: "center",
        }}
      >
        PCHI = Per Capita Household Income
      </p>
    </div>
  );
}

function CareOptionCard({
  title,
  description,
  icon,
  isSelected,
  onClick,
  details,
  isExpanded,
  onToggleExpand,
}) {
  return (
    <div
      style={{
        marginBottom: "14px",
        borderRadius: "16px",
        border: `2px solid ${isSelected ? C.primary : C.border}`,
        background: isSelected ? C.primarySoft : C.white,
        overflow: "hidden",
        transition: "all 0.25s ease",
      }}
    >
      <div
        onClick={onClick}
        style={{
          padding: "clamp(14px, 3vw, 20px)",
          cursor: "pointer",
          display: "flex",
          alignItems: "flex-start",
          gap: "14px",
        }}
      >
        <span style={{ fontSize: "30px", flexShrink: 0 }}>{icon}</span>
        <div style={{ flex: 1, minWidth: 0 }}>
          <div
            style={{
              fontFamily: font,
              fontSize: "17px",
              fontWeight: "700",
              color: isSelected ? C.primary : C.text,
              marginBottom: "4px",
            }}
          >
            {title}
          </div>
          <div
            style={{
              fontFamily: font,
              fontSize: "14px",
              color: C.textMuted,
              lineHeight: "1.5",
            }}
          >
            {description}
          </div>
        </div>
        <div
          style={{
            width: "24px",
            height: "24px",
            borderRadius: "50%",
            border: `2px solid ${isSelected ? C.primary : C.border}`,
            background: isSelected ? C.primary : "transparent",
            flexShrink: 0,
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            marginTop: "2px",
          }}
        >
          {isSelected && (
            <span style={{ color: C.white, fontSize: "14px" }}>✓</span>
          )}
        </div>
      </div>

      {details && (
        <div
          style={{
            borderTop: `1px solid ${isSelected ? "rgba(232,93,38,0.2)" : C.border}`,
          }}
        >
          <div
            onClick={(e) => {
              e.stopPropagation();
              onToggleExpand();
            }}
            style={{
              padding: "10px clamp(14px, 3vw, 20px)",
              cursor: "pointer",
              display: "flex",
              alignItems: "center",
              justifyContent: "space-between",
              background: isExpanded
                ? C.info
                : isSelected
                  ? "rgba(255,232,220,0.5)"
                  : C.bgAlt,
              transition: "background 0.2s ease",
            }}
          >
            <span
              style={{
                fontFamily: font,
                fontSize: "13.5px",
                fontWeight: "600",
                color: isExpanded ? C.infoText : C.primary,
              }}
            >
              ℹ️{" "}
              {isExpanded
                ? "Hide details"
                : "Learn more — costs, subsidies & eligibility"}
            </span>
            <span
              style={{
                fontSize: "12px",
                color: C.textMuted,
                transform: isExpanded ? "rotate(180deg)" : "rotate(0deg)",
                transition: "transform 0.25s ease",
                flexShrink: 0,
                marginLeft: "8px",
              }}
            >
              ▼
            </span>
          </div>

          {isExpanded && (
            <div
              style={{
                padding: "16px clamp(14px, 3vw, 20px)",
                background: C.info,
                fontFamily: font,
                fontSize: "13.5px",
                color: C.text,
                lineHeight: "1.65",
                borderTop: `1px solid ${C.infoBorder}`,
              }}
            >
              {details}
            </div>
          )}
        </div>
      )}
    </div>
  );
}

function ProgressBar({ current, total }) {
  const pct = ((current + 1) / total) * 100;
  return (
    <div style={{ marginBottom: "24px" }}>
      <div
        style={{
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
          marginBottom: "8px",
        }}
      >
        <span style={{ fontFamily: font, fontSize: "13px", color: C.textMuted }}>
          Step {current + 1} of {total}
        </span>
        <span
          style={{
            fontFamily: font,
            fontSize: "13px",
            color: C.primary,
            fontWeight: "600",
          }}
        >
          {STEP_LABELS[current]}
        </span>
      </div>
      <div
        style={{
          height: "6px",
          background: C.border,
          borderRadius: "3px",
          overflow: "hidden",
        }}
      >
        <div
          style={{
            height: "100%",
            width: `${pct}%`,
            background: `linear-gradient(90deg, ${C.primary}, ${C.primaryLight})`,
            borderRadius: "3px",
            transition: "width 0.5s ease",
          }}
        />
      </div>
    </div>
  );
}

function InfoBox({ children, variant = "olive" }) {
  const bg =
    variant === "olive" ? "rgba(139,154,70,0.15)" : C.info;
  const bdr = variant === "olive" ? C.olive : C.infoBorder;
  return (
    <div
      style={{
        marginTop: "10px",
        padding: "10px 12px",
        background: bg,
        borderRadius: "8px",
        fontSize: "13px",
        fontFamily: font,
        lineHeight: "1.6",
        borderLeft: `3px solid ${bdr}`,
      }}
    >
      {children}
    </div>
  );
}

function HospitalDetails() {
  return (
    <div>
      <p style={{ margin: "0 0 8px 0" }}>
        Acute hospitals (e.g. SGH, NUH, TTSH, CGH) provide the full range of
        medical facilities and specialist care. This is most appropriate for
        severely ill patients or those requiring complex procedures.
      </p>
      <div style={{ marginTop: "8px" }}>
        <strong>Estimated costs (subsidised ward):</strong>
        <div style={{ marginTop: "6px", display: "flex", flexWrap: "wrap" }}>
          <CostTag label="Class C ward" amount="~$35–$80/day" />
          <CostTag label="Class B2 ward" amount="~$80–$200/day" />
        </div>
      </div>
      <p style={{ marginTop: "10px", fontSize: "13px", color: C.textMuted }}>
        Costs vary by ward class, treatment, and length of stay. Singapore
        Citizens qualify for subsidised ward rates. MediShield Life and
        Integrated Shield Plans can help cover inpatient costs. MediSave can be
        used for hospitalisation bills.
      </p>
    </div>
  );
}

function CommunityHospitalDetails() {
  return (
    <div>
      <p style={{ margin: "0 0 8px 0" }}>
        Community hospitals (e.g. Bright Vision, Ren Ci, St Andrew's, Sengkang
        Community Hospital) provide short-term care for patients recovering after
        hospital discharge — typically 2 to 6 weeks of rehabilitation.
      </p>
      <div style={{ marginTop: "8px" }}>
        <strong>Estimated costs:</strong>
        <div style={{ marginTop: "6px", display: "flex", flexWrap: "wrap" }}>
          <CostTag label="Subsidised ward" amount="~$50–$150/day" />
          <CostTag label="Before subsidy" amount="~$250–$450/day" />
        </div>
      </div>
      <p style={{ marginTop: "10px" }}>
        <strong>Subsidies:</strong> Singapore Citizens can receive subsidies
        based on ward class and PCHI. MediSave can be used (up to $250/day for
        general inpatient care). MediShield Life covers community hospital stays.
      </p>
      <p style={{ fontSize: "13px", color: C.textMuted }}>
        Referral from an acute hospital is typically required. Speak with the
        hospital medical social worker for subsidy assessment.
      </p>
    </div>
  );
}

function NursingHomeDetails() {
  return (
    <div>
      <p style={{ margin: "0 0 8px 0" }}>
        Nursing homes provide long-term residential care for those who need help
        with most Activities of Daily Living (ADLs) and/or have daily nursing
        care needs. Residents receive help with bathing, eating, toileting, wound
        care, tube-feeding, and rehabilitation.
      </p>
      <div style={{ marginTop: "8px" }}>
        <strong>Estimated monthly costs (before subsidies):</strong>
        <div style={{ marginTop: "6px", display: "flex", flexWrap: "wrap" }}>
          <CostTag label="Basic / shared" amount="$2,000–$3,600/mth" />
          <CostTag label="Higher care needs" amount="$3,000–$4,500/mth" />
        </div>
      </div>
      <SubsidyChart
        data={RESIDENTIAL_SUBSIDY}
        title="MOH Residential LTC Subsidies by PCHI:"
      />
      <InfoBox>
        <strong>💡 Budget 2025 update:</strong> From July 2026, subsidies will be
        enhanced and the PCHI threshold will be raised from $3,600 to $4,800.
        Seniors born in 1969 or earlier will receive an additional 5% subsidy for
        residential LTC. One-off rebates are available from July 2025 to June
        2026.
      </InfoBox>
      <p style={{ marginTop: "10px", fontSize: "13px" }}>
        <strong>Other financial support:</strong> MediFund (safety net for those
        who still can't afford bills), CareShield Life payouts (~$662/mth for
        eligible claims), ElderShield.
      </p>
      <p style={{ fontSize: "13px", color: C.textMuted }}>
        To apply, get a referral from a hospital, polyclinic, or GP. AIC can
        also help: call 1800 650 6060.
      </p>
    </div>
  );
}

function HomeCareDetails() {
  return (
    <div>
      <p style={{ margin: "0 0 8px 0" }}>
        Home care allows you to receive professional care in the comfort of your
        home. Multiple services are available:
      </p>
      <div style={{ marginTop: "10px" }}>
        <strong>Services & estimated costs (before subsidies):</strong>
        <div
          style={{
            marginTop: "8px",
            display: "flex",
            flexDirection: "column",
            gap: "6px",
          }}
        >
          <div>
            <CostTag label="Home Nursing" amount="From ~$62/visit" /> — wound
            care, injections, tube changes
          </div>
          <div>
            <CostTag label="Home Medical" amount="From ~$100–$200/visit" /> —
            doctor visits for chronic conditions
          </div>
          <div>
            <CostTag label="Home Therapy" amount="From ~$116–$160/visit" /> —
            physio, occupational, speech therapy
          </div>
          <div>
            <CostTag label="Home Personal Care" amount="From ~$20–$40/hr" /> —
            help with bathing, meals, light housekeeping
          </div>
          <div>
            <CostTag label="Meals-on-Wheels" amount="From ~$3.50/meal" /> —
            delivered meals for homebound seniors
          </div>
        </div>
      </div>
      <p style={{ marginTop: "12px" }}>
        <strong>With subsidies, costs can be significantly lower.</strong> E.g.
        NTUC Health home nursing starts from just $1.80/visit at the highest
        subsidy tier.
      </p>
      <SubsidyChart
        data={NON_RESIDENTIAL_SUBSIDY}
        title="MOH Non-Residential LTC Subsidies by PCHI:"
      />
      <InfoBox>
        <strong>💡 Additional support:</strong>
        <br />• <strong>Home Caregiving Grant (HCG):</strong> Up to $400/mth
        (rising to $600/mth from Apr 2026) for families caring for someone
        needing help with ≥3 ADLs. PCHI threshold expanding to $4,800.
        <br />• <strong>Seniors' Mobility & Enabling Fund (SMF):</strong> Up to
        90% subsidy on assistive devices and up to 80% on home healthcare items
        (for SC aged 60+, PCHI ≤$4,800).
        <br />• <strong>Foreign Domestic Worker Levy Concession:</strong> Reduced
        levy of $60/mth (from $300) if caring for an elderly family member.
      </InfoBox>
      <p style={{ fontSize: "13px", color: C.textMuted, marginTop: "8px" }}>
        Must be SC or PR receiving care from MOH-funded providers. Get a referral
        from a hospital, polyclinic, or GP. Visit AIC Link or call 1800 650
        6060.
      </p>
    </div>
  );
}

function CentreBasedDetails() {
  return (
    <div>
      <p style={{ margin: "0 0 8px 0" }}>
        Day care centres provide physical, social, and recreational programmes in
        a supervised setting while family members are at work.
      </p>
      <div style={{ marginTop: "8px", fontSize: "13.5px" }}>
        <p style={{ margin: "4px 0" }}>
          • <strong>Maintenance Day Care:</strong> Activities, meals, personal
          care support, and social interaction
        </p>
        <p style={{ margin: "4px 0" }}>
          • <strong>Day Rehabilitation:</strong> Physiotherapy and occupational
          therapy to regain strength and function
        </p>
        <p style={{ margin: "4px 0" }}>
          • <strong>Dementia Day Care:</strong> Specialised programmes to
          stimulate mind and body for persons living with dementia
        </p>
      </div>
      <div style={{ marginTop: "10px" }}>
        <strong>Estimated costs (before subsidies):</strong>
        <div style={{ marginTop: "6px", display: "flex", flexWrap: "wrap" }}>
          <CostTag label="Day care" amount="~$30–$60/day" />
          <CostTag label="Dementia day care" amount="~$40–$75/day" />
        </div>
      </div>
      <p style={{ marginTop: "8px" }}>
        Subsidies follow the same Non-Residential LTC framework (up to 80% for
        SC). Transport may be provided or subsidised.
      </p>
      <SubsidyChart
        data={NON_RESIDENTIAL_SUBSIDY}
        title="Non-Residential LTC Subsidies by PCHI:"
      />
      <p style={{ fontSize: "13px", color: C.textMuted, marginTop: "8px" }}>
        Referral from hospital, polyclinic, or GP required. Contact AIC at 1800
        650 6060 for nearest centres.
      </p>
    </div>
  );
}

function EOLHospitalDetails() {
  return (
    <div>
      <p style={{ margin: "0 0 8px 0" }}>
        Hospitals provide access to the full range of medical facilities and
        specialist palliative care teams. Appropriate if care needs are complex
        or require close monitoring. Most public hospitals have palliative care
        units or consult teams.
      </p>
      <div style={{ marginTop: "8px" }}>
        <strong>Estimated costs:</strong>
        <div style={{ marginTop: "6px", display: "flex", flexWrap: "wrap" }}>
          <CostTag label="Subsidised ward" amount="$35–$200/day" />
        </div>
      </div>
      <p style={{ marginTop: "8px", fontSize: "13px" }}>
        Covered by MediShield Life and Integrated Shield Plans. MediSave can be
        used for inpatient stays. Ward class subsidies apply for SC and PR.
      </p>
    </div>
  );
}

function EOLNursingHomeDetails() {
  return (
    <div>
      <p style={{ margin: "0 0 8px 0" }}>
        Nursing homes provide round-the-clock care with familiar staff. Some
        nursing homes have dedicated palliative care programmes and can
        coordinate with hospice services for symptom management.
      </p>
      <div style={{ marginTop: "8px" }}>
        <strong>Estimated costs (before subsidies):</strong>
        <div style={{ marginTop: "6px", display: "flex", flexWrap: "wrap" }}>
          <CostTag label="Monthly" amount="$2,000–$4,500" />
        </div>
      </div>
      <SubsidyChart
        data={RESIDENTIAL_SUBSIDY}
        title="Residential LTC Subsidies (up to 75% for SC):"
      />
      <p style={{ fontSize: "13px", color: C.textMuted, marginTop: "8px" }}>
        CareShield Life payouts (~$662/mth) and MediFund can supplement. Contact
        AIC or a medical social worker for subsidy application.
      </p>
    </div>
  );
}

function HospiceDetails() {
  return (
    <div>
      <p style={{ margin: "0 0 8px 0" }}>
        Inpatient hospices (e.g. Dover Park Hospice, Assisi Hospice, St Joseph's
        Home) specialise in symptom relief and comfort care for patients in the
        final stages of an incurable illness. Services include pain management,
        emotional and spiritual support, and family counselling.
      </p>
      <div style={{ marginTop: "8px" }}>
        <strong>Estimated costs (before subsidies):</strong>
        <div style={{ marginTop: "6px", display: "flex", flexWrap: "wrap" }}>
          <CostTag label="Inpatient hospice" amount="~$250–$350/day" />
          <CostTag label="After subsidies" amount="~$75–$310/day" />
          <CostTag label="Monthly estimate" amount="~$7,000 before subsidy" />
        </div>
      </div>
      <SubsidyChart
        data={PALLIATIVE_SUBSIDY}
        title="Palliative Care Subsidies (MOH):"
      />
      <InfoBox>
        <strong>💡 MediSave for hospice care:</strong> Patients can use their own
        MediSave up to $250–$350/day depending on the level of palliative care.
        Family members' MediSave can also be used (lifetime limit of $2,500 per
        patient for home palliative and day hospice).
      </InfoBox>
      <p style={{ marginTop: "8px", fontSize: "13px" }}>
        <strong>Note:</strong> Some hospices like HCA Hospice provide services at
        no charge to patients, regardless of financial status. Dover Park
        Hospice's Day Care Service is fully funded.
      </p>
      <p style={{ fontSize: "13px", color: C.textMuted, marginTop: "6px" }}>
        Referral from a hospital physician or GP is required. MediFund is
        available as a final safety net.
      </p>
    </div>
  );
}

function HomeHospiceDetails() {
  return (
    <div>
      <p style={{ margin: "0 0 8px 0" }}>
        Hospice home care brings palliative support to your home — including
        regular visits by doctors, nurses, medical social workers, and
        volunteers. Covers pain management, symptom control, emotional support,
        and caregiver training.
      </p>
      <p style={{ marginTop: "6px" }}>
        Providers include HCA Hospice, Assisi Hospice, Dover Park Hospice, and
        others.
      </p>
      <div style={{ marginTop: "8px" }}>
        <strong>Estimated costs:</strong>
        <div style={{ marginTop: "6px", display: "flex", flexWrap: "wrap" }}>
          <CostTag label="Many providers" amount="Free of charge" />
          <CostTag label="Others" amount="Subsidised based on PCHI" />
        </div>
      </div>
      <p style={{ marginTop: "8px", fontSize: "13px" }}>
        <strong>HCA Hospice</strong> provides all home hospice, day hospice, and
        Star PALS services at no charge to patients — regardless of financial
        status. MOH subsidies still apply for the provider's funding.
      </p>
      <SubsidyChart
        data={PALLIATIVE_SUBSIDY}
        title="Palliative Care Subsidies:"
      />
      <InfoBox>
        <strong>💡 Additional support at home:</strong>
        <br />• <strong>Home Caregiving Grant:</strong> Up to $400/mth (rising to
        $600 from Apr 2026)
        <br />• <strong>MediSave:</strong> No withdrawal limit for home
        palliative care from patient's own account
        <br />• <strong>CareShield Life:</strong> ~$662/mth payouts if severely
        disabled (≥3 ADLs)
        <br />• <strong>FDW Levy Concession:</strong> $60/mth reduced levy for
        domestic helper caring for elderly
      </InfoBox>
      <p style={{ fontSize: "13px", color: C.textMuted, marginTop: "8px" }}>
        Referral from primary physician (hospital or GP) required. Contact AIC at
        1800 650 6060 or visit www.aic.sg/acp.
      </p>
    </div>
  );
}

function SummaryRadar({ data }) {
  const radarData = [
    {
      subject: "Quality\nvs Duration",
      value: data.treatmentQualityVsDuration || 0,
    },
    { subject: "Brain\nInjury", value: data.treatmentBrainInjury || 0 },
    { subject: "Treatment\nConcern", value: data.eolConcern || 0 },
    { subject: "Care\nLevel", value: data.eolCareLevel || 0 },
    { subject: "Unaware", value: data.scenarioUnaware || 0 },
    { subject: "Pain", value: data.scenarioPain || 0 },
    { subject: "Relationships", value: data.scenarioRelationships || 0 },
    { subject: "Independence", value: data.scenarioIndependence || 0 },
  ].filter((d) => d.value > 0);

  if (radarData.length < 3) return null;

  return (
    <div
      style={{
        background: C.card,
        borderRadius: "20px",
        padding: "20px 16px",
        marginBottom: "20px",
        boxShadow: `0 2px 16px ${C.shadow}`,
        border: `1px solid ${C.border}`,
      }}
    >
      <div style={{ fontSize: "28px", marginBottom: "8px" }}>📊</div>
      <h3
        style={{
          fontFamily: font,
          fontSize: "20px",
          fontWeight: "700",
          color: C.text,
          margin: "0 0 4px 0",
        }}
      >
        My Preferences Overview
      </h3>
      <p
        style={{
          fontFamily: font,
          fontSize: "14px",
          color: C.textMuted,
          margin: "0 0 12px 0",
          lineHeight: "1.5",
        }}
      >
        Visual snapshot of your responses (1 = leftmost option, 5 = rightmost)
      </p>
      <ResponsiveContainer width="100%" height={280}>
        <RadarChart data={radarData} cx="50%" cy="50%" outerRadius="70%">
          <PolarGrid stroke={C.border} />
          <PolarAngleAxis
            dataKey="subject"
            tick={{ fontSize: 10, fill: C.textMuted, fontFamily: font }}
          />
          <PolarRadiusAxis
            domain={[0, 5]}
            tickCount={6}
            tick={{ fontSize: 9, fill: C.textMuted }}
          />
          <Radar
            dataKey="value"
            stroke={C.primary}
            fill={C.primarySoft}
            fillOpacity={0.6}
            strokeWidth={2}
          />
        </RadarChart>
      </ResponsiveContainer>
    </div>
  );
}

function DraftACP({ data }) {
  const today = new Date().toLocaleDateString("en-SG", {
    year: "numeric",
    month: "long",
    day: "numeric",
  });
  const treatmentLabels = [
    "Strongly prefer comfort-focused care",
    "Lean towards comfort-focused care",
    "Balanced approach",
    "Lean towards full treatment",
    "Strongly prefer full treatment",
  ];
  const eolTreatmentLabels = [
    "All treatments to keep me alive",
    "Try some treatments to get better",
    "Stop if no improvement",
    "Comfort care — food, water, medication",
    "Allow natural passing if comfort care insufficient",
  ];
  const eolConcernLabels = [
    "Worry about not getting enough treatment",
    "Somewhat concerned about under-treatment",
    "Balanced concerns",
    "Somewhat concerned about over-treatment",
    "Worry about getting too much treatment",
  ];
  const agreeLabels = [
    "Strongly disagree",
    "Disagree",
    "Neutral",
    "Agree",
    "Strongly agree",
  ];
  const s = (val, labels) => (val ? labels[val - 1] : "Not specified");

  return (
    <div>
      <div
        style={{
          background: `linear-gradient(135deg, ${C.primarySoft}, ${C.accentLight})`,
          borderRadius: "20px",
          padding: "clamp(20px, 5vw, 32px) clamp(16px, 4vw, 24px)",
          marginBottom: "24px",
          textAlign: "center",
        }}
      >
        <div style={{ fontSize: "36px", marginBottom: "8px" }}>📋</div>
        <h2
          style={{
            fontFamily: font,
            fontSize: "clamp(22px, 5vw, 26px)",
            fontWeight: "800",
            color: C.text,
            margin: "0 0 6px 0",
          }}
        >
          My Draft Advance Care Plan
        </h2>
        <p
          style={{
            fontFamily: font,
            fontSize: "14px",
            color: C.textMuted,
            margin: 0,
          }}
        >
          Generated on {today}
        </p>
      </div>

      <div
        style={{
          background: C.oliveLight,
          borderRadius: "14px",
          padding: "16px 20px",
          marginBottom: "20px",
          borderLeft: `4px solid ${C.olive}`,
        }}
      >
        <p
          style={{
            fontFamily: font,
            fontSize: "14px",
            color: C.text,
            margin: 0,
            lineHeight: "1.6",
          }}
        >
          <strong>Important:</strong> This is a draft summary to guide
          conversations with your loved ones and an ACP facilitator. It is not
          legally binding. Please complete your formal ACP with a certified
          facilitator.
        </p>
      </div>

      <SummaryRadar data={data} />

      {(data.experiencesPersonalFeelings.length > 0 || data.experiencesPersonal || data.experiencesLovedOnesFeelings.length > 0 || data.experiencesLovedOnes || data.experiencesReflection) && (
        <SectionCard title="My Experiences with Medical Care" icon="🩺">
          <div style={{ fontFamily: font, fontSize: "15px", lineHeight: "1.8", color: C.text }}>
            {data.experiencesPersonalFeelings.length > 0 && (
              <div style={{ marginBottom: "12px" }}>
                <p style={{ margin: "0 0 8px 0" }}><strong>How I felt about my experiences:</strong></p>
                <div style={{ display: "flex", flexWrap: "wrap", gap: "8px" }}>
                  {data.experiencesPersonalFeelings.map((f) => (
                    <span key={f} style={{ padding: "6px 14px", borderRadius: "20px", background: C.primarySoft, color: C.primary, fontSize: "13px", fontFamily: font, fontWeight: "500" }}>{f}</span>
                  ))}
                </div>
              </div>
            )}
            {data.experiencesPersonal && (
              <p style={{ margin: "0 0 12px 0" }}>
                <strong>Personal experiences:</strong> {data.experiencesPersonal}
              </p>
            )}
            {data.experiencesLovedOnesFeelings.length > 0 && (
              <div style={{ marginBottom: "12px" }}>
                <p style={{ margin: "0 0 8px 0" }}><strong>Loved ones' experiences:</strong></p>
                <div style={{ display: "flex", flexWrap: "wrap", gap: "8px" }}>
                  {data.experiencesLovedOnesFeelings.map((f) => (
                    <span key={f} style={{ padding: "6px 14px", borderRadius: "20px", background: C.accentLight, color: C.text, fontSize: "13px", fontFamily: font, fontWeight: "500" }}>{f}</span>
                  ))}
                </div>
              </div>
            )}
            {data.experiencesLovedOnes && (
              <p style={{ margin: "0 0 12px 0" }}>
                <strong>More about loved ones:</strong> {data.experiencesLovedOnes}
              </p>
            )}
            {data.experiencesReflection && (
              <p style={{ margin: 0 }}>
                <strong>How these shape my views:</strong> {data.experiencesReflection}
              </p>
            )}
          </div>
        </SectionCard>
      )}

      <SectionCard title="Things I Enjoy in Life" icon="✈️">
        {data.enjoyActivities.length > 0 ? (
          <div style={{ display: "flex", flexWrap: "wrap", gap: "8px" }}>
            {data.enjoyActivities.map((a) => (
              <span
                key={a}
                style={{
                  padding: "8px 16px",
                  borderRadius: "20px",
                  background: C.accentLight,
                  color: C.text,
                  fontSize: "14px",
                  fontFamily: font,
                  fontWeight: "500",
                }}
              >
                {a}
              </span>
            ))}
          </div>
        ) : (
          <p style={{ color: C.textMuted, fontStyle: "italic", fontFamily: font, fontSize: "14px" }}>
            No activities selected
          </p>
        )}
        {data.enjoyActivitiesOther && (
          <p style={{ fontFamily: font, fontSize: "14px", color: C.text, marginTop: "10px" }}>
            <em>Other:</em> {data.enjoyActivitiesOther}
          </p>
        )}
        {data.enjoyWhy && (
          <p style={{ fontFamily: font, fontSize: "14px", color: C.text, marginTop: "10px" }}>
            <em>Why these matter:</em> {data.enjoyWhy}
          </p>
        )}
      </SectionCard>

      <SectionCard title="My Sources of Support" icon="🏠">
        {data.supportSources.length > 0 ? (
          <div style={{ display: "flex", flexWrap: "wrap", gap: "8px" }}>
            {data.supportSources.map((s) => (
              <span
                key={s}
                style={{
                  padding: "8px 16px",
                  borderRadius: "20px",
                  background: C.oliveLight,
                  color: C.text,
                  fontSize: "14px",
                  fontFamily: font,
                  fontWeight: "500",
                }}
              >
                {s}
              </span>
            ))}
          </div>
        ) : (
          <p style={{ color: C.textMuted, fontStyle: "italic", fontFamily: font, fontSize: "14px" }}>
            No support sources selected
          </p>
        )}
        {data.supportSourcesOther && (
          <p style={{ fontFamily: font, fontSize: "14px", color: C.text, marginTop: "10px" }}>
            <em>Other:</em> {data.supportSourcesOther}
          </p>
        )}
        {data.supportHow && (
          <p style={{ fontFamily: font, fontSize: "14px", color: C.text, marginTop: "10px" }}>
            <em>How this helps:</em> {data.supportHow}
          </p>
        )}
      </SectionCard>

      <SectionCard title="My Concerns" icon="💭">
        {data.concerns.length > 0 ? (
          <div style={{ display: "flex", flexWrap: "wrap", gap: "8px" }}>
            {data.concerns.map((c) => (
              <span
                key={c}
                style={{
                  padding: "8px 16px",
                  borderRadius: "20px",
                  background: C.primarySoft,
                  color: C.primary,
                  fontSize: "14px",
                  fontFamily: font,
                  fontWeight: "500",
                }}
              >
                {c}
              </span>
            ))}
          </div>
        ) : (
          <p
            style={{
              color: C.textMuted,
              fontStyle: "italic",
              fontFamily: font,
              fontSize: "14px",
            }}
          >
            No concerns selected
          </p>
        )}
        {data.concernsOther && (
          <p
            style={{
              fontFamily: font,
              fontSize: "14px",
              color: C.text,
              marginTop: "10px",
            }}
          >
            <em>Other:</em> {data.concernsOther}
          </p>
        )}
      </SectionCard>

      <SectionCard title="My Treatment Preferences" icon="⚕️">
        <div
          style={{
            fontFamily: font,
            fontSize: "15px",
            lineHeight: "1.8",
            color: C.text,
          }}
        >
          <p style={{ margin: "0 0 8px 0" }}>
            <strong>Quality vs Duration:</strong>{" "}
            {s(data.treatmentQualityVsDuration, treatmentLabels)}
          </p>
          <p style={{ margin: 0 }}>
            <strong>If serious brain injury:</strong>{" "}
            {s(data.treatmentBrainInjury, treatmentLabels)}
          </p>
        </div>
      </SectionCard>

      <SectionCard title="My End-of-Life Care Preferences" icon="🕊️">
        <div
          style={{
            fontFamily: font,
            fontSize: "15px",
            lineHeight: "1.8",
            color: C.text,
          }}
        >
          <p style={{ margin: "0 0 8px 0" }}>
            <strong>Treatment concerns:</strong>{" "}
            {s(data.eolConcern, eolConcernLabels)}
          </p>
          <p style={{ margin: 0 }}>
            <strong>Preferred care approach:</strong>{" "}
            {s(data.eolCareLevel, eolTreatmentLabels)}
          </p>
        </div>
      </SectionCard>

      <SectionCard
        title="Conditions for Stopping Life-Prolonging Treatment"
        icon="📝"
      >
        <div
          style={{
            fontFamily: font,
            fontSize: "15px",
            lineHeight: "1.8",
            color: C.text,
          }}
        >
          <p style={{ margin: "0 0 6px 0" }}>
            <strong>If unaware of surroundings:</strong>{" "}
            {s(data.scenarioUnaware, agreeLabels)}
          </p>
          <p style={{ margin: "0 0 6px 0" }}>
            <strong>If in severe pain:</strong>{" "}
            {s(data.scenarioPain, agreeLabels)}
          </p>
          <p style={{ margin: "0 0 6px 0" }}>
            <strong>If unable to appreciate life/relationships:</strong>{" "}
            {s(data.scenarioRelationships, agreeLabels)}
          </p>
          <p style={{ margin: 0 }}>
            <strong>If unable to think independently:</strong>{" "}
            {s(data.scenarioIndependence, agreeLabels)}
          </p>
        </div>
      </SectionCard>

      <SectionCard title="Preferred Care Settings" icon="🏥">
        <div
          style={{
            fontFamily: font,
            fontSize: "15px",
            lineHeight: "1.8",
            color: C.text,
          }}
        >
          <p style={{ margin: "0 0 8px 0" }}>
            <strong>General care:</strong>{" "}
            {data.carePreference || "Not specified"}
          </p>
          <p style={{ margin: 0 }}>
            <strong>End-of-life care:</strong>{" "}
            {data.eolPlace || "Not specified"}
          </p>
        </div>
      </SectionCard>

      <SectionCard title="What Matters Most to Me" icon="❤️">
        {data.priorities.length > 0 ? (
          <div style={{ display: "flex", flexWrap: "wrap", gap: "8px" }}>
            {data.priorities.map((p) => (
              <span
                key={p}
                style={{
                  padding: "8px 16px",
                  borderRadius: "20px",
                  background: C.accentLight,
                  color: C.text,
                  fontSize: "14px",
                  fontFamily: font,
                  fontWeight: "500",
                }}
              >
                {p}
              </span>
            ))}
          </div>
        ) : (
          <p
            style={{
              color: C.textMuted,
              fontStyle: "italic",
              fontFamily: font,
            }}
          >
            No priorities selected
          </p>
        )}
        {data.prioritiesOther && (
          <p
            style={{
              fontFamily: font,
              fontSize: "14px",
              color: C.text,
              marginTop: "10px",
            }}
          >
            <em>Other:</em> {data.prioritiesOther}
          </p>
        )}
      </SectionCard>

      {(data.dailyCarePrefs.length > 0 || data.dailyCarePain || data.dailyCareEmotional || data.dailyCarePersonal || data.dailyCareMobility || data.dailyCareCultural) && (
        <SectionCard title="My Daily Care Preferences" icon="🏠">
          <div style={{ fontFamily: font, fontSize: "15px", lineHeight: "1.8", color: C.text }}>
            {data.dailyCarePrefs.length > 0 && (
              <div style={{ marginBottom: "12px" }}>
                <p style={{ margin: "0 0 8px 0" }}><strong>Areas important to me:</strong></p>
                <div style={{ display: "flex", flexWrap: "wrap", gap: "8px" }}>
                  {data.dailyCarePrefs.map((d) => (
                    <span key={d} style={{ padding: "6px 14px", borderRadius: "20px", background: C.primarySoft, color: C.primary, fontSize: "13px", fontFamily: font, fontWeight: "500" }}>{d}</span>
                  ))}
                </div>
              </div>
            )}
            {data.dailyCarePain && (
              <p style={{ margin: "0 0 8px 0" }}>
                <strong>Pain management:</strong> {data.dailyCarePain}
              </p>
            )}
            {data.dailyCareEmotional && (
              <p style={{ margin: "0 0 8px 0" }}>
                <strong>Emotional support:</strong> {data.dailyCareEmotional}
              </p>
            )}
            {data.dailyCarePersonal && (
              <p style={{ margin: "0 0 8px 0" }}>
                <strong>Personal care:</strong> {data.dailyCarePersonal}
              </p>
            )}
            {data.dailyCareMobility && (
              <p style={{ margin: "0 0 8px 0" }}>
                <strong>Mobility & activity:</strong> {data.dailyCareMobility}
              </p>
            )}
            {data.dailyCareCultural && (
              <p style={{ margin: 0 }}>
                <strong>Cultural/religious/spiritual:</strong> {data.dailyCareCultural}
              </p>
            )}
          </div>
        </SectionCard>
      )}

      {(data.comfortItems.length > 0 || data.comfortItemsOther) && (
        <SectionCard title="Items That Bring Me Comfort" icon="🧸">
          {data.comfortItems.length > 0 && (
            <div style={{ display: "flex", flexWrap: "wrap", gap: "8px", marginBottom: data.comfortItemsOther ? "12px" : "0" }}>
              {data.comfortItems.map((c) => (
                <span key={c} style={{ padding: "6px 14px", borderRadius: "20px", background: C.accentLight, color: C.text, fontSize: "13px", fontFamily: font, fontWeight: "500" }}>{c}</span>
              ))}
            </div>
          )}
          {data.comfortItemsOther && (
            <p style={{ fontFamily: font, fontSize: "14px", color: C.text, margin: 0 }}>
              <em>Other:</em> {data.comfortItemsOther}
            </p>
          )}
        </SectionCard>
      )}

      <SectionCard title="My Nominated Healthcare Spokesperson" icon="🤝">
        <div
          style={{
            fontFamily: font,
            fontSize: "15px",
            lineHeight: "1.8",
            color: C.text,
          }}
        >
          {data.spokespersonName ? (
            <>
              <p style={{ margin: "0 0 6px 0" }}>
                <strong>Name:</strong> {data.spokespersonName}
              </p>
              <p style={{ margin: "0 0 6px 0" }}>
                <strong>Relationship:</strong>{" "}
                {data.spokespersonRelationship || "Not specified"}
              </p>
              <p style={{ margin: "0 0 6px 0" }}>
                <strong>Contact:</strong>{" "}
                {data.spokespersonContact || "Not specified"}
              </p>
              {data.spokespersonReason && (
                <p style={{ margin: 0 }}>
                  <strong>Why:</strong> {data.spokespersonReason}
                </p>
              )}
            </>
          ) : (
            <p style={{ color: C.textMuted, fontStyle: "italic" }}>
              Not yet nominated
            </p>
          )}
        </div>
      </SectionCard>

      <div
        style={{
          background: `linear-gradient(135deg, ${C.primary}, ${C.primaryLight})`,
          borderRadius: "20px",
          padding: "28px 24px",
          color: C.white,
          textAlign: "center",
        }}
      >
        <h3
          style={{
            fontFamily: font,
            fontSize: "20px",
            fontWeight: "700",
            margin: "0 0 12px 0",
          }}
        >
          Next Steps
        </h3>
        <p
          style={{
            fontFamily: font,
            fontSize: "15px",
            lineHeight: "1.6",
            margin: "0 0 16px 0",
            opacity: 0.95,
          }}
        >
          Share this draft with your loved ones and discuss your wishes. Then
          complete your formal ACP with a certified facilitator — your plan will
          be stored on the National Electronic Healthcare Record (NEHR).
        </p>
        <p
          style={{
            fontFamily: font,
            fontSize: "14px",
            margin: 0,
            opacity: 0.85,
          }}
        >
          Visit <strong>www.aic.sg/acp</strong> or call{" "}
          <strong>1800 650 6060</strong> to find an ACP provider near you.
        </p>
      </div>
    </div>
  );
}

function ACPGuide() {
  const [step, setStep] = useState(0);
  const [animating, setAnimating] = useState(false);
  const [expanded, setExpanded] = useState({});
  const scrollRef = useRef(null);
  const w = useWindowWidth();

  const toggleExpand = useCallback(
    (id) => setExpanded((prev) => ({ ...prev, [id]: !prev[id] })),
    []
  );

  const [data, setData] = useState({
    experiencesPersonalFeelings: [],
    experiencesPersonal: "",
    experiencesLovedOnesFeelings: [],
    experiencesLovedOnes: "",
    experiencesReflection: "",
    enjoyActivities: [],
    enjoyActivitiesOther: "",
    enjoyWhy: "",
    supportSources: [],
    supportSourcesOther: "",
    supportHow: "",
    concerns: [],
    concernsOther: "",
    treatmentQualityVsDuration: 0,
    treatmentBrainInjury: 0,
    eolConcern: 0,
    eolCareLevel: 0,
    scenarioUnaware: 0,
    scenarioPain: 0,
    scenarioRelationships: 0,
    scenarioIndependence: 0,
    carePreference: "",
    eolPlace: "",
    priorities: [],
    prioritiesOther: "",
    dailyCarePrefs: [],
    dailyCarePain: "",
    dailyCareEmotional: "",
    dailyCarePersonal: "",
    dailyCareMobility: "",
    dailyCareCultural: "",
    comfortItems: [],
    comfortItemsOther: "",
    spokespersonName: "",
    spokespersonRelationship: "",
    spokespersonContact: "",
    spokespersonReason: "",
  });

  const update = useCallback(
    (key, value) => setData((d) => ({ ...d, [key]: value })),
    []
  );
  const toggleChip = useCallback(
    (key, val) =>
      setData((d) => ({
        ...d,
        [key]: d[key].includes(val)
          ? d[key].filter((x) => x !== val)
          : [...d[key], val],
      })),
    []
  );
  const goTo = useCallback((n) => {
    setAnimating(true);
    setTimeout(() => {
      setStep(n);
      setAnimating(false);
      if (scrollRef.current) scrollRef.current.scrollTop = 0;
    }, 200);
  }, []);
  const next = () => step < STEPS.length - 1 && goTo(step + 1);
  const back = () => step > 0 && goTo(step - 1);

  const maxW = w >= 768 ? "600px" : "520px";

  const renderWelcome = () => (
    <div style={{ textAlign: "center", padding: "20px 0" }}>
      <div
        style={{
          width: "100px",
          height: "100px",
          borderRadius: "50%",
          background: `linear-gradient(135deg, ${C.primarySoft}, ${C.accentLight})`,
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          margin: "0 auto 20px",
          fontSize: "44px",
        }}
      >
        🌿
      </div>
      <h1
        style={{
          fontFamily: font,
          fontSize: "clamp(26px, 6vw, 30px)",
          fontWeight: "800",
          color: C.text,
          margin: "0 0 12px 0",
          lineHeight: "1.2",
        }}
      >
        Advance Care Planning
      </h1>
      <p
        style={{
          fontFamily: font,
          fontSize: "16px",
          color: C.textMuted,
          lineHeight: "1.6",
          maxWidth: "380px",
          margin: "0 auto 28px",
        }}
      >
        This guide walks you through end-of-life care considerations and helps
        you explore your preferences. At the end, you'll receive a draft care
        plan to share with your loved ones.
      </p>
      <div
        style={{
          background: C.bgAlt,
          borderRadius: "16px",
          padding: "20px",
          textAlign: "left",
          marginBottom: "20px",
        }}
      >
        <h3
          style={{
            fontFamily: font,
            fontSize: "16px",
            fontWeight: "700",
            color: C.text,
            margin: "0 0 12px 0",
          }}
        >
          What we'll cover:
        </h3>
        {[
          { icon: "🩺", label: "Your experiences with medical care" },
          { icon: "✈️", label: "Things you enjoy in life" },
          { icon: "🏠", label: "Your sources of support" },
          { icon: "💭", label: "Your concerns about serious illness" },
          { icon: "⚕️", label: "Treatment preferences & philosophy" },
          { icon: "🕊️", label: "End-of-life views & scenarios" },
          {
            icon: "🏥",
            label:
              "Where you'd like to receive care (with Singapore costs & subsidies)",
          },
          { icon: "❤️", label: "What matters most during your last days" },
          { icon: "🤝", label: "Choosing a healthcare spokesperson" },
        ].map((item) => (
          <div
            key={item.label}
            style={{
              display: "flex",
              alignItems: "center",
              gap: "12px",
              marginBottom: "10px",
            }}
          >
            <span style={{ fontSize: "20px" }}>{item.icon}</span>
            <span style={{ fontFamily: font, fontSize: "15px", color: C.text }}>
              {item.label}
            </span>
          </div>
        ))}
      </div>
      <div
        style={{
          background: C.oliveLight,
          borderRadius: "14px",
          padding: "14px 18px",
          borderLeft: `4px solid ${C.olive}`,
          textAlign: "left",
        }}
      >
        <p
          style={{
            fontFamily: font,
            fontSize: "13px",
            color: C.text,
            margin: 0,
            lineHeight: "1.5",
          }}
        >
          Take your time. You don't need to answer everything at once — complete
          what feels right for you today.
        </p>
      </div>
    </div>
  );

  const renderExperiences = () => (
    <div>
      <SectionCard
        title="My Personal Experiences"
        subtitle="Have you had experiences with being in a medical situation? How did these make you feel?"
        icon="🩺"
      >
        <p
          style={{
            fontFamily: font,
            fontSize: "13px",
            color: C.textMuted,
            margin: "0 0 14px 0",
            lineHeight: "1.5",
          }}
        >
          Select any feelings that describe your experience. You may choose more than one.
        </p>
        <ChipSelect
          options={[
            "Fearful or scared",
            "Anxious or worried",
            "Confident in the care provided",
            "Felt well-informed",
            "Confused or overwhelmed",
            "Comforted by the medical team",
            "Frustrated or helpless",
            "Grateful for the support received",
            "Felt my wishes were respected",
            "Felt my wishes were not heard",
            "Lonely or isolated",
            "Relieved by the outcome",
          ]}
          selected={data.experiencesPersonalFeelings}
          onToggle={(v) => toggleChip("experiencesPersonalFeelings", v)}
        />
        <div style={{ marginTop: "16px" }}>
          <TextInput
            value={data.experiencesPersonal}
            onChange={(v) => update("experiencesPersonal", v)}
            placeholder="Share more about your personal medical experiences here..."
            multiline
          />
        </div>
      </SectionCard>
      <SectionCard
        title="Experiences of Someone Close to You"
        subtitle="Have your loved ones, friends, or relatives had experiences with medical care that affected you?"
        icon="👨‍👩‍👧"
      >
        <p
          style={{
            fontFamily: font,
            fontSize: "13px",
            color: C.textMuted,
            margin: "0 0 14px 0",
            lineHeight: "1.5",
          }}
        >
          What did you observe or feel during their experience?
        </p>
        <ChipSelect
          options={[
            "Caring for an ill parent or relative",
            "Witnessing a loved one on life support",
            "Watching someone go through prolonged illness",
            "Seeing a loved one through cancer treatment",
            "Being with someone who passed peacefully",
            "Having to make medical decisions for someone",
            "Family disagreements about care",
            "Experiencing the financial impact of care",
            "Felt the care provided was good",
            "Wished things had been handled differently",
          ]}
          selected={data.experiencesLovedOnesFeelings}
          onToggle={(v) => toggleChip("experiencesLovedOnesFeelings", v)}
        />
        <div style={{ marginTop: "16px" }}>
          <TextInput
            value={data.experiencesLovedOnes}
            onChange={(v) => update("experiencesLovedOnes", v)}
            placeholder="Share more about your loved ones' experiences here..."
            multiline
          />
        </div>
      </SectionCard>
      <SectionCard
        title="How These Experiences Shape My Views"
        subtitle="How have these experiences influenced what you'd want or avoid for your own care?"
        icon="💡"
      >
        <TextInput
          value={data.experiencesReflection}
          onChange={(v) => update("experiencesReflection", v)}
          placeholder="What would you wish to experience or avoid in your future care?"
          multiline
        />
      </SectionCard>
    </div>
  );

  const renderEnjoyLife = () => (
    <div>
      <SectionCard
        title="Things You Enjoy in Life"
        subtitle="Select the activities that are important to you. These help tailor treatment to align with your preferences."
        icon="✈️"
      >
        <ChipSelect
          options={[
            "Being independent in daily activities",
            "Exercising regularly",
            "Caring for loved ones",
            "Spending time with loved ones",
            "Volunteering and helping others",
            "Spiritual and/or religious practices",
            "Enjoying my hobbies",
            "Travelling",
            "Working",
          ]}
          selected={data.enjoyActivities}
          onToggle={(v) => toggleChip("enjoyActivities", v)}
        />
      </SectionCard>
      <SectionCard
        title="Other activities"
        subtitle="Are there other activities important to you?"
      >
        <TextInput
          value={data.enjoyActivitiesOther}
          onChange={(v) => update("enjoyActivitiesOther", v)}
          placeholder="Any other activities you enjoy..."
          multiline
        />
      </SectionCard>
      <SectionCard
        title="Why These Matter"
        subtitle="These activities reflect what gives your life meaning. Why are they important to you?"
        icon="❤️"
      >
        <TextInput
          value={data.enjoyWhy}
          onChange={(v) => update("enjoyWhy", v)}
          placeholder="Specify the goals or needs these activities help you address..."
          multiline
        />
      </SectionCard>
    </div>
  );

  const renderSupport = () => (
    <div>
      <SectionCard
        title="Sources of Support"
        subtitle="Identify the people and activities that support you during challenging times. What helps you when you face challenges in life?"
        icon="🏠"
      >
        <ChipSelect
          options={[
            "Support from family",
            "Support from friends",
            "Engaging in leisure activities",
            "Spiritual and/or religious activities",
          ]}
          selected={data.supportSources}
          onToggle={(v) => toggleChip("supportSources", v)}
        />
      </SectionCard>
      <SectionCard
        title="Other sources of support"
        subtitle="Are there other things that help you?"
      >
        <TextInput
          value={data.supportSourcesOther}
          onChange={(v) => update("supportSourcesOther", v)}
          placeholder="Any other sources of support..."
          multiline
        />
      </SectionCard>
      <SectionCard
        title="How Does This Help You?"
        subtitle="Share how these sources of support help you during challenging times."
        icon="💬"
      >
        <TextInput
          value={data.supportHow}
          onChange={(v) => update("supportHow", v)}
          placeholder="Describe how these sources of support help you..."
          multiline
        />
      </SectionCard>
    </div>
  );

  const renderConcerns = () => (
    <div>
      <SectionCard
        title="My Concerns"
        subtitle="If you are impacted by a serious illness or permanent disability, which of these are important to you?"
        icon="💭"
      >
        <ChipSelect
          options={[
            "Manage my pain well",
            "Think independently",
            "Communicate",
            "Not be a physical burden",
            "Not be an emotional burden",
            "Not be a financial burden",
            "Not be on life support for long",
            "Take care of my loved ones",
            "Say a proper goodbye",
          ]}
          selected={data.concerns}
          onToggle={(v) => toggleChip("concerns", v)}
        />
      </SectionCard>
      <SectionCard
        title="Other concerns"
        subtitle="Is there anything else important to you?"
      >
        <TextInput
          value={data.concernsOther}
          onChange={(v) => update("concernsOther", v)}
          placeholder="Type any other concerns here..."
          multiline
        />
      </SectionCard>
    </div>
  );

  const renderTreatmentViews = () => (
    <div>
      <SectionCard
        title="Quality vs Duration of Life"
        subtitle="How do you feel about the balance between quality and duration of life?"
        icon="⚕️"
      >
        <SliderScale
          value={data.treatmentQualityVsDuration}
          onChange={(v) => update("treatmentQualityVsDuration", v)}
          leftLabel="Quality of life matters most"
          rightLabel="Living as long as possible"
          labels={[
            "Quality matters most",
            "Lean towards comfort",
            "Balanced",
            "Lean towards trying treatments",
            "Try all treatments",
          ]}
        />
      </SectionCard>
      <SectionCard
        title="If Serious Brain Injury"
        subtitle="If you suffered a very serious brain injury (e.g. stroke or traffic accident), what is your intention?"
        icon="🧠"
      >
        <SliderScale
          value={data.treatmentBrainInjury}
          onChange={(v) => update("treatmentBrainInjury", v)}
          leftLabel="Allow me to pass with dignity"
          rightLabel="Try all treatments possible"
          labels={[
            "Pass with dignity if little hope",
            "Focus on comfort",
            "Try reasonable treatments",
            "Try most treatments",
            "Try all treatments",
          ]}
        />
      </SectionCard>
      <div
        style={{
          background: C.bgAlt,
          borderRadius: "14px",
          padding: "20px",
          marginTop: "4px",
        }}
      >
        <p
          style={{
            fontFamily: font,
            fontSize: "14px",
            fontWeight: "700",
            color: C.text,
            margin: "0 0 14px 0",
          }}
        >
          Understanding your options
        </p>

        <div
          style={{
            background: C.white,
            borderRadius: "12px",
            padding: "16px",
            marginBottom: "14px",
            border: `1px solid ${C.primarySoft}`,
          }}
        >
          <p
            style={{
              fontFamily: font,
              fontSize: "14px",
              fontWeight: "700",
              color: C.primary,
              margin: "0 0 10px 0",
            }}
          >
            🩺 Comfort-focused care
          </p>
          <p
            style={{
              fontFamily: font,
              fontSize: "13px",
              color: C.text,
              margin: "0 0 12px 0",
              lineHeight: "1.6",
            }}
          >
            Comfort-focused care prioritises your quality of life — how you live, not just how long. It aims to relieve pain, manage symptoms, and support your emotional and spiritual well-being.
          </p>
          <p
            style={{
              fontFamily: font,
              fontSize: "13px",
              color: C.text,
              margin: "0 0 12px 0",
              lineHeight: "1.6",
            }}
          >
            This may include:
          </p>
          <div style={{ display: "flex", flexDirection: "column", gap: "6px", marginBottom: "12px" }}>
            {[
              "Pain relief medication (e.g. painkillers, anti-nausea drugs)",
              "Food and water if safe and desired",
              "Oxygen support for breathing comfort",
              "Emotional and psychological support",
              "Spiritual or religious support if wanted",
              "Symptom management (e.g. breathlessness, anxiety)",
            ].map((item) => (
              <div key={item} style={{ display: "flex", gap: "8px", alignItems: "flex-start" }}>
                <span style={{ color: C.primary, fontSize: "12px", marginTop: "2px" }}>●</span>
                <span style={{ fontFamily: font, fontSize: "13px", color: C.text, lineHeight: "1.5" }}>{item}</span>
              </div>
            ))}
          </div>
          <div
            style={{
              background: C.oliveLight,
              borderRadius: "10px",
              padding: "12px 14px",
              borderLeft: `3px solid ${C.olive}`,
            }}
          >
            <p
              style={{
                fontFamily: font,
                fontSize: "13px",
                color: C.text,
                margin: 0,
                lineHeight: "1.6",
                fontWeight: "500",
              }}
            >
              💡 Choosing comfort-focused care does <strong>not</strong> mean giving up. You can still receive treatments that may improve your condition — such as antibiotics for infections, blood transfusions, or therapies that help you feel better. It simply means that when a treatment is unlikely to help and may cause discomfort, your care team will focus on keeping you comfortable instead.
            </p>
          </div>
        </div>

        <div
          style={{
            background: C.white,
            borderRadius: "12px",
            padding: "16px",
            border: `1px solid ${C.border}`,
          }}
        >
          <p
            style={{
              fontFamily: font,
              fontSize: "14px",
              fontWeight: "700",
              color: C.text,
              margin: "0 0 10px 0",
            }}
          >
            🏥 All necessary life-sustaining treatment
          </p>
          <p
            style={{
              fontFamily: font,
              fontSize: "13px",
              color: C.text,
              margin: "0 0 12px 0",
              lineHeight: "1.6",
            }}
          >
            This approach continues all available treatments that support vital body functions, even if they may be uncomfortable, until outcomes you find unacceptable occur.
          </p>
          <p
            style={{
              fontFamily: font,
              fontSize: "13px",
              color: C.text,
              margin: "0 0 12px 0",
              lineHeight: "1.6",
            }}
          >
            This may include:
          </p>
          <div style={{ display: "flex", flexDirection: "column", gap: "6px" }}>
            {[
              "CPR (cardiopulmonary resuscitation)",
              "Mechanical ventilation (breathing machine)",
              "Feeding tubes for nutrition",
              "Dialysis for kidney support",
              "Medication to sustain blood pressure and organ function",
              "Intensive care unit (ICU) admission",
            ].map((item) => (
              <div key={item} style={{ display: "flex", gap: "8px", alignItems: "flex-start" }}>
                <span style={{ color: C.textMuted, fontSize: "12px", marginTop: "2px" }}>●</span>
                <span style={{ fontFamily: font, fontSize: "13px", color: C.text, lineHeight: "1.5" }}>{item}</span>
              </div>
            ))}
          </div>
        </div>

        <div
          style={{
            marginTop: "14px",
            padding: "12px 14px",
            background: "rgba(139,154,70,0.12)",
            borderRadius: "10px",
            borderLeft: `3px solid ${C.olive}`,
          }}
        >
          <p
            style={{
              fontFamily: font,
              fontSize: "12px",
              color: C.textMuted,
              margin: 0,
              lineHeight: "1.6",
            }}
          >
            <strong>Note:</strong> Your preferences guide your healthcare team and loved ones but are not legally binding. Doctors will use their professional judgement and may not follow your wishes if it goes against your best interests. You may also change your preferences at any time.
          </p>
        </div>
      </div>
    </div>
  );

  const renderEndOfLifeViews = () => (
    <div>
      <SectionCard
        title="My Treatment Concerns"
        subtitle="When thinking about end-of-life treatment, what worries you more?"
        icon="🕊️"
      >
        <SliderScale
          value={data.eolConcern}
          onChange={(v) => update("eolConcern", v)}
          leftLabel="Not getting enough treatment"
          rightLabel="Getting too much treatment"
          labels={[
            "Worry about under-treatment",
            "Somewhat concerned",
            "Balanced",
            "Somewhat concerned about over-treatment",
            "Worry about over-treatment",
          ]}
        />
      </SectionCard>
      <SectionCard
        title="Preferred Level of Care"
        subtitle="If you have a permanent, irreversible condition and approximately 12 months to live:"
        icon="💊"
      >
        <SliderScale
          value={data.eolCareLevel}
          onChange={(v) => update("eolCareLevel", v)}
          leftLabel="All treatments to keep me alive"
          rightLabel="Comfort care, natural passing"
          labels={[
            "All treatments possible",
            "Try some treatments",
            "Stop if no improvements",
            "Comfort: food, water, medication",
            "Comfort care, allow natural passing",
          ]}
        />
      </SectionCard>
    </div>
  );

  const renderScenarios = () => (
    <div>
      <div
        style={{
          background: C.bgAlt,
          borderRadius: "14px",
          padding: "16px 20px",
          marginBottom: "20px",
        }}
      >
        <p
          style={{
            fontFamily: font,
            fontSize: "14px",
            color: C.text,
            margin: 0,
            lineHeight: "1.5",
          }}
        >
          For each scenario, indicate whether you would prefer{" "}
          <strong>not</strong> to continue with life-prolonging treatment.
        </p>
      </div>
      <SectionCard title="If I become unaware of my surroundings" icon="🔇">
        <SliderScale
          value={data.scenarioUnaware}
          onChange={(v) => update("scenarioUnaware", v)}
          leftLabel="Strongly disagree"
          rightLabel="Strongly agree"
          labels={[
            "Strongly disagree",
            "Disagree",
            "Neutral",
            "Agree",
            "Strongly agree",
          ]}
        />
      </SectionCard>
      <SectionCard title="If I am in severe pain or discomfort" icon="😣">
        <SliderScale
          value={data.scenarioPain}
          onChange={(v) => update("scenarioPain", v)}
          leftLabel="Strongly disagree"
          rightLabel="Strongly agree"
          labels={[
            "Strongly disagree",
            "Disagree",
            "Neutral",
            "Agree",
            "Strongly agree",
          ]}
        />
      </SectionCard>
      <SectionCard
        title="If I can't appreciate life and maintain relationships"
        icon="💔"
      >
        <SliderScale
          value={data.scenarioRelationships}
          onChange={(v) => update("scenarioRelationships", v)}
          leftLabel="Strongly disagree"
          rightLabel="Strongly agree"
          labels={[
            "Strongly disagree",
            "Disagree",
            "Neutral",
            "Agree",
            "Strongly agree",
          ]}
        />
      </SectionCard>
      <SectionCard
        title="If I can't think well enough for an independent life"
        icon="🧠"
      >
        <SliderScale
          value={data.scenarioIndependence}
          onChange={(v) => update("scenarioIndependence", v)}
          leftLabel="Strongly disagree"
          rightLabel="Strongly agree"
          labels={[
            "Strongly disagree",
            "Disagree",
            "Neutral",
            "Agree",
            "Strongly agree",
          ]}
        />
      </SectionCard>
    </div>
  );

  const renderCarePlace = () => (
    <div>
      <SectionCard
        title="Care Options in the Community"
        subtitle="Where would you prefer to receive care? Tap 'Learn more' on each option for Singapore-specific costs and subsidies."
        icon="🏥"
      >
        <CareOptionCard
          title="Hospital"
          icon="🏥"
          description="Full range of medical facilities for severely ill patients or complex care needs."
          isSelected={data.carePreference === "Hospital"}
          onClick={() => update("carePreference", "Hospital")}
          details={<HospitalDetails />}
          isExpanded={!!expanded["care-hospital"]}
          onToggleExpand={() => toggleExpand("care-hospital")}
        />
        <CareOptionCard
          title="Community Hospital"
          icon="🏨"
          description="Short-term care (2–6 weeks) after hospital discharge to support recovery."
          isSelected={data.carePreference === "Community Hospital"}
          onClick={() => update("carePreference", "Community Hospital")}
          details={<CommunityHospitalDetails />}
          isExpanded={!!expanded["care-commhosp"]}
          onToggleExpand={() => toggleExpand("care-commhosp")}
        />
        <CareOptionCard
          title="Nursing Home"
          icon="🏡"
          description="Long-term residential care with help for daily activities and nursing needs."
          isSelected={data.carePreference === "Nursing Home"}
          onClick={() => update("carePreference", "Nursing Home")}
          details={<NursingHomeDetails />}
          isExpanded={!!expanded["care-nursing"]}
          onToggleExpand={() => toggleExpand("care-nursing")}
        />
        <CareOptionCard
          title="Home Care"
          icon="🏠"
          description="Professional care at home — medical, nursing, personal care, therapy, or meals."
          isSelected={data.carePreference === "Home Care"}
          onClick={() => update("carePreference", "Home Care")}
          details={<HomeCareDetails />}
          isExpanded={!!expanded["care-home"]}
          onToggleExpand={() => toggleExpand("care-home")}
        />
        <CareOptionCard
          title="Centre-based Care"
          icon="🤸"
          description="Day programmes for physical, social, and recreational needs including rehab and dementia day care."
          isSelected={data.carePreference === "Centre-based Care"}
          onClick={() => update("carePreference", "Centre-based Care")}
          details={<CentreBasedDetails />}
          isExpanded={!!expanded["care-centre"]}
          onToggleExpand={() => toggleExpand("care-centre")}
        />
      </SectionCard>
    </div>
  );

  const renderEOLPlace = () => (
    <div>
      <SectionCard
        title="End-of-Life Care Setting"
        subtitle="Where would you prefer to receive care at end of life? Tap 'Learn more' for costs, subsidies, and eligibility in Singapore."
        icon="🕊️"
      >
        <CareOptionCard
          title="Hospital"
          icon="🏥"
          description="Access to full medical facilities. Appropriate for complex care needs or close supervision."
          isSelected={data.eolPlace === "Hospital"}
          onClick={() => update("eolPlace", "Hospital")}
          details={<EOLHospitalDetails />}
          isExpanded={!!expanded["eol-hospital"]}
          onToggleExpand={() => toggleExpand("eol-hospital")}
        />
        <CareOptionCard
          title="Nursing Home"
          icon="🏡"
          description="Round-the-clock help with daily activities. Focus on quality and frequency of care."
          isSelected={data.eolPlace === "Nursing Home"}
          onClick={() => update("eolPlace", "Nursing Home")}
          details={<EOLNursingHomeDetails />}
          isExpanded={!!expanded["eol-nursing"]}
          onToggleExpand={() => toggleExpand("eol-nursing")}
        />
        <CareOptionCard
          title="Hospice (Inpatient)"
          icon="🌸"
          description="Specialised symptom relief for incurable disease. Focus on comfort for remaining time."
          isSelected={data.eolPlace === "Hospice (Inpatient)"}
          onClick={() => update("eolPlace", "Hospice (Inpatient)")}
          details={<HospiceDetails />}
          isExpanded={!!expanded["eol-hospice"]}
          onToggleExpand={() => toggleExpand("eol-hospice")}
        />
        <CareOptionCard
          title="Home (with hospice care)"
          icon="🏠"
          description="Familiar environment with hospice support — physical, emotional, and mental care at home."
          isSelected={data.eolPlace === "Home (with hospice care)"}
          onClick={() => update("eolPlace", "Home (with hospice care)")}
          details={<HomeHospiceDetails />}
          isExpanded={!!expanded["eol-home"]}
          onToggleExpand={() => toggleExpand("eol-home")}
        />
      </SectionCard>
    </div>
  );

  const renderPriorities = () => (
    <div>
      <SectionCard
        title="What Matters Most"
        subtitle="These are important to me during my last days:"
        icon="❤️"
      >
        <ChipSelect
          options={[
            "Be pain-free and comfortable",
            "Receive all available treatment",
            "Not be on life support for long",
            "Reduce stress on my family",
            "Be surrounded by loved ones",
            "Loved ones know my wishes",
            "Be cared for in place of my choice",
            "Not be connected to machines",
            "Say a proper goodbye",
          ]}
          selected={data.priorities}
          onToggle={(v) => toggleChip("priorities", v)}
        />
      </SectionCard>
      <SectionCard
        title="Anything else?"
        subtitle="Other things that matter to you during your last days:"
      >
        <TextInput
          value={data.prioritiesOther}
          onChange={(v) => update("prioritiesOther", v)}
          placeholder="E.g. specific people to be there, unfinished matters..."
          multiline
        />
      </SectionCard>

      <SectionCard
        title="Daily Care Preferences"
        subtitle="Choose the areas of care that are important to you. These help others care for you in a way that feels right."
        icon="🏠"
      >
        <ChipSelect
          options={[
            "💊 Pain management",
            "🤗 Emotional support",
            "🧴 Personal care (bathing, grooming)",
            "🚶 Staying mobile or active",
            "🙏 Cultural, religious or spiritual practices",
            "🧸 Comfort items that are dear to me",
          ]}
          selected={data.dailyCarePrefs}
          onToggle={(v) => toggleChip("dailyCarePrefs", v)}
        />
      </SectionCard>

      {data.dailyCarePrefs.includes("💊 Pain management") && (
        <SectionCard
          title="Pain Management"
          subtitle="How would you like your pain to be managed? (e.g. medications, procedures)"
          icon="💊"
        >
          <TextInput
            value={data.dailyCarePain}
            onChange={(v) => update("dailyCarePain", v)}
            placeholder="E.g. I want strong pain relief even if it makes me drowsy..."
            multiline
          />
        </SectionCard>
      )}

      {data.dailyCarePrefs.includes("🤗 Emotional support") && (
        <SectionCard
          title="Emotional Support"
          subtitle="How would you like to receive emotional support? (e.g. quiet time, limited visitors, music)"
          icon="🤗"
        >
          <TextInput
            value={data.dailyCareEmotional}
            onChange={(v) => update("dailyCareEmotional", v)}
            placeholder="E.g. I prefer quiet time with close family, soft music playing..."
            multiline
          />
        </SectionCard>
      )}

      {data.dailyCarePrefs.includes("🧴 Personal care (bathing, grooming)") && (
        <SectionCard
          title="Personal Care"
          subtitle="How would you like your personal care to be managed? (e.g. bathing, oral care, grooming)"
          icon="🧴"
        >
          <TextInput
            value={data.dailyCarePersonal}
            onChange={(v) => update("dailyCarePersonal", v)}
            placeholder="E.g. I prefer same-gender caregiver, daily oral care is important..."
            multiline
          />
        </SectionCard>
      )}

      {data.dailyCarePrefs.includes("🚶 Staying mobile or active") && (
        <SectionCard
          title="Mobility & Activity"
          subtitle="How would you like to stay mobile or active? (e.g. sitting up, walking, gentle movement)"
          icon="🚶"
        >
          <TextInput
            value={data.dailyCareMobility}
            onChange={(v) => update("dailyCareMobility", v)}
            placeholder="E.g. I'd like to sit up in a chair daily, gentle stretching..."
            multiline
          />
        </SectionCard>
      )}

      {data.dailyCarePrefs.includes("🙏 Cultural, religious or spiritual practices") && (
        <SectionCard
          title="Cultural, Religious & Spiritual Practices"
          subtitle="Are there practices that are important to you? (e.g. prayer, readings, quiet space)"
          icon="🙏"
        >
          <TextInput
            value={data.dailyCareCultural}
            onChange={(v) => update("dailyCareCultural", v)}
            placeholder="E.g. daily prayers, scripture readings, a quiet space for meditation..."
            multiline
          />
        </SectionCard>
      )}

      {data.dailyCarePrefs.includes("🧸 Comfort items that are dear to me") && (
        <SectionCard
          title="Items That Bring Me Comfort"
          subtitle="Are there items dear to you that bring comfort? Select all that apply."
          icon="🧸"
        >
          <ChipSelect
            options={[
              "🛏️ Favourite blanket or quilt",
              "😴 My own pillow",
              "🧦 Warm socks or clothing",
              "🎵 Music or playlist",
              "📸 Family photos",
              "🙏 Religious or spiritual items",
              "📖 A specific book or reading material",
              "🧸 Soft toy or keepsake",
              "🌿 Essential oils or familiar scent",
              "💍 Personal jewellery",
            ]}
            selected={data.comfortItems}
            onToggle={(v) => toggleChip("comfortItems", v)}
          />
          <div style={{ marginTop: "14px" }}>
            <TextInput
              value={data.comfortItemsOther}
              onChange={(v) => update("comfortItemsOther", v)}
              placeholder="Any other items that bring you comfort..."
              multiline
            />
          </div>
        </SectionCard>
      )}
    </div>
  );

  const renderSpokesperson = () => (
    <div>
      <SectionCard
        title="My Nominated Healthcare Spokesperson"
        subtitle="Choose someone you trust to convey your care preferences if you can no longer do so."
        icon="🤝"
      >
        <div style={{ display: "flex", flexDirection: "column", gap: "14px" }}>
          <div>
            <label
              style={{
                fontFamily: font,
                fontSize: "14px",
                fontWeight: "600",
                color: C.text,
                display: "block",
                marginBottom: "6px",
              }}
            >
              Name
            </label>
            <TextInput
              value={data.spokespersonName}
              onChange={(v) => update("spokespersonName", v)}
              placeholder="Full name"
            />
          </div>
          <div>
            <label
              style={{
                fontFamily: font,
                fontSize: "14px",
                fontWeight: "600",
                color: C.text,
                display: "block",
                marginBottom: "6px",
              }}
            >
              Relationship
            </label>
            <TextInput
              value={data.spokespersonRelationship}
              onChange={(v) => update("spokespersonRelationship", v)}
              placeholder="E.g. Spouse, Son, Daughter, Friend"
            />
          </div>
          <div>
            <label
              style={{
                fontFamily: font,
                fontSize: "14px",
                fontWeight: "600",
                color: C.text,
                display: "block",
                marginBottom: "6px",
              }}
            >
              Contact Number
            </label>
            <TextInput
              value={data.spokespersonContact}
              onChange={(v) => update("spokespersonContact", v)}
              placeholder="Phone number"
            />
          </div>
          <div>
            <label
              style={{
                fontFamily: font,
                fontSize: "14px",
                fontWeight: "600",
                color: C.text,
                display: "block",
                marginBottom: "6px",
              }}
            >
              Why I chose this person
            </label>
            <TextInput
              value={data.spokespersonReason}
              onChange={(v) => update("spokespersonReason", v)}
              placeholder="They listen well, understand my values..."
              multiline
            />
          </div>
        </div>
      </SectionCard>
      <div
        style={{
          background: C.oliveLight,
          borderRadius: "14px",
          padding: "16px 20px",
          borderLeft: `4px solid ${C.olive}`,
        }}
      >
        <p
          style={{
            fontFamily: font,
            fontSize: "13px",
            color: C.text,
            margin: 0,
            lineHeight: "1.6",
          }}
        >
          <strong>Tip:</strong> You may appoint up to two persons. If you're also
          making a Lasting Power of Attorney (LPA), consider making your
          spokesperson and LPA donee the same person.
        </p>
      </div>
    </div>
  );

  const stepRenderers = [
    renderWelcome,
    renderExperiences,
    renderEnjoyLife,
    renderSupport,
    renderConcerns,
    renderTreatmentViews,
    renderEndOfLifeViews,
    renderScenarios,
    renderCarePlace,
    renderEOLPlace,
    renderPriorities,
    renderSpokesperson,
    () => <DraftACP data={data} />,
  ];

  return (
    <div
      style={{
        minHeight: "100vh",
        background: C.bg,
        display: "flex",
        justifyContent: "center",
        padding: "0",
      }}
    >
      <link
        href="https://fonts.googleapis.com/css2?family=Source+Serif+4:ital,opsz,wght@0,8..60,300;0,8..60,400;0,8..60,500;0,8..60,600;0,8..60,700;0,8..60,800;1,8..60,400&display=swap"
        rel="stylesheet"
      />
      <div
        style={{
          width: "100%",
          maxWidth: maxW,
          display: "flex",
          flexDirection: "column",
          minHeight: "100vh",
        }}
      >
        <div
          style={{
            padding: "16px clamp(14px, 3vw, 20px) 0",
            background: C.bg,
            position: "sticky",
            top: 0,
            zIndex: 10,
          }}
        >
          <div
            style={{
              display: "flex",
              alignItems: "center",
              gap: "10px",
              marginBottom: "14px",
            }}
          >
            <div
              style={{
                width: "36px",
                height: "36px",
                borderRadius: "10px",
                background: `linear-gradient(135deg, ${C.primary}, ${C.primaryLight})`,
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                color: C.white,
                fontSize: "18px",
              }}
            >
              🌿
            </div>
            <span
              style={{
                fontFamily: font,
                fontSize: "17px",
                fontWeight: "700",
                color: C.text,
              }}
            >
              ACP Guide
            </span>
            <span
              style={{
                fontFamily: font,
                fontSize: "12px",
                color: C.textMuted,
                marginLeft: "auto",
                background: C.bgAlt,
                padding: "4px 10px",
                borderRadius: "8px",
              }}
            >
              Singapore
            </span>
          </div>
          <ProgressBar current={step} total={STEPS.length} />
        </div>

        <div
          ref={scrollRef}
          style={{
            flex: 1,
            padding: "0 clamp(14px, 3vw, 20px) 120px",
            overflowY: "auto",
            opacity: animating ? 0 : 1,
            transform: animating ? "translateY(12px)" : "translateY(0)",
            transition: "opacity 0.2s ease, transform 0.2s ease",
          }}
        >
          {stepRenderers[step]()}
        </div>

        <div
          style={{
            position: "fixed",
            bottom: 0,
            left: "50%",
            transform: "translateX(-50%)",
            width: "100%",
            maxWidth: maxW,
            padding: "16px clamp(14px, 3vw, 20px)",
            background: `linear-gradient(transparent, ${C.bg} 20%)`,
            display: "flex",
            gap: "12px",
            boxSizing: "border-box",
            paddingTop: "32px",
          }}
        >
          {step > 0 && (
            <button
              onClick={back}
              style={{
                flex: step === STEPS.length - 1 ? 1 : "0 0 auto",
                padding: "16px 24px",
                borderRadius: "14px",
                border: `2px solid ${C.border}`,
                background: C.white,
                color: C.text,
                fontFamily: font,
                fontSize: "16px",
                fontWeight: "600",
                cursor: "pointer",
              }}
            >
              ← Back
            </button>
          )}
          {step < STEPS.length - 1 && (
            <button
              onClick={next}
              style={{
                flex: 1,
                padding: "16px 24px",
                borderRadius: "14px",
                border: "none",
                background: `linear-gradient(135deg, ${C.primary}, ${C.primaryLight})`,
                color: C.white,
                fontFamily: font,
                fontSize: "16px",
                fontWeight: "700",
                cursor: "pointer",
                boxShadow: "0 4px 16px rgba(232,93,38,0.3)",
              }}
            >
              {step === 0 ? "Begin Planning →" : "Continue →"}
            </button>
          )}
          {step === STEPS.length - 1 && (
            <button
              onClick={() => goTo(0)}
              style={{
                flex: 1,
                padding: "16px 24px",
                borderRadius: "14px",
                border: "none",
                background: `linear-gradient(135deg, ${C.olive}, #A4B856)`,
                color: C.white,
                fontFamily: font,
                fontSize: "16px",
                fontWeight: "700",
                cursor: "pointer",
              }}
            >
              Start Over
            </button>
          )}
        </div>
      </div>
    </div>
  );
}

export default ACPGuide;
