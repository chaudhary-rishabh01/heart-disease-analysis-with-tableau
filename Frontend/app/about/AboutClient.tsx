"use client";
import { useEffect, useRef } from "react";
import CustomCursor from "@/components/CustomCursor";
import NavBar from "@/components/NavBar";
import Footer from "@/components/Footer";

const team = [
    {
        name: "Rishabh Chaudhary",
        role: "Team Lead",
        responsibilities: [
            "Project architecture",
            "Tableau Dashboard 2 (Age & BMI)",
            "SQL schema design",
            "Final report compilation",
        ],
        color: "#E63946",
        icon: "👑",
        initials: "RC",
    },
    {
        name: "Piyush Chaudhary",
        role: "Data Analyst & Frontend Dev",
        responsibilities: [
            "Data cleaning & preprocessing",
            "Tableau Dashboard 1",
            "Frontend development (Next.js)",
            "BMI calculated field logic",
        ],
        color: "#2EC4B6",
        icon: "💻",
        initials: "PC",
    },
    {
        name: "Prtyaksh Dahiya",
        role: "Data Analyst",
        responsibilities: [
            "MySQL database setup",
            "SQL query writing",
            "Dashboard 3 (Lifestyle)",
            "Exploratory data analysis",
        ],
        color: "#F4A261",
        icon: "📊",
        initials: "PD",
    },
    {
        name: "Rishik Goel",
        role: "Visualization Specialist",
        responsibilities: [
            "Tableau Story creation",
            "Insight extraction",
            "Presentation design",
            "Cross-dashboard integration",
        ],
        color: "#7B61FF",
        icon: "🎨",
        initials: "RG",
    },
];

const techStack = [
    {
        name: "Next.js 14",
        desc: "App Router · Server Components · TypeScript",
        color: "#F1F5F9",
        category: "Frontend",
    },
    {
        name: "Tailwind CSS",
        desc: "Utility-first CSS · Custom design system",
        color: "#2EC4B6",
        category: "Frontend",
    },
    {
        name: "Recharts",
        desc: "Composable chart library driven by real CSV data",
        color: "#E63946",
        category: "Frontend",
    },
    {
        name: "GSAP",
        desc: "Scroll-triggered animations · Cinematic effects",
        color: "#F4A261",
        category: "Frontend",
    },
    {
        name: "PapaParse",
        desc: "Server-side CSV parsing · Zero client bundle",
        color: "#7B61FF",
        category: "Data",
    },
    {
        name: "MySQL",
        desc: "Structured storage · Aggregation queries",
        color: "#2EC4B6",
        category: "Data",
    },
    {
        name: "Tableau Desktop",
        desc: "3 Dashboards · 10+ visualizations · Story view",
        color: "#F4A261",
        category: "BI",
    },
    {
        name: "CDC BRFSS Dataset",
        desc: "4,501 records · 18 variables · US health survey",
        color: "#E63946",
        category: "Source",
    },
];

const methodology = [
    {
        step: "01",
        title: "Data Acquisition",
        desc: "Sourced from the CDC Behavioral Risk Factor Surveillance System (BRFSS) — one of the largest health surveys in the US. Selected a subset of 4,501 records for the Smartbridge scope.",
        color: "#E63946",
        icon: "📥",
    },
    {
        step: "02",
        title: "Data Cleaning",
        desc: 'Removed duplicate entries, validated column data types, handled missing values, and standardized categorical labels (e.g., "Yes"/"No" booleans, age bracket normalization). Exported as heart_disease_cleaned.csv.',
        color: "#F4A261",
        icon: "🧹",
    },
    {
        step: "03",
        title: "SQL Analysis",
        desc: "Loaded cleaned CSV into MySQL. Wrote aggregate queries to calculate prevalence rates, cross-tabulations (smoking × alcohol × heart disease), and grouped statistics by race, age, and BMI.",
        color: "#2EC4B6",
        icon: "🗄",
    },
    {
        step: "04",
        title: "Tableau Connection",
        desc: "Connected Tableau Desktop to the MySQL database. Created custom calculated fields — including BMI Category (Underweight/Normal/Overweight/Obese) — and built parameter-driven filters.",
        color: "#7B61FF",
        icon: "🔗",
    },
    {
        step: "05",
        title: "Dashboard Design",
        desc: "Built three dashboards: Dashboard 1 (Demographics & Lifestyle), Dashboard 2 (Age, BMI & Diabetes), Dashboard 3 (Smoking, Alcohol & Stroke). Each dashboard uses 3–4 chart types with color-coded HD indicators.",
        color: "#F4A261",
        icon: "📊",
    },
    {
        step: "06",
        title: "Story & Presentation",
        desc: "Combined all dashboards into a Tableau Story with narrative captions. The story walks through the complete analysis from population overview to lifestyle risk factors, ending with key recommendations.",
        color: "#E63946",
        icon: "📖",
    },
];

