"use client";
import { useEffect, useRef, useState } from "react";

export default function NavBar() {
    const [scrolled, setScrolled] = useState(false);
    const [menuOpen, setMenuOpen] = useState(false);

    useEffect(() => {
        const onScroll = () => setScrolled(window.scrollY > 60);
        window.addEventListener("scroll", onScroll, { passive: true });
        return () => window.removeEventListener("scroll", onScroll);
    }, []);

    const navItems = [
        { label: "The Story", href: "/#story" },
        { label: "Insights", href: "/insights" },
        { label: "Dashboard", href: "/dashboard" },
        { label: "About", href: "/about" },
    ];

    return (
        <nav
            className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${scrolled ? "py-3" : "py-6"}`}
            style={{
                background: scrolled ? "rgba(4, 8, 15, 0.92)" : "transparent",
                backdropFilter: scrolled ? "blur(20px)" : "none",
                borderBottom: scrolled
                    ? "1px solid rgba(230, 57, 70, 0.15)"
                    : "none",
            }}
        >
            <div className="max-w-7xl mx-auto px-6 flex items-center justify-between">
                <a href="/" className="flex items-center gap-3 no-underline">
                    <span className="heartbeat-icon text-2xl">❤</span>
                    <div>
                        <div
                            style={{
                                fontFamily: "Bebas Neue, sans-serif",
                                fontSize: "16px",
                                letterSpacing: "0.15em",
                                color: "#F1F5F9",
                            }}
                        >
                            CARDIAC ANALYSIS
                        </div>
                        <div
                            style={{
                                fontFamily: "DM Mono, monospace",
                                fontSize: "10px",
                                color: "#64748B",
                                letterSpacing: "0.05em",
                            }}
                        >
                            SMARTBRIDGE · 2024
                        </div>
                    </div>
                </a>

                <div className="hidden md:flex items-center gap-8">
                    {navItems.map((item) => (
                        <a
                            key={item.label}
                            href={item.href}
                            style={{
                                fontFamily: "DM Mono, monospace",
                                fontSize: "11px",
                                letterSpacing: "0.1em",
                                textTransform: "uppercase",
                                color: "#64748B",
                                background: "none",
                                border: "none",
                                padding: "6px 0",
                                transition: "color 0.3s",
                                textDecoration: "none",
                                cursor: "none",
                            }}
                            onMouseEnter={(e) =>
                                (e.currentTarget.style.color = "#F1F5F9")
                            }
                            onMouseLeave={(e) =>
                                (e.currentTarget.style.color = "#64748B")
                            }
                        >
                            {item.label}
                        </a>
                    ))}
                    <a
                        href="/dashboard"
                        className="magnetic-btn"
                        style={{ padding: "8px 20px", cursor: "none" }}
                    >
                        <span className="relative z-10">Explore →</span>
                    </a>
                </div>

                <button
                    className="md:hidden flex flex-col gap-1.5 p-2"
                    onClick={() => setMenuOpen(!menuOpen)}
                    style={{
                        cursor: "none",
                        background: "none",
                        border: "none",
                    }}
                >
                    {[0, 1, 2].map((n) => (
                        <span
                            key={n}
                            style={{
                                display: "block",
                                width: "24px",
                                height: "1.5px",
                                background: "#E63946",
                                transition: "all 0.3s",
                                opacity: n === 1 && menuOpen ? 0 : 1,
                                transform:
                                    n === 0 && menuOpen
                                        ? "rotate(45deg) translateY(5px)"
                                        : n === 2 && menuOpen
                                          ? "rotate(-45deg) translateY(-5px)"
                                          : "none",
                            }}
                        />
                    ))}
                </button>
            </div>

            {menuOpen && (
                <div className="md:hidden glass-card mt-2 mx-4 rounded-lg overflow-hidden">
                    {navItems.map((item) => (
                        <a
                            key={item.label}
                            href={item.href}
                            onClick={() => setMenuOpen(false)}
                            className="block px-6 py-4 text-sm border-b border-white/5"
                            style={{
                                fontFamily: "DM Mono, monospace",
                                color: "#64748B",
                                textDecoration: "none",
                                fontSize: "12px",
                                letterSpacing: "0.1em",
                            }}
                        >
                            {item.label}
                        </a>
                    ))}
                </div>
            )}
        </nav>
    );
}
