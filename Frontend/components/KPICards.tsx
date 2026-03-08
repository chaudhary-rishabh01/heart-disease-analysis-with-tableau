"use client";

interface KPICardsProps {
    total: number;
    hdRate: number;
    avgBMI: number;
    activeRate: number;
    hdCount: number;
}

export default function KPICards({
    total,
    hdRate,
    avgBMI,
    activeRate,
    hdCount,
}: KPICardsProps) {
    const cards = [
        {
            value: total.toLocaleString(),
            label: "Total Filtered Records",
            sublabel: "Patient records",
            color: "#E63946",
            glowClass: "glass-card-red",
            icon: "📊",
        },
        {
            value: hdRate + "%",
            label: "Heart Disease Prevalence",
            sublabel: `${hdCount.toLocaleString()} cases`,
            color: "#E63946",
            glowClass: "glass-card-red stat-card-red",
            icon: "❤",
        },
        {
            value: avgBMI.toString(),
            label: "Average BMI",
            sublabel:
                avgBMI < 25
                    ? "Normal range"
                    : avgBMI < 30
                      ? "Overweight"
                      : "Obese",
            color: "#F4A261",
            glowClass: "glass-card-amber",
            icon: "⚖",
        },
        {
            value: activeRate + "%",
            label: "Physically Active",
            sublabel: "Reporting activity",
            color: "#2EC4B6",
            glowClass: "glass-card-teal stat-card-teal",
            icon: "🏃",
        },
    ];
    const rgbMap: Record<string, string> = {
        "#E63946": "230,57,70",
        "#F4A261": "244,162,97",
        "#2EC4B6": "46,196,182",
        "#7B61FF": "123,97,255",
    };

    return (
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
            {cards.map((card, i) => (
                <div
                    key={i}
                    className={`${card.glowClass} rounded-xl p-5 cursor-none`}
                    data-cursor="card"
                >
                    <div className="flex items-start justify-between mb-3">
                        <span style={{ fontSize: "20px" }}>{card.icon}</span>
                        <div
                            className="badge"
                            style={{
                                background: `rgba(${rgbMap[card.color]},0.12)`,
                                borderColor: card.color + "40",
                                color: card.color,
                                fontSize: "9px",
                            }}
                        >
                            LIVE
                        </div>
                    </div>
                    <div
                        className="kpi-number"
                        style={{
                            fontSize: "clamp(1.8rem, 4vw, 2.8rem)",
                            color: card.color,
                        }}
                    >
                        {card.value}
                    </div>
                    <div
                        style={{
                            fontFamily: "Bebas Neue, sans-serif",
                            fontSize: "12px",
                            letterSpacing: "0.1em",
                            color: "#F1F5F9",
                            marginTop: "4px",
                            marginBottom: "4px",
                        }}
                    >
                        {card.label}
                    </div>
                    <div
                        style={{
                            fontFamily: "DM Mono, monospace",
                            fontSize: "10px",
                            color: "#64748B",
                        }}
                    >
                        {card.sublabel}
                    </div>
                </div>
            ))}
        </div>
    );
}
