"use client";
import { useEffect, useRef } from "react";

const insights = [
    {
        icon: "🔴",
        number: "01",
        title: "Age is the Strongest Predictor",
        body: "Heart disease risk increases dramatically with age, spiking after 50. Patients aged 70+ show over 3× higher prevalence compared to those under 40.",
        color: "#E63946",
        borderClass: "insight-border-red",
    },
    {
        icon: "🚬",
        number: "02",
        title: "Smoking + Alcohol = Compounded Risk",
        body: "The combination of smoking and alcohol consumption compounds cardiovascular risk multiplicatively, not merely additively.",
        color: "#F4A261",
        borderClass: "insight-border-amber",
    },
    {
        icon: "💉",
        number: "03",
        title: "Diabetes: A Powerful Amplifier",
        body: "Diabetes significantly increases stroke and heart disease risk. Diabetic patients are markedly more likely to develop heart disease across all age groups.",
        color: "#7B61FF",
        borderClass: "insight-border-violet",
    },
    {
        icon: "🏃",
        number: "04",
        title: "Activity as a Shield",
        body: "Lack of physical activity is strongly associated with higher heart disease prevalence. Regular activity shows one of the strongest protective effects in the dataset.",
        color: "#2EC4B6",
        borderClass: "insight-border-teal",
    },
    {
        icon: "🏥",
        number: "05",
        title: '"Poor" Health Strongly Predicts HD',
        body: 'Self-rated general health is a powerful predictor. Those rating health as "Poor" show dramatically elevated heart disease rates — the data validates what patients feel.',
        color: "#E63946",
        borderClass: "insight-border-red",
    },
];

export default function InsightsSection() {
    const cardsRef = useRef<(HTMLDivElement | null)[]>([]);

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
            { threshold: 0.1, rootMargin: "0px 0px -50px 0px" },
        );
        cardsRef.current.forEach((card) => {
            if (card) observer.observe(card);
        });
        return () => observer.disconnect();
    }, []);

    return (
        <section
            id="insights"
            className="py-24 px-6"
            style={{ background: "linear-gradient(180deg, #04080F, #070E1C)" }}
        >
            <div className="max-w-7xl mx-auto">
                <div className="text-center mb-16">
                    <div className="section-label mb-4">Key Findings</div>
                    <h2
                        style={{
                            fontFamily: "Cormorant Garamond, serif",
                            fontSize: "clamp(2rem, 5vw, 3.5rem)",
                            fontWeight: 700,
                            color: "#F1F5F9",
                            marginBottom: "16px",
                        }}
                    >
                        What the Data Told Us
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
                        Five critical insights extracted from 4,500 patient
                        records and validated across multiple analytical
                        dimensions.
                    </p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                    {insights.map((insight, i) => (
                        <div
                            key={i}
                            ref={(el) => {
                                cardsRef.current[i] = el;
                            }}
                            className={`glass-card ${insight.borderClass} rounded-xl p-6`}
                            data-cursor="card"
                            style={{
                                opacity: 0,
                                transform: "translateY(40px)",
                                transition: `opacity 0.7s ease ${i * 0.1}s, transform 0.7s cubic-bezier(0.25,0.46,0.45,0.94) ${i * 0.1}s`,
                                paddingLeft: "24px",
                            }}
                        >
                            <div
                                style={{
                                    fontFamily: "Bebas Neue, sans-serif",
                                    fontSize: "64px",
                                    lineHeight: 1,
                                    color: `${insight.color}15`,
                                    marginBottom: "-16px",
                                    letterSpacing: "0.05em",
                                }}
                            >
                                {insight.number}
                            </div>
                            <div className="flex items-start gap-3 mb-4">
                                <span
                                    style={{
                                        fontSize: "24px",
                                        marginTop: "2px",
                                    }}
                                >
                                    {insight.icon}
                                </span>
                                <h3
                                    style={{
                                        fontFamily: "Cormorant Garamond, serif",
                                        fontSize: "22px",
                                        fontWeight: 700,
                                        color: "#F1F5F9",
                                        lineHeight: 1.2,
                                    }}
                                >
                                    {insight.title}
                                </h3>
                            </div>
                            <p
                                style={{
                                    fontFamily: "DM Mono, monospace",
                                    fontSize: "12px",
                                    color: "#94A3B8",
                                    lineHeight: 1.8,
                                }}
                            >
                                {insight.body}
                            </p>
                            <div
                                style={{
                                    width: "8px",
                                    height: "8px",
                                    borderRadius: "50%",
                                    background: insight.color,
                                    boxShadow: `0 0 12px ${insight.color}`,
                                    marginTop: "20px",
                                }}
                            />
                        </div>
                    ))}

                    {/* Wide summary card */}
                    <div
                        className="glass-card-red rounded-xl p-6 md:col-span-2 lg:col-span-3"
                        ref={(el) => {
                            cardsRef.current[5] = el;
                        }}
                        style={{
                            opacity: 0,
                            transform: "translateY(40px)",
                            transition:
                                "opacity 0.7s ease 0.5s, transform 0.7s cubic-bezier(0.25,0.46,0.45,0.94) 0.5s",
                        }}
                    >
                        <div className="flex flex-col lg:flex-row items-center justify-between gap-8">
                            <div>
                                <div className="section-label mb-2">
                                    Overall Finding
                                </div>
                                <p
                                    style={{
                                        fontFamily: "Cormorant Garamond, serif",
                                        fontSize: "clamp(1.4rem, 3vw, 2.2rem)",
                                        fontWeight: 600,
                                        fontStyle: "italic",
                                        color: "#F1F5F9",
                                        maxWidth: "600px",
                                        lineHeight: 1.4,
                                    }}
                                >
                                    "Heart disease is not random — it follows
                                    patterns. Age, diabetes, inactivity, and
                                    poor general health create a compounding
                                    cascade of cardiovascular risk."
                                </p>
                            </div>
                            <div className="flex flex-col gap-4 min-w-[180px]">
                                {[
                                    {
                                        label: "Risk Factor Variables",
                                        value: "13",
                                        color: "#E63946",
                                    },
                                    {
                                        label: "Patient Records",
                                        value: "4,501",
                                        color: "#2EC4B6",
                                    },
                                    {
                                        label: "Tableau Visualizations",
                                        value: "10+",
                                        color: "#F4A261",
                                    },
                                ].map((stat) => (
                                    <div
                                        key={stat.label}
                                        className="text-center glass-card rounded-lg p-4"
                                    >
                                        <div
                                            className="kpi-number"
                                            style={{
                                                fontSize: "36px",
                                                color: stat.color,
                                            }}
                                        >
                                            {stat.value}
                                        </div>
                                        <div
                                            style={{
                                                fontFamily:
                                                    "DM Mono, monospace",
                                                fontSize: "10px",
                                                color: "#64748B",
                                            }}
                                        >
                                            {stat.label}
                                        </div>
                                    </div>
                                ))}
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
}
