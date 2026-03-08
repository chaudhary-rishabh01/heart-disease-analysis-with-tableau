"use client";
import { useEffect, useRef } from "react";
import {
    PanelGender,
    PanelAge,
    PanelDiabetes,
    PanelSmoking,
    PanelActivity,
    PanelGenHealth,
} from "./StoryCharts";

interface StorySectionProps {
    genderData: any[];
    raceData: any[];
    ageData: any[];
    diabetesData: any[];
    strokeData: any[];
    smokingData: any[];
    activityData: any[];
    genHealthData: any[];
}

const panels = [
    {
        id: "A",
        tag: "Dashboard 1 — Gender & Race",
        title: "Who Is Most at Risk?",
        copy: "Men show a statistically higher prevalence of heart disease. But the data reveals race plays an equally critical role in cardiovascular vulnerability. Certain ethnic groups face disproportionate risk — a finding that demands attention in public health policy.",
        color: "#E63946",
        chartId: "gender",
    },
    {
        id: "B",
        tag: "Dashboard 2 — Age Factor",
        title: "The Age Factor",
        copy: "Risk accelerates sharply after 50. When combined with rising BMI and diabetes, age becomes the most dangerous variable in the dataset. The data shows a near-exponential increase in heart disease prevalence after the 55-59 age bracket.",
        color: "#F4A261",
        chartId: "age",
    },
    {
        id: "C",
        tag: "Dashboard 3 — Diabetes",
        title: "Diabetes: The Hidden Amplifier",
        copy: "Diabetic patients are significantly more likely to also have heart disease. The data reveals diabetes as one of the strongest independent predictors of cardiovascular events — compounding risk across every other variable.",
        color: "#7B61FF",
        chartId: "diabetes",
    },
    {
        id: "D",
        tag: "Dashboard 3 — Lifestyle",
        title: "Smoke, Drink, Risk",
        copy: 'Smoking and alcohol don\'t just correlate — they compound. The data shows a multiplicative effect when both habits are present. The "Both" group shows dramatically higher heart disease rates than either habit alone.',
        color: "#F4A261",
        chartId: "smoking",
    },
    {
        id: "E",
        tag: "Dashboard 1 — Activity",
        title: "Move More, Risk Less",
        copy: "A single lifestyle variable — physical activity — shows one of the strongest protective effects in the entire dataset. Inactive individuals have measurably higher heart disease prevalence across all age groups and demographics.",
        color: "#2EC4B6",
        chartId: "activity",
    },
    {
        id: "F",
        tag: "Dashboard 1 — General Health",
        title: "The General Health Signal",
        copy: 'People who self-rate their health as "Poor" are dramatically more likely to have heart disease. The data validates what patients already feel. The gradient from Poor → Excellent is one of the most striking visualizations in the entire analysis.',
        color: "#E63946",
        chartId: "genhealth",
    },
];

const colorToRGB: Record<string, string> = {
    "#E63946": "230,57,70",
    "#F4A261": "244,162,97",
    "#7B61FF": "123,97,255",
    "#2EC4B6": "46,196,182",
};

export default function StorySection({
    genderData,
    raceData,
    ageData,
    diabetesData,
    strokeData,
    smokingData,
    activityData,
    genHealthData,
}: StorySectionProps) {
    const panelRefs = useRef<(HTMLDivElement | null)[]>([]);

    useEffect(() => {
        const observer = new IntersectionObserver(
            (entries) => {
                entries.forEach((entry) => {
                    if (entry.isIntersecting) {
                        entry.target.classList.add("reveal-visible");
                        entry.target.classList.remove("reveal-hidden");
                    }
                });
            },
            { threshold: 0.15, rootMargin: "0px 0px -50px 0px" },
        );
        panelRefs.current.forEach((p) => {
            if (p) observer.observe(p);
        });
        return () => observer.disconnect();
    }, []);

    const getChart = (chartId: string) => {
        switch (chartId) {
            case "gender":
                return (
                    <PanelGender genderData={genderData} raceData={raceData} />
                );
            case "age":
                return <PanelAge ageData={ageData} />;
            case "diabetes":
                return (
                    <PanelDiabetes
                        diabetesData={diabetesData}
                        strokeData={strokeData}
                    />
                );
            case "smoking":
                return <PanelSmoking smokingData={smokingData} />;
            case "activity":
                return <PanelActivity activityData={activityData} />;
            case "genhealth":
                return <PanelGenHealth genHealthData={genHealthData} />;
            default:
                return null;
        }
    };

    return (
        <section
            id="story"
            className="py-24 px-6"
            style={{
                background:
                    "linear-gradient(180deg, #04080F 0%, #070E1C 50%, #04080F 100%)",
            }}
        >
            <div className="max-w-7xl mx-auto">
                <div className="text-center mb-20">
                    <div className="section-label mb-4">The Data Story</div>
                    <h2
                        style={{
                            fontFamily: "Cormorant Garamond, serif",
                            fontSize: "clamp(2rem, 5vw, 4rem)",
                            fontWeight: 700,
                            color: "#F1F5F9",
                            marginBottom: "16px",
                        }}
                    >
                        Six Panels of Discovery
                    </h2>
                    <p
                        style={{
                            fontFamily: "DM Mono, monospace",
                            fontSize: "13px",
                            color: "#64748B",
                            maxWidth: "500px",
                            margin: "0 auto",
                            lineHeight: 1.7,
                        }}
                    >
                        Each scroll panel mirrors an actual Tableau dashboard
                        visualization — recreated as an interactive chart driven
                        by real patient data.
                    </p>
                </div>

                <div className="space-y-32">
                    {panels.map((panel, idx) => (
                        <div
                            key={panel.id}
                            ref={(el) => {
                                panelRefs.current[idx] = el;
                            }}
                            className={`reveal-hidden grid grid-cols-1 lg:grid-cols-2 gap-12 items-center ${idx % 2 === 1 ? "lg:grid-flow-dense" : ""}`}
                        >
                            <div
                                className={
                                    idx % 2 === 1 ? "lg:col-start-2" : ""
                                }
                            >
                                <div
                                    className="badge badge-red mb-6"
                                    style={{
                                        background: `rgba(${colorToRGB[panel.color]},0.12)`,
                                        borderColor: `${panel.color}55`,
                                        color: panel.color,
                                    }}
                                >
                                    <span>●</span> {panel.tag}
                                </div>
                                <h3
                                    style={{
                                        fontFamily: "Cormorant Garamond, serif",
                                        fontSize: "clamp(2rem, 4vw, 3.5rem)",
                                        fontWeight: 700,
                                        color: "#F1F5F9",
                                        lineHeight: 1.1,
                                        marginBottom: "20px",
                                    }}
                                >
                                    {panel.title}
                                </h3>
                                <p
                                    style={{
                                        fontFamily: "DM Mono, monospace",
                                        fontSize: "13px",
                                        color: "#94A3B8",
                                        lineHeight: 1.9,
                                        marginBottom: "24px",
                                    }}
                                >
                                    {panel.copy}
                                </p>
                                <div
                                    style={{
                                        width: "60px",
                                        height: "2px",
                                        background: panel.color,
                                        borderRadius: "1px",
                                    }}
                                />
                            </div>
                            <div
                                className={
                                    idx % 2 === 1
                                        ? "lg:col-start-1 lg:row-start-1"
                                        : ""
                                }
                            >
                                {getChart(panel.chartId)}
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
}
