"use client";
import { useEffect, useRef } from "react";
import {
    AreaChart,
    Area,
    BarChart,
    Bar,
    XAxis,
    YAxis,
    Tooltip,
    ResponsiveContainer,
    CartesianGrid,
    Cell,
    PieChart,
    Pie,
    Legend,
} from "recharts";
import CustomCursor from "@/components/CustomCursor";
import NavBar from "@/components/NavBar";
import Footer from "@/components/Footer";

// ── Types ──────────────────────────────────────────────────────────────────
interface KPIs {
    total: number;
    hdCount: number;
    hdRate: number;
    avgBMI: number;
    activeRate: number;
}

interface InsightsClientProps {
    kpis: KPIs;
    ageData: any[];
    genderData: any[];
    smokingData: any[];
    activityData: any[];
    genHealthData: any[];
    diabetesData: any[];
}

// ── Custom Tooltip ─────────────────────────────────────────────────────────
const Tip = ({ active, payload, label }: any) => {
    if (!active || !payload?.length) return null;
    return (
        <div
            className="custom-tooltip"
            style={{ padding: "10px 14px", minWidth: "110px" }}
        >
            <p
                style={{
                    fontFamily: "Bebas Neue, sans-serif",
                    fontSize: "12px",
                    color: "#F1F5F9",
                    marginBottom: "4px",
                    letterSpacing: "0.1em",
                }}
            >
                {label}
            </p>
            {payload.map((e: any, i: number) => (
                <p
                    key={i}
                    style={{
                        fontFamily: "DM Mono, monospace",
                        fontSize: "10px",
                        color: e.color || "#F1F5F9",
                    }}
                >
                    {e.name}:{" "}
                    {typeof e.value === "number" ? e.value.toFixed(1) : e.value}
                    {e.name?.includes("%") || e.name?.includes("Rate")
                        ? "%"
                        : ""}
                </p>
            ))}
        </div>
    );
};

// ── Section Heading ────────────────────────────────────────────────────────
const InsightHeading = ({
    number,
    title,
    color,
    icon,
}: {
    number: string;
    title: string;
    color: string;
    icon: string;
}) => (
    <div className="flex items-start gap-4 mb-8">
        <div
            style={{
                fontFamily: "Bebas Neue, sans-serif",
                fontSize: "72px",
                lineHeight: 0.85,
                color: `${color}18`,
                letterSpacing: "0.05em",
                flexShrink: 0,
            }}
        >
            {number}
        </div>
        <div>
            <div style={{ fontSize: "32px", marginBottom: "4px" }}>{icon}</div>
            <h2
                style={{
                    fontFamily: "Cormorant Garamond, serif",
                    fontSize: "clamp(1.8rem, 4vw, 3rem)",
                    fontWeight: 700,
                    color: "#F1F5F9",
                    lineHeight: 1.1,
                }}
            >
                {title}
            </h2>
        </div>
    </div>
);

// ── Stat Callout ───────────────────────────────────────────────────────────
const StatCallout = ({
    value,
    label,
    color,
}: {
    value: string;
    label: string;
    color: string;
}) => (
    <div
        className="glass-card rounded-xl p-5 text-center"
        style={{ borderTop: `2px solid ${color}` }}
    >
        <div
            style={{
                fontFamily: "Cormorant Garamond, serif",
                fontSize: "clamp(1.8rem, 4vw, 2.8rem)",
                fontWeight: 700,
                color,
                lineHeight: 1,
            }}
        >
            {value}
        </div>
        <div
            style={{
                fontFamily: "DM Mono, monospace",
                fontSize: "10px",
                color: "#64748B",
                marginTop: "6px",
                lineHeight: 1.5,
            }}
        >
            {label}
        </div>
    </div>
);

// ── Recommendation Card ────────────────────────────────────────────────────
const RecCard = ({
    icon,
    text,
    color,
}: {
    icon: string;
    text: string;
    color: string;
}) => (
    <div
        className="glass-card rounded-xl p-4 flex items-start gap-3"
        style={{ borderLeft: `3px solid ${color}` }}
    >
        <span style={{ fontSize: "18px", flexShrink: 0, marginTop: "2px" }}>
            {icon}
        </span>
        <p
            style={{
                fontFamily: "DM Mono, monospace",
                fontSize: "11px",
                color: "#94A3B8",
                lineHeight: 1.7,
            }}
        >
            {text}
        </p>
    </div>
);

