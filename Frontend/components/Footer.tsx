"use client";

export default function Footer() {
    return (
        <footer className="footer-hero relative overflow-hidden py-24 px-6">
            <div
                className="absolute inset-0 pointer-events-none"
                style={{
                    background:
                        "radial-gradient(ellipse 60% 50% at 50% 0%, rgba(230,57,70,0.12) 0%, transparent 70%)",
                }}
            />

            <div className="max-w-5xl mx-auto text-center relative z-10">
                <div className="heartbeat-icon text-5xl mb-8 block">❤</div>

                <blockquote
                    style={{
                        fontFamily: "Cormorant Garamond, serif",
                        fontSize: "clamp(1.8rem, 4vw, 3rem)",
                        fontWeight: 600,
                        fontStyle: "italic",
                        color: "#F1F5F9",
                        lineHeight: 1.3,
                        maxWidth: "700px",
                        margin: "0 auto 40px",
                    }}
                >
                    "The data doesn't lie. Prevention begins with
                    understanding."
                </blockquote>

                <div
                    style={{
                        width: "60px",
                        height: "1px",
                        background:
                            "linear-gradient(90deg, transparent, #E63946, transparent)",
                        margin: "0 auto 40px",
                    }}
                />

                <div
                    style={{
                        fontFamily: "Cormorant Garamond, serif",
                        fontSize: "20px",
                        color: "#94A3B8",
                        marginBottom: "8px",
                        fontStyle: "italic",
                    }}
                >
                    Piyush Chaudhary · Rishabh Chaudhary{" "}
                    <span
                        className="badge badge-red"
                        style={{
                            display: "inline-flex",
                            verticalAlign: "middle",
                            fontSize: "10px",
                        }}
                    >
                        Team Lead
                    </span>{" "}
                    · Prtyaksh Dahiya · Rishik Goel
                </div>

                <div
                    style={{
                        fontFamily: "DM Mono, monospace",
                        fontSize: "11px",
                        color: "#475569",
                        letterSpacing: "0.1em",
                        textTransform: "uppercase",
                        marginBottom: "40px",
                    }}
                >
                    Smartbridge Project — Heart Disease Analysis Using Tableau ·
                    2024
                </div>

                <div className="flex flex-wrap items-center justify-center gap-6">
                    {[
                        { label: "GitHub", href: "#" },
                        { label: "Dataset Source", href: "#" },
                        { label: "Tableau Public", href: "#" },
                        { label: "Project PDF", href: "#" },
                    ].map((link) => (
                        <a
                            key={link.label}
                            href={link.href}
                            style={{
                                fontFamily: "DM Mono, monospace",
                                fontSize: "11px",
                                color: "#64748B",
                                textDecoration: "none",
                                letterSpacing: "0.08em",
                                display: "flex",
                                alignItems: "center",
                                gap: "6px",
                                cursor: "none",
                                transition: "color 0.3s",
                            }}
                            onMouseEnter={(e) =>
                                (e.currentTarget.style.color = "#E63946")
                            }
                            onMouseLeave={(e) =>
                                (e.currentTarget.style.color = "#64748B")
                            }
                        >
                            <span style={{ fontSize: "6px", color: "#E63946" }}>
                                ●
                            </span>
                            {link.label}
                        </a>
                    ))}
                </div>

                <div
                    style={{
                        fontFamily: "DM Mono, monospace",
                        fontSize: "10px",
                        color: "#334155",
                        marginTop: "48px",
                        borderTop: "1px solid rgba(255,255,255,0.04)",
                        paddingTop: "24px",
                    }}
                >
                    Built with Next.js · GSAP · Recharts · Tailwind CSS · Real
                    CSV Data
                </div>
            </div>
        </footer>
    );
}