export default function AboutClient() {
    const sectionsRef = useRef<(HTMLElement | null)[]>([]);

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
            { threshold: 0.08, rootMargin: "0px 0px -40px 0px" },
        );
        document
            .querySelectorAll(".anim-reveal")
            .forEach((el) => observer.observe(el));
        return () => observer.disconnect();
    }, []);

    return (
        <>
            <CustomCursor />
            <NavBar />

            <main style={{ background: "#04080F", paddingTop: "100px" }}>
                {/* ======================== HERO ======================== */}
                <section
                    className="relative py-24 px-6 overflow-hidden medical-grid"
                    style={{
                        background:
                            "radial-gradient(ellipse 80% 60% at 50% 0%, rgba(230,57,70,0.07) 0%, #04080F 70%)",
                    }}
                >
                    <div className="max-w-5xl mx-auto text-center">
                        <div className="section-label mb-4">
                            Smartbridge Research · 2024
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
                            About This{" "}
                            <span className="gradient-text">Project</span>
                        </h1>
                        <p
                            style={{
                                fontFamily: "DM Mono, monospace",
                                fontSize: "clamp(0.85rem, 1.5vw, 1rem)",
                                color: "#64748B",
                                lineHeight: 1.9,
                                maxWidth: "640px",
                                margin: "0 auto 40px",
                            }}
                        >
                            A collaborative research project by four engineering
                            students at Smartbridge — combining real CDC health
                            survey data, MySQL analysis, Tableau visualizations,
                            and a cinematic Next.js frontend to tell the story
                            of cardiovascular disease risk in America.
                        </p>

                        {/* Stat pills */}
                        <div className="flex flex-wrap justify-center gap-4">
                            {[
                                {
                                    v: "4,501",
                                    l: "Patient Records",
                                    c: "#E63946",
                                },
                                { v: "18", l: "Data Variables", c: "#2EC4B6" },
                                { v: "3", l: "Dashboards", c: "#F4A261" },
                                { v: "10+", l: "Visualizations", c: "#7B61FF" },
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

                {/* ======================== TEAM ======================== */}
                <section
                    className="py-24 px-6"
                    style={{
                        background:
                            "linear-gradient(180deg, #04080F 0%, #070E1C 100%)",
                    }}
                >
                    <div className="max-w-7xl mx-auto">
                        <div className="text-center mb-16">
                            <div className="section-label mb-3">
                                Meet the Team
                            </div>
                            <h2
                                style={{
                                    fontFamily: "Cormorant Garamond, serif",
                                    fontSize: "clamp(2rem, 5vw, 3.5rem)",
                                    fontWeight: 700,
                                    color: "#F1F5F9",
                                }}
                            >
                                The Researchers Behind the Data
                            </h2>
                        </div>

                        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                            {team.map((member, i) => (
                                <div
                                    key={member.name}
                                    className="anim-reveal glass-card rounded-xl p-6 text-center"
                                    data-cursor="card"
                                    style={{
                                        opacity: 0,
                                        transform: "translateY(40px)",
                                        transition: `opacity 0.7s ease ${i * 0.12}s, transform 0.7s cubic-bezier(0.25,0.46,0.45,0.94) ${i * 0.12}s`,
                                        borderTop: `2px solid ${member.color}`,
                                    }}
                                >
                                    {/* Avatar */}
                                    <div
                                        style={{
                                            width: "72px",
                                            height: "72px",
                                            borderRadius: "50%",
                                            background: `rgba(${member.color === "#E63946" ? "230,57,70" : member.color === "#2EC4B6" ? "46,196,182" : member.color === "#F4A261" ? "244,162,97" : "123,97,255"},0.15)`,
                                            border: `2px solid ${member.color}40`,
                                            display: "flex",
                                            alignItems: "center",
                                            justifyContent: "center",
                                            margin: "0 auto 16px",
                                            fontSize: "28px",
                                        }}
                                    >
                                        {member.icon}
                                    </div>

                                    {/* Badge for TL */}
                                    {member.role === "Team Lead" && (
                                        <div
                                            className="badge badge-red mb-3 mx-auto"
                                            style={{
                                                fontSize: "9px",
                                                display: "inline-flex",
                                            }}
                                        >
                                            Team Lead
                                        </div>
                                    )}

                                    <h3
                                        style={{
                                            fontFamily:
                                                "Cormorant Garamond, serif",
                                            fontSize: "22px",
                                            fontWeight: 700,
                                            color: "#F1F5F9",
                                            marginBottom: "4px",
                                        }}
                                    >
                                        {member.name}
                                    </h3>
                                    <div
                                        style={{
                                            fontFamily: "DM Mono, monospace",
                                            fontSize: "10px",
                                            color: member.color,
                                            letterSpacing: "0.08em",
                                            marginBottom: "16px",
                                        }}
                                    >
                                        {member.role}
                                    </div>

                                    <div
                                        style={{
                                            width: "40px",
                                            height: "1px",
                                            background: `linear-gradient(90deg, transparent, ${member.color}, transparent)`,
                                            margin: "0 auto 16px",
                                        }}
                                    />

                                    <ul className="text-left space-y-2">
                                        {member.responsibilities.map((r) => (
                                            <li
                                                key={r}
                                                className="flex items-start gap-2"
                                            >
                                                <span
                                                    style={{
                                                        color: member.color,
                                                        fontSize: "8px",
                                                        marginTop: "5px",
                                                        flexShrink: 0,
                                                    }}
                                                >
                                                    ●
                                                </span>
                                                <span
                                                    style={{
                                                        fontFamily:
                                                            "DM Mono, monospace",
                                                        fontSize: "10px",
                                                        color: "#64748B",
                                                        lineHeight: 1.6,
                                                    }}
                                                >
                                                    {r}
                                                </span>
                                            </li>
                                        ))}
                                    </ul>
                                </div>
                            ))}
                        </div>
                    </div>
                </section>

                {/* ======================== METHODOLOGY ======================== */}
                <section
                    className="py-24 px-6"
                    style={{
                        background:
                            "linear-gradient(180deg, #070E1C 0%, #04080F 100%)",
                    }}
                >
                    <div className="max-w-7xl mx-auto">
                        <div className="text-center mb-16">
                            <div className="section-label mb-3">
                                How We Did It
                            </div>
                            <h2
                                style={{
                                    fontFamily: "Cormorant Garamond, serif",
                                    fontSize: "clamp(2rem, 5vw, 3.5rem)",
                                    fontWeight: 700,
                                    color: "#F1F5F9",
                                    marginBottom: "12px",
                                }}
                            >
                                Six Steps from Raw Data to Story
                            </h2>
                            <p
                                style={{
                                    fontFamily: "DM Mono, monospace",
                                    fontSize: "13px",
                                    color: "#64748B",
                                    maxWidth: "520px",
                                    margin: "0 auto",
                                    lineHeight: 1.7,
                                }}
                            >
                                Every insight in this project passed through a
                                rigorous analytical pipeline — from CDC survey
                                download to interactive Tableau dashboards.
                            </p>
                        </div>

                        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                            {methodology.map((step, i) => (
                                <div
                                    key={step.step}
                                    className="anim-reveal glass-card rounded-xl p-7"
                                    data-cursor="card"
                                    style={{
                                        opacity: 0,
                                        transform: "translateY(40px)",
                                        transition: `opacity 0.7s ease ${i * 0.1}s, transform 0.7s cubic-bezier(0.25,0.46,0.45,0.94) ${i * 0.1}s`,
                                        borderLeft: `3px solid ${step.color}`,
                                        paddingLeft: "28px",
                                    }}
                                >
                                    <div className="flex items-center gap-3 mb-4">
                                        <span style={{ fontSize: "28px" }}>
                                            {step.icon}
                                        </span>
                                        <div
                                            style={{
                                                fontFamily:
                                                    "Bebas Neue, sans-serif",
                                                fontSize: "40px",
                                                lineHeight: 1,
                                                color: `${step.color}20`,
                                                letterSpacing: "0.05em",
                                            }}
                                        >
                                            {step.step}
                                        </div>
                                    </div>
                                    <h3
                                        style={{
                                            fontFamily:
                                                "Cormorant Garamond, serif",
                                            fontSize: "22px",
                                            fontWeight: 700,
                                            color: step.color,
                                            marginBottom: "10px",
                                            lineHeight: 1.2,
                                        }}
                                    >
                                        {step.title}
                                    </h3>
                                    <p
                                        style={{
                                            fontFamily: "DM Mono, monospace",
                                            fontSize: "11px",
                                            color: "#94A3B8",
                                            lineHeight: 1.8,
                                        }}
                                    >
                                        {step.desc}
                                    </p>
                                </div>
                            ))}
                        </div>
                    </div>
                </section>

                {/* ======================== TECH STACK ======================== */}
                <section
                    className="py-24 px-6"
                    style={{
                        background:
                            "linear-gradient(180deg, #04080F 0%, #070E1C 100%)",
                    }}
                >
                    <div className="max-w-7xl mx-auto">
                        <div className="text-center mb-16">
                            <div className="section-label mb-3">
                                Technology Stack
                            </div>
                            <h2
                                style={{
                                    fontFamily: "Cormorant Garamond, serif",
                                    fontSize: "clamp(2rem, 5vw, 3.5rem)",
                                    fontWeight: 700,
                                    color: "#F1F5F9",
                                }}
                            >
                                Built With Precision
                            </h2>
                        </div>

                        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
                            {techStack.map((tech, i) => (
                                <div
                                    key={tech.name}
                                    className="anim-reveal glass-card rounded-xl p-5"
                                    data-cursor="card"
                                    style={{
                                        opacity: 0,
                                        transform: "translateY(30px)",
                                        transition: `opacity 0.6s ease ${i * 0.08}s, transform 0.6s cubic-bezier(0.25,0.46,0.45,0.94) ${i * 0.08}s`,
                                    }}
                                >
                                    <div className="flex items-start justify-between mb-3">
                                        <div
                                            className="badge"
                                            style={{
                                                background:
                                                    "rgba(255,255,255,0.05)",
                                                border: "1px solid rgba(255,255,255,0.1)",
                                                color: "#64748B",
                                                fontSize: "9px",
                                            }}
                                        >
                                            {tech.category}
                                        </div>
                                    </div>
                                    <div
                                        style={{
                                            fontFamily:
                                                "Bebas Neue, sans-serif",
                                            fontSize: "18px",
                                            letterSpacing: "0.1em",
                                            color: tech.color,
                                            marginBottom: "6px",
                                        }}
                                    >
                                        {tech.name}
                                    </div>
                                    <p
                                        style={{
                                            fontFamily: "DM Mono, monospace",
                                            fontSize: "10px",
                                            color: "#64748B",
                                            lineHeight: 1.7,
                                        }}
                                    >
                                        {tech.desc}
                                    </p>
                                </div>
                            ))}
                        </div>
                    </div>
                </section>

                {/* ======================== DATASET DEEP-DIVE ======================== */}
                <section
                    className="py-24 px-6"
                    style={{
                        background:
                            "linear-gradient(180deg, #070E1C 0%, #04080F 100%)",
                    }}
                >
                    <div className="max-w-7xl mx-auto">
                        <div className="text-center mb-16">
                            <div className="section-label mb-3">
                                The Dataset
                            </div>
                            <h2
                                style={{
                                    fontFamily: "Cormorant Garamond, serif",
                                    fontSize: "clamp(2rem, 5vw, 3.5rem)",
                                    fontWeight: 700,
                                    color: "#F1F5F9",
                                }}
                            >
                                heart_disease_cleaned.csv
                            </h2>
                            <p
                                style={{
                                    fontFamily: "DM Mono, monospace",
                                    fontSize: "13px",
                                    color: "#64748B",
                                    maxWidth: "520px",
                                    margin: "16px auto 0",
                                    lineHeight: 1.7,
                                }}
                            >
                                Derived from the 2020 annual CDC survey of over
                                400,000 Americans. This cleaned subset of 4,501
                                records was selected and validated for
                                Smartbridge analysis scope.
                            </p>
                        </div>

                        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
                            {/* Schema */}
                            <div className="glass-card-red rounded-xl p-7">
                                <div className="section-label mb-4">
                                    Schema — 18 Columns
                                </div>
                                <div className="grid grid-cols-2 gap-3">
                                    {[
                                        {
                                            col: "HeartDisease",
                                            type: "Binary (Yes/No)",
                                            color: "#E63946",
                                        },
                                        {
                                            col: "BMI",
                                            type: "Float",
                                            color: "#F4A261",
                                        },
                                        {
                                            col: "Smoking",
                                            type: "Binary",
                                            color: "#64748B",
                                        },
                                        {
                                            col: "AlcoholDrinking",
                                            type: "Binary",
                                            color: "#64748B",
                                        },
                                        {
                                            col: "Stroke",
                                            type: "Binary",
                                            color: "#E63946",
                                        },
                                        {
                                            col: "PhysicalHealth",
                                            type: "Int (0–30 days)",
                                            color: "#64748B",
                                        },
                                        {
                                            col: "MentalHealth",
                                            type: "Int (0–30 days)",
                                            color: "#64748B",
                                        },
                                        {
                                            col: "DiffWalking",
                                            type: "Binary",
                                            color: "#64748B",
                                        },
                                        {
                                            col: "Sex",
                                            type: "Male / Female",
                                            color: "#2EC4B6",
                                        },
                                        {
                                            col: "AgeCategory",
                                            type: "13 age brackets",
                                            color: "#2EC4B6",
                                        },
                                        {
                                            col: "Race",
                                            type: "6 categories",
                                            color: "#7B61FF",
                                        },
                                        {
                                            col: "Diabetic",
                                            type: "4 categories",
                                            color: "#7B61FF",
                                        },
                                        {
                                            col: "PhysicalActivity",
                                            type: "Binary",
                                            color: "#64748B",
                                        },
                                        {
                                            col: "GenHealth",
                                            type: "Poor→Excellent (5)",
                                            color: "#F4A261",
                                        },
                                        {
                                            col: "SleepTime",
                                            type: "Float (hours)",
                                            color: "#64748B",
                                        },
                                        {
                                            col: "Asthma",
                                            type: "Binary",
                                            color: "#64748B",
                                        },
                                        {
                                            col: "KidneyDisease",
                                            type: "Binary",
                                            color: "#64748B",
                                        },
                                        {
                                            col: "SkinCancer",
                                            type: "Binary",
                                            color: "#64748B",
                                        },
                                    ].map((col) => (
                                        <div
                                            key={col.col}
                                            style={{
                                                padding: "8px 12px",
                                                background:
                                                    "rgba(255,255,255,0.03)",
                                                borderRadius: "6px",
                                                borderLeft: `2px solid ${col.color}40`,
                                            }}
                                        >
                                            <div
                                                style={{
                                                    fontFamily:
                                                        "DM Mono, monospace",
                                                    fontSize: "10px",
                                                    color: col.color,
                                                    marginBottom: "2px",
                                                }}
                                            >
                                                {col.col}
                                            </div>
                                            <div
                                                style={{
                                                    fontFamily:
                                                        "DM Mono, monospace",
                                                    fontSize: "9px",
                                                    color: "#475569",
                                                }}
                                            >
                                                {col.type}
                                            </div>
                                        </div>
                                    ))}
                                </div>
                            </div>

                            {/* SQL queries */}
                            <div className="space-y-5">
                                <div className="glass-card-teal rounded-xl p-7">
                                    <div
                                        className="section-label mb-4"
                                        style={{ color: "#2EC4B6" }}
                                    >
                                        Sample SQL Queries
                                    </div>
                                    {[
                                        {
                                            title: "HD Rate by Gender",
                                            code: `SELECT Sex,\n  ROUND(AVG(CASE WHEN HeartDisease='Yes'\n  THEN 1.0 ELSE 0 END)*100,2) AS hd_rate\nFROM heart_disease\nGROUP BY Sex;`,
                                        },
                                        {
                                            title: "Top Risk Age Groups",
                                            code: `SELECT AgeCategory,\n  COUNT(*) as total,\n  SUM(CASE WHEN HeartDisease='Yes'\n  THEN 1 ELSE 0 END) as hd_count\nFROM heart_disease\nGROUP BY AgeCategory\nORDER BY hd_count DESC;`,
                                        },
                                    ].map((q) => (
                                        <div
                                            key={q.title}
                                            style={{ marginBottom: "16px" }}
                                        >
                                            <div
                                                style={{
                                                    fontFamily:
                                                        "DM Mono, monospace",
                                                    fontSize: "10px",
                                                    color: "#2EC4B6",
                                                    marginBottom: "8px",
                                                    letterSpacing: "0.08em",
                                                }}
                                            >
                                                {q.title}
                                            </div>
                                            <div
                                                style={{
                                                    background:
                                                        "rgba(4,8,15,0.8)",
                                                    border: "1px solid rgba(46,196,182,0.15)",
                                                    borderRadius: "8px",
                                                    padding: "12px",
                                                    fontFamily:
                                                        "DM Mono, monospace",
                                                    fontSize: "10px",
                                                    lineHeight: 1.7,
                                                    whiteSpace: "pre",
                                                }}
                                            >
                                                {q.code
                                                    .split("\n")
                                                    .map((line, i) => (
                                                        <div
                                                            key={i}
                                                            style={{
                                                                color: /^(SELECT|FROM|WHERE|GROUP|ORDER|BY|SUM|ROUND|AVG|COUNT|CASE|WHEN|THEN|ELSE|END|AS)/.test(
                                                                    line.trim(),
                                                                )
                                                                    ? "#2EC4B6"
                                                                    : line.includes(
                                                                            "'",
                                                                        )
                                                                      ? "#F4A261"
                                                                      : "#64748B",
                                                            }}
                                                        >
                                                            {line}
                                                        </div>
                                                    ))}
                                            </div>
                                        </div>
                                    ))}
                                </div>

                                <div className="glass-card-violet rounded-xl p-6">
                                    <div
                                        className="section-label mb-3"
                                        style={{ color: "#7B61FF" }}
                                    >
                                        Tableau Calculated Fields
                                    </div>
                                    <div
                                        style={{
                                            fontFamily: "DM Mono, monospace",
                                            fontSize: "11px",
                                            color: "#94A3B8",
                                            lineHeight: 1.8,
                                        }}
                                    >
                                        <div className="mb-3">
                                            <span style={{ color: "#7B61FF" }}>
                                                BMI_Category
                                            </span>{" "}
                                            (IIF logic):
                                        </div>
                                        <div
                                            style={{
                                                background: "rgba(4,8,15,0.8)",
                                                border: "1px solid rgba(123,97,255,0.2)",
                                                borderRadius: "8px",
                                                padding: "12px",
                                            }}
                                        >
                                            {`IF [BMI] < 18.5 THEN "Underweight"\nELSEIF [BMI] < 25 THEN "Normal"\nELSEIF [BMI] < 30 THEN "Overweight"\nELSE "Obese"\nEND`
                                                .split("\n")
                                                .map((line, i) => (
                                                    <div
                                                        key={i}
                                                        style={{
                                                            color: /IF|THEN|ELSEIF|ELSE|END/.test(
                                                                line,
                                                            )
                                                                ? "#7B61FF"
                                                                : line.includes(
                                                                        '"',
                                                                    )
                                                                  ? "#F4A261"
                                                                  : "#94A3B8",
                                                            fontFamily:
                                                                "DM Mono",
                                                            fontSize: "10px",
                                                            lineHeight: 1.8,
                                                        }}
                                                    >
                                                        {line}
                                                    </div>
                                                ))}
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </section>

                {/* ======================== CTA ======================== */}
                <section
                    className="py-20 px-6 text-center"
                    style={{
                        background: "linear-gradient(180deg, #04080F, #0D0306)",
                    }}
                >
                    <div className="section-label mb-4">Ready to Explore?</div>
                    <h2
                        style={{
                            fontFamily: "Cormorant Garamond, serif",
                            fontSize: "clamp(1.8rem, 4vw, 3rem)",
                            fontWeight: 700,
                            color: "#F1F5F9",
                            marginBottom: "32px",
                        }}
                    >
                        Dive Into the Data
                    </h2>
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
                                Open Dashboard →
                            </span>
                        </a>
                        <a
                            href="/insights"
                            className="magnetic-btn"
                            style={{
                                padding: "16px 40px",
                                fontSize: "13px",
                                cursor: "none",
                            }}
                        >
                            <span className="relative z-10">
                                View Insights →
                            </span>
                        </a>
                    </div>
                </section>

                <Footer />
            </main>
        </>
    );
}