// ──────────────────────────────────────────────────────────────────────────
export default function InsightsClient({
    kpis,
    ageData,
    genderData,
    smokingData,
    activityData,
    genHealthData,
    diabetesData,
}: InsightsClientProps) {
    // Scroll reveal
    useEffect(() => {
        const observer = new IntersectionObserver(
            (entries) => {
                entries.forEach((entry) => {
                    if (entry.isIntersecting) {
                        const el = entry.target as HTMLElement;
                        el.style.opacity = "1";
                        el.style.transform = "translateY(0)";
                    }
                });
            },
            { threshold: 0.07, rootMargin: "0px 0px -40px 0px" },
        );
        document
            .querySelectorAll(".ins-reveal")
            .forEach((el) => observer.observe(el));
        return () => observer.disconnect();
    }, []);

    // GH colors
    const GH_COLORS = ["#E63946", "#F4A261", "#F4A261", "#2EC4B6", "#2EC4B6"];
    const DIAB_COLORS = ["#7B61FF", "#2EC4B6", "#F4A261", "#E63946"];

    return (
        <>
            <CustomCursor />
            <NavBar />

            <main style={{ background: "#04080F", paddingTop: "100px" }}>
                {/* ═══════════════════ HERO ═══════════════════ */}
                <section
                    className="relative py-24 px-6 overflow-hidden medical-grid"
                    style={{
                        background:
                            "radial-gradient(ellipse 80% 50% at 50% 0%, rgba(230,57,70,0.07) 0%, #04080F 70%)",
                    }}
                >
                    <div className="max-w-5xl mx-auto text-center">
                        <div className="section-label mb-4">
                            Data-Driven Findings
                        </div>
                        <h1
                            style={{
                                fontFamily: "Cormorant Garamond, serif",
                                fontSize: "clamp(2.8rem, 7vw, 6rem)",
                                fontWeight: 700,
                                color: "#F1F5F9",
                                lineHeight: 1.1,
                                marginBottom: "24px",
                            }}
                        >
                            5 Key Insights
                            <br />
                            <span className="gradient-text">
                                From 4,500 Lives
                            </span>
                        </h1>
                        <p
                            style={{
                                fontFamily: "DM Mono, monospace",
                                fontSize: "clamp(0.8rem, 1.5vw, 1rem)",
                                color: "#64748B",
                                lineHeight: 1.9,
                                maxWidth: "600px",
                                margin: "0 auto 40px",
                            }}
                        >
                            Each insight below is backed by the real dataset —
                            not assumptions. Charts are driven directly from the
                            CSV file used in the Tableau analysis.
                        </p>

                        {/* KPI bar */}
                        <div className="flex flex-wrap justify-center gap-4">
                            {[
                                {
                                    v: kpis.total.toLocaleString(),
                                    l: "Records",
                                    c: "#E63946",
                                },
                                {
                                    v: kpis.hdRate + "%",
                                    l: "HD Prevalence",
                                    c: "#E63946",
                                },
                                {
                                    v: kpis.avgBMI.toString(),
                                    l: "Avg BMI",
                                    c: "#F4A261",
                                },
                                {
                                    v: kpis.activeRate + "%",
                                    l: "Physically Active",
                                    c: "#2EC4B6",
                                },
                            ].map((s) => (
                                <div
                                    key={s.l}
                                    className="hero-badge rounded-lg px-6 py-3 text-center"
                                    style={{ minWidth: "120px" }}
                                >
                                    <div
                                        style={{
                                            fontFamily:
                                                "Cormorant Garamond, serif",
                                            fontSize: "26px",
                                            fontWeight: 700,
                                            color: s.c,
                                            lineHeight: 1,
                                        }}
                                    >
                                        {s.v}
                                    </div>
                                    <div
                                        style={{
                                            fontFamily: "DM Mono, monospace",
                                            fontSize: "10px",
                                            color: "#64748B",
                                            marginTop: "4px",
                                        }}
                                    >
                                        {s.l}
                                    </div>
                                </div>
                            ))}
                        </div>
                    </div>
                </section>

                {/* ═══════════════════ INSIGHT 1 — AGE ═══════════════════ */}
                <section
                    className="py-24 px-6"
                    style={{
                        background:
                            "linear-gradient(180deg, #04080F 0%, #070E1C 100%)",
                    }}
                >
                    <div className="max-w-7xl mx-auto">
                        <div
                            className="ins-reveal"
                            style={{
                                opacity: 0,
                                transform: "translateY(40px)",
                                transition:
                                    "opacity 0.8s ease, transform 0.8s cubic-bezier(0.25,0.46,0.45,0.94)",
                            }}
                        >
                            <InsightHeading
                                number="01"
                                title="Age is the Strongest Predictor"
                                color="#F4A261"
                                icon="⏳"
                            />
                        </div>

                        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-start">
                            {/* Chart */}
                            <div
                                className="ins-reveal glass-card-amber rounded-xl p-7"
                                style={{
                                    opacity: 0,
                                    transform: "translateY(40px)",
                                    transition:
                                        "opacity 0.8s ease 0.1s, transform 0.8s cubic-bezier(0.25,0.46,0.45,0.94) 0.1s",
                                }}
                                data-cursor="chart"
                            >
                                <div
                                    className="section-label mb-4"
                                    style={{ color: "#F4A261" }}
                                >
                                    Heart Disease Rate by Age Bracket
                                </div>
                                <ResponsiveContainer width="100%" height={320}>
                                    <AreaChart
                                        data={ageData}
                                        margin={{ left: 0, right: 16 }}
                                    >
                                        <defs>
                                            <linearGradient
                                                id="ins-age-grad"
                                                x1="0"
                                                y1="0"
                                                x2="0"
                                                y2="1"
                                            >
                                                <stop
                                                    offset="5%"
                                                    stopColor="#F4A261"
                                                    stopOpacity={0.4}
                                                />
                                                <stop
                                                    offset="95%"
                                                    stopColor="#F4A261"
                                                    stopOpacity={0}
                                                />
                                            </linearGradient>
                                        </defs>
                                        <CartesianGrid
                                            strokeDasharray="3 3"
                                            stroke="rgba(255,255,255,0.04)"
                                        />
                                        <XAxis
                                            dataKey="age"
                                            tick={{
                                                fill: "#64748B",
                                                fontFamily: "DM Mono",
                                                fontSize: 9,
                                            }}
                                        />
                                        <YAxis
                                            tickFormatter={(v) => v + "%"}
                                            tick={{
                                                fill: "#64748B",
                                                fontFamily: "DM Mono",
                                                fontSize: 10,
                                            }}
                                        />
                                        <Tooltip
                                            content={<Tip />}
                                            formatter={(v: any) => [
                                                v + "%",
                                                "HD Rate",
                                            ]}
                                        />
                                        <Area
                                            type="monotone"
                                            dataKey="rate"
                                            name="HD Rate"
                                            stroke="#F4A261"
                                            strokeWidth={2}
                                            fill="url(#ins-age-grad)"
                                            dot={{
                                                fill: "#F4A261",
                                                r: 4,
                                                strokeWidth: 0,
                                            }}
                                        />
                                    </AreaChart>
                                </ResponsiveContainer>
                            </div>

                            {/* Analysis */}
                            <div
                                className="ins-reveal space-y-6"
                                style={{
                                    opacity: 0,
                                    transform: "translateY(40px)",
                                    transition:
                                        "opacity 0.8s ease 0.2s, transform 0.8s cubic-bezier(0.25,0.46,0.45,0.94) 0.2s",
                                }}
                            >
                                <div
                                    className="badge badge-amber"
                                    style={{ fontSize: "9px" }}
                                >
                                    Dashboard 2 — Age & BMI
                                </div>
                                <p
                                    style={{
                                        fontFamily: "DM Mono, monospace",
                                        fontSize: "13px",
                                        color: "#94A3B8",
                                        lineHeight: 1.9,
                                    }}
                                >
                                    Of all 18 variables in the dataset, age
                                    category shows the most consistent and
                                    dramatic gradient. Heart disease prevalence
                                    climbs nearly monotonically from the 18–24
                                    bracket all the way to the 80+ group.
                                </p>
                                <p
                                    style={{
                                        fontFamily: "DM Mono, monospace",
                                        fontSize: "13px",
                                        color: "#94A3B8",
                                        lineHeight: 1.9,
                                    }}
                                >
                                    The steepest inflection points occur{" "}
                                    <strong style={{ color: "#F4A261" }}>
                                        after age 55
                                    </strong>{" "}
                                    — suggesting that years 55–69 represent the
                                    highest-risk transition window for
                                    cardiovascular events.
                                </p>

                                <div className="grid grid-cols-2 gap-3">
                                    <StatCallout
                                        value={`${ageData[ageData.length - 1]?.rate ?? "—"}%`}
                                        label="HD rate in 80+ group"
                                        color="#E63946"
                                    />
                                    <StatCallout
                                        value={`${ageData[0]?.rate ?? "—"}%`}
                                        label="HD rate in 18-24 group"
                                        color="#2EC4B6"
                                    />
                                </div>

                                <div className="space-y-3">
                                    <RecCard
                                        icon="🩺"
                                        text="Routine cardiac screening should begin no later than 45 — earlier for those with diabetes or family history."
                                        color="#F4A261"
                                    />
                                    <RecCard
                                        icon="📊"
                                        text="Risk stratification programs should be weighted heavily toward the 55–70 age group where prevalence accelerates most sharply."
                                        color="#F4A261"
                                    />
                                </div>
                            </div>
                        </div>
                    </div>
                </section>

                {/* ═══════════════════ INSIGHT 2 — SMOKING & ALCOHOL ═══════════════════ */}
                <section
                    className="py-24 px-6"
                    style={{
                        background:
                            "linear-gradient(180deg, #070E1C 0%, #04080F 100%)",
                    }}
                >
                    <div className="max-w-7xl mx-auto">
                        <div
                            className="ins-reveal"
                            style={{
                                opacity: 0,
                                transform: "translateY(40px)",
                                transition:
                                    "opacity 0.8s ease, transform 0.8s cubic-bezier(0.25,0.46,0.45,0.94)",
                            }}
                        >
                            <InsightHeading
                                number="02"
                                title="Smoking + Alcohol = Compounded Risk"
                                color="#E63946"
                                icon="🚬"
                            />
                        </div>

                        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-start">
                            {/* Analysis left */}
                            <div
                                className="ins-reveal space-y-6"
                                style={{
                                    opacity: 0,
                                    transform: "translateY(40px)",
                                    transition:
                                        "opacity 0.8s ease 0.1s, transform 0.8s cubic-bezier(0.25,0.46,0.45,0.94) 0.1s",
                                }}
                            >
                                <div
                                    className="badge badge-red"
                                    style={{ fontSize: "9px" }}
                                >
                                    Dashboard 3 — Lifestyle
                                </div>
                                <p
                                    style={{
                                        fontFamily: "DM Mono, monospace",
                                        fontSize: "13px",
                                        color: "#94A3B8",
                                        lineHeight: 1.9,
                                    }}
                                >
                                    The data reveals that smoking and alcohol
                                    are not merely additive risk factors — they
                                    compound each other. Patients who smoke{" "}
                                    <em>and</em> drink show{" "}
                                    <strong style={{ color: "#E63946" }}>
                                        markedly higher
                                    </strong>{" "}
                                    heart disease rates than those with only one
                                    habit.
                                </p>
                                <p
                                    style={{
                                        fontFamily: "DM Mono, monospace",
                                        fontSize: "13px",
                                        color: "#94A3B8",
                                        lineHeight: 1.9,
                                    }}
                                >
                                    Even the "Neither" group carries baseline
                                    risk — confirming that cardiovascular
                                    disease is a multi-factorial condition where
                                    lifestyle choices layer on top of genetic
                                    and demographic risk.
                                </p>

                                <div className="grid grid-cols-2 gap-3">
                                    {smokingData.map((d) => (
                                        <StatCallout
                                            key={d.combo}
                                            value={d.rate + "%"}
                                            label={`${d.combo} — HD Rate`}
                                            color={
                                                d.combo === "Both"
                                                    ? "#E63946"
                                                    : d.combo === "Neither"
                                                      ? "#2EC4B6"
                                                      : "#F4A261"
                                            }
                                        />
                                    ))}
                                </div>

                                <div className="space-y-3">
                                    <RecCard
                                        icon="🚭"
                                        text="Smoking cessation programs that also address alcohol consumption simultaneously may show greater cardiovascular benefit than single-habit interventions."
                                        color="#E63946"
                                    />
                                    <RecCard
                                        icon="💊"
                                        text="Patients with both habits should be flagged as high-priority for preventive cardiology referrals."
                                        color="#E63946"
                                    />
                                </div>
                            </div>

                            {/* Chart right */}
                            <div
                                className="ins-reveal glass-card-red rounded-xl p-7"
                                style={{
                                    opacity: 0,
                                    transform: "translateY(40px)",
                                    transition:
                                        "opacity 0.8s ease 0.2s, transform 0.8s cubic-bezier(0.25,0.46,0.45,0.94) 0.2s",
                                }}
                                data-cursor="chart"
                            >
                                <div className="section-label mb-4">
                                    Smoking & Alcohol Combinations vs HD
                                </div>
                                <ResponsiveContainer width="100%" height={280}>
                                    <BarChart data={smokingData}>
                                        <CartesianGrid
                                            strokeDasharray="3 3"
                                            stroke="rgba(255,255,255,0.04)"
                                        />
                                        <XAxis
                                            dataKey="combo"
                                            tick={{
                                                fill: "#64748B",
                                                fontFamily: "DM Mono",
                                                fontSize: 10,
                                            }}
                                        />
                                        <YAxis
                                            tick={{
                                                fill: "#64748B",
                                                fontFamily: "DM Mono",
                                                fontSize: 10,
                                            }}
                                        />
                                        <Tooltip content={<Tip />} />
                                        <Bar
                                            dataKey="yes"
                                            name="With HD"
                                            fill="#E63946"
                                            radius={[4, 4, 0, 0]}
                                        />
                                        <Bar
                                            dataKey="no"
                                            name="Without HD"
                                            fill="#E63946"
                                            opacity={0.2}
                                            radius={[4, 4, 0, 0]}
                                        />
                                    </BarChart>
                                </ResponsiveContainer>

                                {/* Risk bars */}
                                <div className="mt-6 space-y-3">
                                    {smokingData.map((d) => (
                                        <div key={d.combo}>
                                            <div className="flex justify-between mb-1">
                                                <span
                                                    style={{
                                                        fontFamily: "DM Mono",
                                                        fontSize: "10px",
                                                        color: "#64748B",
                                                    }}
                                                >
                                                    {d.combo}
                                                </span>
                                                <span
                                                    style={{
                                                        fontFamily: "DM Mono",
                                                        fontSize: "10px",
                                                        color: "#E63946",
                                                    }}
                                                >
                                                    {d.rate}%
                                                </span>
                                            </div>
                                            <div
                                                style={{
                                                    height: "4px",
                                                    background:
                                                        "rgba(255,255,255,0.05)",
                                                    borderRadius: "2px",
                                                    overflow: "hidden",
                                                }}
                                            >
                                                <div
                                                    className="risk-meter-fill"
                                                    style={{
                                                        width: `${Math.min(d.rate * 3, 100)}%`,
                                                        height: "100%",
                                                        borderRadius: "2px",
                                                    }}
                                                />
                                            </div>
                                        </div>
                                    ))}
                                </div>
                            </div>
                        </div>
                    </div>
                </section>

                {/* ═══════════════════ INSIGHT 3 — DIABETES ═══════════════════ */}
                <section
                    className="py-24 px-6"
                    style={{
                        background:
                            "linear-gradient(180deg, #04080F 0%, #070E1C 100%)",
                    }}
                >
                    <div className="max-w-7xl mx-auto">
                        <div
                            className="ins-reveal"
                            style={{
                                opacity: 0,
                                transform: "translateY(40px)",
                                transition:
                                    "opacity 0.8s ease, transform 0.8s cubic-bezier(0.25,0.46,0.45,0.94)",
                            }}
                        >
                            <InsightHeading
                                number="03"
                                title="Diabetes is a Powerful Amplifier"
                                color="#7B61FF"
                                icon="💉"
                            />
                        </div>

                        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-start">
                            {/* Chart */}
                            <div
                                className="ins-reveal glass-card-violet rounded-xl p-7"
                                style={{
                                    opacity: 0,
                                    transform: "translateY(40px)",
                                    transition:
                                        "opacity 0.8s ease 0.1s, transform 0.8s cubic-bezier(0.25,0.46,0.45,0.94) 0.1s",
                                }}
                                data-cursor="chart"
                            >
                                <div
                                    className="section-label mb-4"
                                    style={{ color: "#7B61FF" }}
                                >
                                    Diabetic Status vs Heart Disease Rate
                                </div>
                                <ResponsiveContainer width="100%" height={280}>
                                    <BarChart data={diabetesData}>
                                        <CartesianGrid
                                            strokeDasharray="3 3"
                                            stroke="rgba(255,255,255,0.04)"
                                        />
                                        <XAxis
                                            dataKey="status"
                                            tick={{
                                                fill: "#64748B",
                                                fontFamily: "DM Mono",
                                                fontSize: 10,
                                            }}
                                        />
                                        <YAxis
                                            tickFormatter={(v) => v + "%"}
                                            tick={{
                                                fill: "#64748B",
                                                fontFamily: "DM Mono",
                                                fontSize: 10,
                                            }}
                                        />
                                        <Tooltip
                                            content={<Tip />}
                                            formatter={(v: any) => [
                                                v + "%",
                                                "HD Rate",
                                            ]}
                                        />
                                        <Bar
                                            dataKey="rate"
                                            name="HD Rate %"
                                            radius={[4, 4, 0, 0]}
                                        >
                                            {diabetesData.map(
                                                (_: any, i: number) => (
                                                    <Cell
                                                        key={i}
                                                        fill={
                                                            DIAB_COLORS[
                                                                i %
                                                                    DIAB_COLORS.length
                                                            ]
                                                        }
                                                    />
                                                ),
                                            )}
                                        </Bar>
                                    </BarChart>
                                </ResponsiveContainer>
                            </div>

                            {/* Analysis */}
                            <div
                                className="ins-reveal space-y-6"
                                style={{
                                    opacity: 0,
                                    transform: "translateY(40px)",
                                    transition:
                                        "opacity 0.8s ease 0.2s, transform 0.8s cubic-bezier(0.25,0.46,0.45,0.94) 0.2s",
                                }}
                            >
                                <div
                                    className="badge badge-violet"
                                    style={{
                                        fontSize: "9px",
                                        background: "rgba(123,97,255,0.12)",
                                        border: "1px solid rgba(123,97,255,0.3)",
                                        color: "#7B61FF",
                                    }}
                                >
                                    Dashboard 3 — Comorbidities
                                </div>
                                <p
                                    style={{
                                        fontFamily: "DM Mono, monospace",
                                        fontSize: "13px",
                                        color: "#94A3B8",
                                        lineHeight: 1.9,
                                    }}
                                >
                                    Diabetic patients in this dataset show the{" "}
                                    <strong style={{ color: "#7B61FF" }}>
                                        highest heart disease rates
                                    </strong>{" "}
                                    of any single binary variable tested. The
                                    relationship between insulin resistance and
                                    cardiovascular disease is well-established
                                    in clinical literature — and this data
                                    confirms it empirically.
                                </p>
                                <p
                                    style={{
                                        fontFamily: "DM Mono, monospace",
                                        fontSize: "13px",
                                        color: "#94A3B8",
                                        lineHeight: 1.9,
                                    }}
                                >
                                    Even borderline and gestational diabetes
                                    show elevated rates, suggesting that the
                                    cardiovascular impact of glycemic disruption
                                    may begin well before full diagnosis.
                                </p>

                                <div className="grid grid-cols-1 gap-3">
                                    {diabetesData.map((d: any) => (
                                        <div
                                            key={d.status}
                                            className="glass-card rounded-lg p-4 flex items-center justify-between"
                                        >
                                            <span
                                                style={{
                                                    fontFamily:
                                                        "DM Mono, monospace",
                                                    fontSize: "11px",
                                                    color: "#94A3B8",
                                                }}
                                            >
                                                {d.status}
                                            </span>
                                            <span
                                                style={{
                                                    fontFamily:
                                                        "Cormorant Garamond, serif",
                                                    fontSize: "24px",
                                                    fontWeight: 700,
                                                    color: DIAB_COLORS[
                                                        diabetesData.indexOf(
                                                            d,
                                                        ) % DIAB_COLORS.length
                                                    ],
                                                }}
                                            >
                                                {d.rate}%
                                            </span>
                                        </div>
                                    ))}
                                </div>

                                <RecCard
                                    icon="🏥"
                                    text="Integrated cardiology-endocrinology care pathways should be standard for all diabetic patients — even those with borderline glycemic levels."
                                    color="#7B61FF"
                                />
                            </div>
                        </div>
                    </div>
                </section>

                {/* ═══════════════════ INSIGHT 4 — PHYSICAL ACTIVITY ═══════════════════ */}
                <section
                    className="py-24 px-6"
                    style={{
                        background:
                            "linear-gradient(180deg, #070E1C 0%, #04080F 100%)",
                    }}
                >
                    <div className="max-w-7xl mx-auto">
                        <div
                            className="ins-reveal"
                            style={{
                                opacity: 0,
                                transform: "translateY(40px)",
                                transition:
                                    "opacity 0.8s ease, transform 0.8s cubic-bezier(0.25,0.46,0.45,0.94)",
                            }}
                        >
                            <InsightHeading
                                number="04"
                                title="Physical Activity Acts as a Shield"
                                color="#2EC4B6"
                                icon="🏃"
                            />
                        </div>

                        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-start">
                            {/* Analysis left */}
                            <div
                                className="ins-reveal space-y-6"
                                style={{
                                    opacity: 0,
                                    transform: "translateY(40px)",
                                    transition:
                                        "opacity 0.8s ease 0.1s, transform 0.8s cubic-bezier(0.25,0.46,0.45,0.94) 0.1s",
                                }}
                            >
                                <div
                                    className="badge"
                                    style={{
                                        background: "rgba(46,196,182,0.12)",
                                        border: "1px solid rgba(46,196,182,0.3)",
                                        color: "#2EC4B6",
                                        fontSize: "9px",
                                    }}
                                >
                                    Dashboard 1 — Lifestyle
                                </div>
                                <p
                                    style={{
                                        fontFamily: "DM Mono, monospace",
                                        fontSize: "13px",
                                        color: "#94A3B8",
                                        lineHeight: 1.9,
                                    }}
                                >
                                    Of all modifiable lifestyle variables in the
                                    dataset,{" "}
                                    <strong style={{ color: "#2EC4B6" }}>
                                        physical activity shows the strongest
                                        protective association
                                    </strong>{" "}
                                    with heart disease. Inactive individuals
                                    have a measurably higher prevalence rate —
                                    consistently across every demographic
                                    segment tested.
                                </p>
                                <p
                                    style={{
                                        fontFamily: "DM Mono, monospace",
                                        fontSize: "13px",
                                        color: "#94A3B8",
                                        lineHeight: 1.9,
                                    }}
                                >
                                    This finding is especially powerful because
                                    physical activity is one of the easiest
                                    interventions to implement at a population
                                    level — requiring no prescription or medical
                                    procedure.
                                </p>

                                <div className="grid grid-cols-2 gap-3">
                                    {activityData.map((d: any) => (
                                        <StatCallout
                                            key={d.status}
                                            value={d.rate + "%"}
                                            label={`${d.status} — HD Rate`}
                                            color={
                                                d.status === "Active"
                                                    ? "#2EC4B6"
                                                    : "#E63946"
                                            }
                                        />
                                    ))}
                                </div>

                                <div className="space-y-3">
                                    <RecCard
                                        icon="🏋️"
                                        text="Public health campaigns emphasizing even moderate physical activity (150 min/week) could meaningfully reduce population-level cardiovascular burden."
                                        color="#2EC4B6"
                                    />
                                    <RecCard
                                        icon="📱"
                                        text="Digital health tools and wearables that track activity levels represent a scalable, low-cost intervention for at-risk populations."
                                        color="#2EC4B6"
                                    />
                                </div>
                            </div>

                            {/* Chart right */}
                            <div
                                className="ins-reveal glass-card-teal rounded-xl p-7"
                                style={{
                                    opacity: 0,
                                    transform: "translateY(40px)",
                                    transition:
                                        "opacity 0.8s ease 0.2s, transform 0.8s cubic-bezier(0.25,0.46,0.45,0.94) 0.2s",
                                }}
                                data-cursor="chart"
                            >
                                <div
                                    className="section-label mb-4"
                                    style={{ color: "#2EC4B6" }}
                                >
                                    Active vs Inactive — Heart Disease Count
                                </div>
                                <ResponsiveContainer width="100%" height={280}>
                                    <BarChart data={activityData}>
                                        <CartesianGrid
                                            strokeDasharray="3 3"
                                            stroke="rgba(255,255,255,0.04)"
                                        />
                                        <XAxis
                                            dataKey="status"
                                            tick={{
                                                fill: "#64748B",
                                                fontFamily: "DM Mono",
                                                fontSize: 11,
                                            }}
                                        />
                                        <YAxis
                                            tick={{
                                                fill: "#64748B",
                                                fontFamily: "DM Mono",
                                                fontSize: 10,
                                            }}
                                        />
                                        <Tooltip content={<Tip />} />
                                        <Bar
                                            dataKey="yes"
                                            name="With HD"
                                            fill="#E63946"
                                            radius={[4, 4, 0, 0]}
                                        />
                                        <Bar
                                            dataKey="no"
                                            name="Without HD"
                                            fill="#2EC4B6"
                                            opacity={0.35}
                                            radius={[4, 4, 0, 0]}
                                        />
                                    </BarChart>
                                </ResponsiveContainer>

                                {/* Visual gap highlight */}
                                <div
                                    className="mt-6 glass-card rounded-xl p-5 text-center"
                                    style={{
                                        background:
                                            "linear-gradient(135deg, rgba(46,196,182,0.06), rgba(230,57,70,0.06))",
                                    }}
                                >
                                    <div
                                        style={{
                                            fontFamily:
                                                "Cormorant Garamond, serif",
                                            fontSize:
                                                "clamp(1.2rem, 3vw, 2rem)",
                                            fontWeight: 700,
                                            color: "#F1F5F9",
                                            marginBottom: "6px",
                                        }}
                                    >
                                        The Gap Between Active & Inactive
                                    </div>
                                    <div
                                        style={{
                                            fontFamily: "DM Mono, monospace",
                                            fontSize: "11px",
                                            color: "#64748B",
                                            lineHeight: 1.7,
                                        }}
                                    >
                                        Inactive individuals show a{" "}
                                        <span style={{ color: "#E63946" }}>
                                            {activityData.length >= 2
                                                ? `${(activityData.find((d: any) => d.status === "Inactive")?.rate - activityData.find((d: any) => d.status === "Active")?.rate).toFixed(1)}pp`
                                                : "—"}
                                        </span>{" "}
                                        higher HD rate than active peers.
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </section>

                {/* ═══════════════════ INSIGHT 5 — GEN HEALTH ═══════════════════ */}
                <section
                    className="py-24 px-6"
                    style={{
                        background:
                            "linear-gradient(180deg, #04080F 0%, #070E1C 100%)",
                    }}
                >
                    <div className="max-w-7xl mx-auto">
                        <div
                            className="ins-reveal"
                            style={{
                                opacity: 0,
                                transform: "translateY(40px)",
                                transition:
                                    "opacity 0.8s ease, transform 0.8s cubic-bezier(0.25,0.46,0.45,0.94)",
                            }}
                        >
                            <InsightHeading
                                number="05"
                                title={'"Poor" Health Self-Rating Predicts HD'}
                                color="#E63946"
                                icon="🏥"
                            />
                        </div>

                        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-start">
                            {/* Chart */}
                            <div
                                className="ins-reveal glass-card-red rounded-xl p-7"
                                style={{
                                    opacity: 0,
                                    transform: "translateY(40px)",
                                    transition:
                                        "opacity 0.8s ease 0.1s, transform 0.8s cubic-bezier(0.25,0.46,0.45,0.94) 0.1s",
                                }}
                                data-cursor="chart"
                            >
                                <div className="section-label mb-4">
                                    General Health Self-Rating vs HD Rate
                                </div>
                                <ResponsiveContainer width="100%" height={280}>
                                    <BarChart data={genHealthData}>
                                        <CartesianGrid
                                            strokeDasharray="3 3"
                                            stroke="rgba(255,255,255,0.04)"
                                        />
                                        <XAxis
                                            dataKey="health"
                                            tick={{
                                                fill: "#64748B",
                                                fontFamily: "DM Mono",
                                                fontSize: 10,
                                            }}
                                        />
                                        <YAxis
                                            tickFormatter={(v) => v + "%"}
                                            tick={{
                                                fill: "#64748B",
                                                fontFamily: "DM Mono",
                                                fontSize: 10,
                                            }}
                                        />
                                        <Tooltip
                                            content={<Tip />}
                                            formatter={(v: any) => [
                                                v + "%",
                                                "HD Rate",
                                            ]}
                                        />
                                        <Bar
                                            dataKey="rate"
                                            name="HD Rate %"
                                            radius={[4, 4, 0, 0]}
                                        >
                                            {genHealthData.map(
                                                (_: any, i: number) => (
                                                    <Cell
                                                        key={i}
                                                        fill={
                                                            GH_COLORS[
                                                                i %
                                                                    GH_COLORS.length
                                                            ]
                                                        }
                                                    />
                                                ),
                                            )}
                                        </Bar>
                                    </BarChart>
                                </ResponsiveContainer>

                                {/* Legend with actual values */}
                                <div className="mt-5 space-y-2">
                                    {genHealthData.map((d: any, i: number) => (
                                        <div
                                            key={d.health}
                                            className="flex items-center justify-between"
                                        >
                                            <div className="flex items-center gap-3">
                                                <div
                                                    style={{
                                                        width: "10px",
                                                        height: "10px",
                                                        borderRadius: "2px",
                                                        background:
                                                            GH_COLORS[
                                                                i %
                                                                    GH_COLORS.length
                                                            ],
                                                        flexShrink: 0,
                                                    }}
                                                />
                                                <span
                                                    style={{
                                                        fontFamily:
                                                            "DM Mono, monospace",
                                                        fontSize: "11px",
                                                        color: "#64748B",
                                                    }}
                                                >
                                                    {d.health}
                                                </span>
                                            </div>
                                            <span
                                                style={{
                                                    fontFamily:
                                                        "Cormorant Garamond, serif",
                                                    fontSize: "20px",
                                                    fontWeight: 700,
                                                    color: GH_COLORS[
                                                        i % GH_COLORS.length
                                                    ],
                                                }}
                                            >
                                                {d.rate}%
                                            </span>
                                        </div>
                                    ))}
                                </div>
                            </div>

                            {/* Analysis */}
                            <div
                                className="ins-reveal space-y-6"
                                style={{
                                    opacity: 0,
                                    transform: "translateY(40px)",
                                    transition:
                                        "opacity 0.8s ease 0.2s, transform 0.8s cubic-bezier(0.25,0.46,0.45,0.94) 0.2s",
                                }}
                            >
                                <div
                                    className="badge badge-red"
                                    style={{ fontSize: "9px" }}
                                >
                                    Dashboard 1 — Health Status
                                </div>
                                <p
                                    style={{
                                        fontFamily: "DM Mono, monospace",
                                        fontSize: "13px",
                                        color: "#94A3B8",
                                        lineHeight: 1.9,
                                    }}
                                >
                                    Subjective health self-rating produces one
                                    of the most striking gradients in the entire
                                    analysis. Patients who rate their health as{" "}
                                    <strong style={{ color: "#E63946" }}>
                                        "Poor"
                                    </strong>{" "}
                                    have dramatically higher heart disease rates
                                    than those who rate themselves "Excellent."
                                </p>
                                <p
                                    style={{
                                        fontFamily: "DM Mono, monospace",
                                        fontSize: "13px",
                                        color: "#94A3B8",
                                        lineHeight: 1.9,
                                    }}
                                >
                                    This finding validates the clinical
                                    observation that{" "}
                                    <em>
                                        patients' own perception of their health
                                        is a meaningful diagnostic signal
                                    </em>{" "}
                                    — one that primary care physicians should
                                    take seriously even before running expensive
                                    tests.
                                </p>

                                <blockquote
                                    style={{
                                        fontFamily: "Cormorant Garamond, serif",
                                        fontSize:
                                            "clamp(1.2rem, 2.5vw, 1.6rem)",
                                        fontWeight: 600,
                                        fontStyle: "italic",
                                        color: "#F1F5F9",
                                        lineHeight: 1.4,
                                        borderLeft: "3px solid #E63946",
                                        paddingLeft: "20px",
                                    }}
                                >
                                    "The patient already knows something is
                                    wrong. The data agrees."
                                </blockquote>

                                <div className="space-y-3">
                                    <RecCard
                                        icon="🗣️"
                                        text="Self-reported health status should be incorporated into cardiovascular risk scoring algorithms as an independent predictor."
                                        color="#E63946"
                                    />
                                    <RecCard
                                        icon="🔍"
                                        text="Patients reporting 'Poor' or 'Fair' general health should trigger automatic cardiac screening referrals in clinical workflows."
                                        color="#E63946"
                                    />
                                </div>
                            </div>
                        </div>
                    </div>
                </section>

                {/* ═══════════════════ SUMMARY ═══════════════════ */}
                <section
                    className="py-24 px-6"
                    style={{
                        background: "linear-gradient(180deg, #070E1C, #0D0306)",
                    }}
                >
                    <div className="max-w-5xl mx-auto text-center">
                        <div className="section-label mb-4">
                            The Bottom Line
                        </div>
                        <h2
                            style={{
                                fontFamily: "Cormorant Garamond, serif",
                                fontSize: "clamp(2rem, 5vw, 4rem)",
                                fontWeight: 700,
                                color: "#F1F5F9",
                                marginBottom: "24px",
                                lineHeight: 1.1,
                            }}
                        >
                            Heart Disease Follows Patterns.
                            <br />
                            <span className="gradient-text">
                                Patterns Can Be Interrupted.
                            </span>
                        </h2>
                        <p
                            style={{
                                fontFamily: "DM Mono, monospace",
                                fontSize: "clamp(0.8rem, 1.5vw, 1rem)",
                                color: "#64748B",
                                lineHeight: 1.9,
                                maxWidth: "640px",
                                margin: "0 auto 40px",
                            }}
                        >
                            The data tells a clear story: cardiovascular risk is
                            not random. Age, diabetes, inactivity, smoking, and
                            poor self-rated health create a compounding cascade.
                            But every one of these factors is either
                            preventable, detectable, or addressable with the
                            right interventions.
                        </p>

                        {/* 5 factor pills */}
                        <div className="flex flex-wrap justify-center gap-3 mb-12">
                            {[
                                { label: "01 · Age", color: "#F4A261" },
                                {
                                    label: "02 · Smoking/Alcohol",
                                    color: "#E63946",
                                },
                                { label: "03 · Diabetes", color: "#7B61FF" },
                                { label: "04 · Inactivity", color: "#2EC4B6" },
                                {
                                    label: "05 · Poor Health ",
                                    color: "#E63946",
                                },
                            ].map((f) => (
                                <div
                                    key={f.label}
                                    className="hero-badge rounded-lg px-5 py-2"
                                    style={{ borderColor: f.color + "40" }}
                                >
                                    <span
                                        style={{
                                            fontFamily:
                                                "Bebas Neue, sans-serif",
                                            fontSize: "13px",
                                            letterSpacing: "0.1em",
                                            color: f.color,
                                        }}
                                    >
                                        {f.label}
                                    </span>
                                </div>
                            ))}
                        </div>

                        {/* CTA */}
                        <div className="flex flex-wrap gap-4 justify-center">
                            <a
                                href="/dashboard"
                                className="magnetic-btn magnetic-btn-filled"
                                style={{
                                    padding: "16px 40px",
                                    fontSize: "13px",
                                    cursor: "none",
                                }}
                            >
                                <span className="relative z-10">
                                    Explore the Dashboard →
                                </span>
                            </a>
                            <a
                                href="/about"
                                className="magnetic-btn"
                                style={{
                                    padding: "16px 40px",
                                    fontSize: "13px",
                                    cursor: "none",
                                }}
                            >
                                <span className="relative z-10">
                                    About the Project →
                                </span>
                            </a>
                        </div>
                    </div>
                </section>

                <Footer />
            </main>
        </>
    );
}
