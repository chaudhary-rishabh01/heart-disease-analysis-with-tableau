"use client";

const sqlSnippet = `-- Heart disease rate by diabetic status
SELECT 
  Diabetic,
  COUNT(*) AS total,
  SUM(CASE WHEN HeartDisease = 'Yes' THEN 1 ELSE 0 END) AS hd_count,
  ROUND(
    SUM(CASE WHEN HeartDisease = 'Yes' THEN 1 ELSE 0 END) * 100.0 / COUNT(*),
    2
  ) AS hd_rate
FROM heart_disease
GROUP BY Diabetic
ORDER BY hd_rate DESC;`;

const colorToRGB: Record<string, string> = {
    "#E63946": "230,57,70",
    "#F4A261": "244,162,97",
    "#2EC4B6": "46,196,182",
    "#7B61FF": "123,97,255",
};

export default function ProjectCards() {
    const tablItems = [
        {
            label: "Dashboard 1",
            desc: "Gender · Physical Activity · Health · Race",
            color: "#E63946",
        },
        {
            label: "Dashboard 2",
            desc: "Age · BMI · Diabetes cross-analysis",
            color: "#F4A261",
        },
        {
            label: "Dashboard 3",
            desc: "Smoking · Alcohol · Stroke · Diabetic",
            color: "#7B61FF",
        },
        {
            label: "Story View",
            desc: "End-to-end narrative across all dashboards",
            color: "#2EC4B6",
        },
    ];

    const pipelineSteps = [
        { icon: "📥", label: "CSV Import", color: "#E63946" },
        { icon: "🧹", label: "Deduplication", color: "#F4A261" },
        { icon: "🗄", label: "MySQL Load", color: "#2EC4B6" },
        { icon: "🔗", label: "Tableau Connect", color: "#7B61FF" },
        { icon: "🔢", label: "Calculated Fields", color: "#F4A261" },
        { icon: "📊", label: "Dashboards", color: "#E63946" },
        { icon: "📖", label: "Story View", color: "#2EC4B6" },
    ];

    return (
        <section
            id="about"
            className="py-24 px-6"
            style={{ background: "linear-gradient(180deg, #070E1C, #04080F)" }}
        >
            <div className="max-w-7xl mx-auto">
                <div className="text-center mb-16">
                    <div className="section-label mb-4">The Method</div>
                    <h2
                        style={{
                            fontFamily: "Cormorant Garamond, serif",
                            fontSize: "clamp(2rem, 5vw, 3.5rem)",
                            fontWeight: 700,
                            color: "#F1F5F9",
                            marginBottom: "12px",
                        }}
                    >
                        The Method Behind the Data
                    </h2>
                    <p
                        style={{
                            fontFamily: "DM Mono, monospace",
                            fontSize: "13px",
                            color: "#64748B",
                            maxWidth: "480px",
                            margin: "0 auto",
                        }}
                    >
                        Three layers of analysis — CSV data cleaning, MySQL
                        querying, and Tableau visualization — brought this story
                        to life.
                    </p>
                </div>

                <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 mb-16">
                    {/* Dataset Card */}
                    <div
                        className="neon-border-card rounded-xl p-6"
                        data-cursor="card"
                    >
                        <div className="flex items-center gap-3 mb-5">
                            <div
                                style={{
                                    width: "40px",
                                    height: "40px",
                                    borderRadius: "8px",
                                    background: "rgba(230,57,70,0.15)",
                                    border: "1px solid rgba(230,57,70,0.3)",
                                    display: "flex",
                                    alignItems: "center",
                                    justifyContent: "center",
                                    fontSize: "18px",
                                }}
                            >
                                📁
                            </div>
                            <div>
                                <div
                                    style={{
                                        fontFamily: "Bebas Neue, sans-serif",
                                        fontSize: "16px",
                                        letterSpacing: "0.15em",
                                        color: "#F1F5F9",
                                    }}
                                >
                                    THE DATASET
                                </div>
                                <div
                                    style={{
                                        fontFamily: "DM Mono, monospace",
                                        fontSize: "10px",
                                        color: "#64748B",
                                    }}
                                >
                                    heart_disease_cleaned.csv
                                </div>
                            </div>
                        </div>
                        <div
                            style={{
                                fontFamily: "DM Mono, monospace",
                                fontSize: "11px",
                                color: "#94A3B8",
                                lineHeight: 1.8,
                                marginBottom: "16px",
                            }}
                        >
                            Cleaned survey dataset with 4,501 records from the
                            CDC Behavioral Risk Factor Surveillance System
                            (BRFSS).
                        </div>
                        <div className="glass-card-red rounded-lg p-4 mb-4">
                            <div
                                style={{
                                    fontFamily: "DM Mono, monospace",
                                    fontSize: "10px",
                                    color: "#64748B",
                                    marginBottom: "8px",
                                    letterSpacing: "0.1em",
                                }}
                            >
                                13 KEY ATTRIBUTES
                            </div>
                            {[
                                "HeartDisease",
                                "BMI",
                                "Smoking",
                                "AlcoholDrinking",
                                "Stroke",
                                "PhysicalActivity",
                                "Diabetic",
                                "Sex",
                                "AgeCategory",
                                "Race",
                                "GenHealth",
                                "Asthma",
                                "KidneyDisease",
                            ].map((attr) => (
                                <span
                                    key={attr}
                                    className="badge badge-red"
                                    style={{
                                        marginRight: "4px",
                                        marginBottom: "4px",
                                        display: "inline-flex",
                                        fontSize: "9px",
                                    }}
                                >
                                    {attr}
                                </span>
                            ))}
                        </div>
                        <div className="flex gap-2 flex-wrap">
                            <span
                                className="badge badge-teal"
                                style={{ fontSize: "9px" }}
                            >
                                ✓ Duplicates Removed
                            </span>
                            <span
                                className="badge badge-teal"
                                style={{ fontSize: "9px" }}
                            >
                                ✓ Types Verified
                            </span>
                            <span
                                className="badge badge-teal"
                                style={{ fontSize: "9px" }}
                            >
                                ✓ Nulls Cleaned
                            </span>
                        </div>
                    </div>

                    {/* SQL Card */}
                    <div
                        className="neon-border-card rounded-xl p-6"
                        data-cursor="card"
                    >
                        <div className="flex items-center gap-3 mb-5">
                            <div
                                style={{
                                    width: "40px",
                                    height: "40px",
                                    borderRadius: "8px",
                                    background: "rgba(46,196,182,0.15)",
                                    border: "1px solid rgba(46,196,182,0.3)",
                                    display: "flex",
                                    alignItems: "center",
                                    justifyContent: "center",
                                    fontSize: "18px",
                                }}
                            >
                                🗄
                            </div>
                            <div>
                                <div
                                    style={{
                                        fontFamily: "Bebas Neue, sans-serif",
                                        fontSize: "16px",
                                        letterSpacing: "0.15em",
                                        color: "#F1F5F9",
                                    }}
                                >
                                    SQL LAYER
                                </div>
                                <div
                                    style={{
                                        fontFamily: "DM Mono, monospace",
                                        fontSize: "10px",
                                        color: "#64748B",
                                    }}
                                >
                                    MySQL — heart_disease_analysis
                                </div>
                            </div>
                        </div>
                        <div
                            style={{
                                fontFamily: "DM Mono, monospace",
                                fontSize: "11px",
                                color: "#94A3B8",
                                lineHeight: 1.8,
                                marginBottom: "16px",
                            }}
                        >
                            MySQL used for structured data storage, querying,
                            and pre-analysis before Tableau visualization.
                        </div>
                        <div
                            style={{
                                background: "rgba(4,8,15,0.8)",
                                border: "1px solid rgba(46,196,182,0.2)",
                                borderRadius: "8px",
                                padding: "14px",
                                marginBottom: "12px",
                                fontFamily: "DM Mono, monospace",
                                fontSize: "10px",
                                lineHeight: 1.7,
                                overflowX: "auto",
                                whiteSpace: "pre",
                            }}
                        >
                            {sqlSnippet.split("\n").map((line, i) => (
                                <div
                                    key={i}
                                    style={{
                                        color: line.trim().startsWith("--")
                                            ? "#475569"
                                            : /^(SELECT|FROM|GROUP|ORDER|BY|ROUND|SUM|COUNT|CASE|WHEN|THEN|END|AS)/.test(
                                                    line.trim(),
                                                )
                                              ? "#2EC4B6"
                                              : line.includes("'")
                                                ? "#F4A261"
                                                : "#94A3B8",
                                    }}
                                >
                                    {line}
                                </div>
                            ))}
                        </div>
                        <div
                            style={{
                                fontFamily: "DM Mono, monospace",
                                fontSize: "9px",
                                color: "#475569",
                                lineHeight: 1.6,
                            }}
                        >
                            Sample query: diabetic status vs heart disease rate
                            breakdown
                        </div>
                    </div>

                    {/* Tableau Card */}
                    <div
                        className="neon-border-card rounded-xl p-6"
                        data-cursor="card"
                    >
                        <div className="flex items-center gap-3 mb-5">
                            <div
                                style={{
                                    width: "40px",
                                    height: "40px",
                                    borderRadius: "8px",
                                    background: "rgba(244,162,97,0.15)",
                                    border: "1px solid rgba(244,162,97,0.3)",
                                    display: "flex",
                                    alignItems: "center",
                                    justifyContent: "center",
                                    fontSize: "18px",
                                }}
                            >
                                📊
                            </div>
                            <div>
                                <div
                                    style={{
                                        fontFamily: "Bebas Neue, sans-serif",
                                        fontSize: "16px",
                                        letterSpacing: "0.15em",
                                        color: "#F1F5F9",
                                    }}
                                >
                                    TABLEAU
                                </div>
                                <div
                                    style={{
                                        fontFamily: "DM Mono, monospace",
                                        fontSize: "10px",
                                        color: "#64748B",
                                    }}
                                >
                                    heart_disease_analysis.twb
                                </div>
                            </div>
                        </div>
                        <div
                            style={{
                                fontFamily: "DM Mono, monospace",
                                fontSize: "11px",
                                color: "#94A3B8",
                                lineHeight: 1.8,
                                marginBottom: "16px",
                            }}
                        >
                            Three dashboards, 10+ visualizations, and one Story
                            view — summarizing the complete analysis pipeline.
                        </div>
                        <div className="space-y-3">
                            {tablItems.map((d) => (
                                <div
                                    key={d.label}
                                    className="flex items-start gap-3"
                                >
                                    <div
                                        style={{
                                            width: "3px",
                                            height: "40px",
                                            background: d.color,
                                            borderRadius: "2px",
                                            flexShrink: 0,
                                            marginTop: "2px",
                                        }}
                                    />
                                    <div>
                                        <div
                                            style={{
                                                fontFamily:
                                                    "Bebas Neue, sans-serif",
                                                fontSize: "13px",
                                                letterSpacing: "0.1em",
                                                color: d.color,
                                            }}
                                        >
                                            {d.label}
                                        </div>
                                        <div
                                            style={{
                                                fontFamily:
                                                    "DM Mono, monospace",
                                                fontSize: "10px",
                                                color: "#64748B",
                                            }}
                                        >
                                            {d.desc}
                                        </div>
                                    </div>
                                </div>
                            ))}
                        </div>
                        <div className="mt-4 flex gap-2 flex-wrap">
                            <span
                                className="badge badge-amber"
                                style={{ fontSize: "9px" }}
                            >
                                10 Visualizations
                            </span>
                            <span
                                className="badge badge-amber"
                                style={{ fontSize: "9px" }}
                            >
                                3 Dashboards
                            </span>
                            <span
                                className="badge badge-amber"
                                style={{ fontSize: "9px" }}
                            >
                                1 Story
                            </span>
                        </div>
                    </div>
                </div>

                {/* Pipeline Timeline */}
                <div className="glass-card rounded-xl p-8">
                    <div className="section-label mb-6 text-center">
                        Analysis Pipeline
                    </div>
                    <div className="flex flex-wrap items-center justify-center gap-0">
                        {pipelineSteps.map((step, i, arr) => (
                            <div key={step.label} className="flex items-center">
                                <div className="flex flex-col items-center gap-2">
                                    <div
                                        className="pipeline-dot"
                                        style={{
                                            width: "44px",
                                            height: "44px",
                                            borderRadius: "50%",
                                            background: `rgba(${colorToRGB[step.color]},0.15)`,
                                            border: `1px solid ${step.color}50`,
                                            display: "flex",
                                            alignItems: "center",
                                            justifyContent: "center",
                                            fontSize: "18px",
                                            animationDelay: `${i * 0.3}s`,
                                        }}
                                    >
                                        {step.icon}
                                    </div>
                                    <div
                                        style={{
                                            fontFamily: "DM Mono, monospace",
                                            fontSize: "9px",
                                            color: "#64748B",
                                            textAlign: "center",
                                            maxWidth: "60px",
                                            lineHeight: 1.3,
                                        }}
                                    >
                                        {step.label}
                                    </div>
                                </div>
                                {i < arr.length - 1 && (
                                    <div
                                        style={{
                                            width: "30px",
                                            height: "1px",
                                            background: `linear-gradient(90deg, ${step.color}40, ${arr[i + 1].color}40)`,
                                            margin: "0 4px",
                                            marginBottom: "24px",
                                        }}
                                    />
                                )}
                            </div>
                        ))}
                    </div>
                </div>
            </div>
        </section>
    );
}
