"use client";
import { useEffect, useRef } from "react";
import EKGLine from "./EKGLine";

interface HeroProps {
    totalRecords: number;
    hdRate: number;
}

export default function Hero({ totalRecords, hdRate }: HeroProps) {
    const titleRef = useRef<HTMLHeadingElement>(null);

    useEffect(() => {
        const title = titleRef.current;
        if (title) {
            const text = title.getAttribute("data-text") || "";
            title.innerHTML = "";
            text.split("").forEach((char, i) => {
                const span = document.createElement("span");
                span.style.cssText = `display:inline-block;opacity:0;transform:translateY(80px) rotateX(-90deg);animation:char-reveal 0.6s cubic-bezier(0.34,1.56,0.64,1) forwards;animation-delay:${i * 0.03}s;`;
                span.textContent = char === " " ? "\u00A0" : char;
                title.appendChild(span);
            });
        }
        const style = document.createElement("style");
        style.textContent = `@keyframes char-reveal { to { opacity:1; transform:translateY(0) rotateX(0deg); } }`;
        document.head.appendChild(style);
        return () => style.remove();
    }, []);

    const statBadges = [
        {
            value: `~${totalRecords.toLocaleString()}`,
            label: "Records Analyzed",
            color: "red",
            delay: "0.8s",
        },
        { value: "13", label: "Risk Variables", color: "teal", delay: "1s" },
        {
            value: "3",
            label: "Interactive Dashboards",
            color: "amber",
            delay: "1.2s",
        },
        {
            value: `${hdRate}%`,
            label: "Heart Disease Rate",
            color: "violet",
            delay: "1.4s",
        },
    ];

    const colorMap: Record<string, string> = {
        red: "#E63946",
        teal: "#2EC4B6",
        amber: "#F4A261",
        violet: "#7B61FF",
    };

    return (
        <section
            className="relative min-h-screen flex flex-col items-center justify-center overflow-hidden medical-grid noise-overlay"
            style={{
                background:
                    "radial-gradient(ellipse 80% 60% at 50% 40%, rgba(230,57,70,0.08) 0%, #04080F 70%)",
            }}
        >
            {/* Particles */}
            <div className="absolute inset-0 pointer-events-none overflow-hidden">
                {Array.from({ length: 20 }).map((_, i) => (
                    <div
                        key={i}
                        className="absolute rounded-full"
                        style={{
                            width: Math.random() * 4 + 1,
                            height: Math.random() * 4 + 1,
                            left: `${Math.random() * 100}%`,
                            top: `${Math.random() * 100}%`,
                            background:
                                i % 3 === 0
                                    ? "#E63946"
                                    : i % 3 === 1
                                      ? "#2EC4B6"
                                      : "#7B61FF",
                            opacity: Math.random() * 0.4 + 0.1,
                            animation: `float-badge ${4 + Math.random() * 4}s ease-in-out infinite`,
                            animationDelay: `${Math.random() * 4}s`,
                        }}
                    />
                ))}
            </div>

            {/* Vignette */}
            <div
                className="absolute inset-0 pointer-events-none"
                style={{
                    background:
                        "radial-gradient(ellipse at center, transparent 40%, rgba(4,8,15,0.7) 100%)",
                }}
            />

            <div className="relative z-10 max-w-7xl mx-auto px-6 text-center">
                <div
                    className="section-label mb-8 inline-flex items-center gap-3"
                    style={{
                        opacity: 0,
                        animation: "char-reveal 0.6s ease forwards 0.3s",
                        transform: "translateY(20px)",
                    }}
                >
                    <span
                        style={{
                            width: 32,
                            height: 1,
                            background: "#E63946",
                            display: "inline-block",
                        }}
                    />
                    Smartbridge Research · Heart Disease Analysis
                    <span
                        style={{
                            width: 32,
                            height: 1,
                            background: "#E63946",
                            display: "inline-block",
                        }}
                    />
                </div>

                <h1
                    ref={titleRef}
                    data-text="Every 33 seconds, a heart stops."
                    className="mb-6"
                    style={{
                        fontFamily: "Cormorant Garamond, serif",
                        fontSize: "clamp(2.5rem, 7vw, 6rem)",
                        fontWeight: 700,
                        lineHeight: 1.1,
                        color: "#F1F5F9",
                        perspective: "1000px",
                    }}
                >
                    Every 33 seconds, a heart stops.
                </h1>

                <p
                    className="mx-auto mb-12 text-text-muted"
                    style={{
                        fontFamily: "DM Mono, monospace",
                        fontSize: "clamp(0.8rem, 1.5vw, 1.1rem)",
                        lineHeight: 1.8,
                        maxWidth: "640px",
                        opacity: 0,
                        animation: "char-reveal 0.8s ease forwards 1.2s",
                    }}
                >
                    A data-driven investigation into the lifestyle factors
                    behind cardiovascular disease — across{" "}
                    <span style={{ color: "#E63946" }}>4,500 lives</span>. From
                    smoking and diabetes to physical activity and age — every
                    variable tells a story.
                </p>

                <div
                    style={{
                        opacity: 0,
                        animation: "char-reveal 0.6s ease forwards 1.6s",
                    }}
                    className="mb-16"
                >
                    <a
                        href="#story"
                        className="magnetic-btn inline-flex cursor-none"
                        style={{
                            gap: "10px",
                            padding: "16px 40px",
                            fontSize: "13px",
                        }}
                    >
                        <span className="relative z-10 flex items-center gap-2">
                            Begin the Story{" "}
                            <span style={{ fontSize: "18px" }}>↓</span>
                        </span>
                    </a>
                </div>

                <div className="flex flex-wrap justify-center gap-4 mb-8">
                    {statBadges.map((badge, i) => (
                        <div
                            key={i}
                            className="hero-badge rounded-lg px-5 py-3 text-center"
                            style={{
                                opacity: 0,
                                animation: `char-reveal 0.6s ease forwards ${badge.delay}`,
                                animationDelay: `calc(1.8s + ${i * 0.15}s)`,
                                minWidth: "140px",
                            }}
                        >
                            <div
                                style={{
                                    fontFamily: "Cormorant Garamond, serif",
                                    fontSize: "28px",
                                    fontWeight: 700,
                                    color: colorMap[badge.color],
                                    lineHeight: 1,
                                    marginBottom: "4px",
                                }}
                            >
                                {badge.value}
                            </div>
                            <div
                                style={{
                                    fontFamily: "DM Mono, monospace",
                                    fontSize: "10px",
                                    color: "#64748B",
                                    letterSpacing: "0.08em",
                                }}
                            >
                                {badge.label}
                            </div>
                        </div>
                    ))}
                </div>
            </div>

            <div className="absolute bottom-20 left-0 right-0">
                <EKGLine />
            </div>
            <div
                className="absolute bottom-8 right-8"
                style={{
                    fontFamily: "DM Mono, monospace",
                    fontSize: "11px",
                    color: "#64748B",
                }}
            >
                Piyush · Rishabh (TL) · Prtyaksh · Rishik
            </div>
            <div
                className="absolute bottom-8 left-1/2 -translate-x-1/2 scroll-indicator flex flex-col items-center gap-2"
                style={{ color: "#64748B" }}
            >
                <span
                    style={{
                        fontFamily: "DM Mono, monospace",
                        fontSize: "10px",
                        letterSpacing: "0.15em",
                        textTransform: "uppercase",
                    }}
                >
                    Scroll
                </span>
                <div
                    style={{
                        width: "1px",
                        height: "40px",
                        background:
                            "linear-gradient(to bottom, #64748B, transparent)",
                    }}
                />
            </div>
        </section>
    );
}
