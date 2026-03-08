/** @type {import('tailwindcss').Config} */
module.exports = {
    content: [
        "./pages/**/*.{js,ts,jsx,tsx,mdx}",
        "./components/**/*.{js,ts,jsx,tsx,mdx}",
        "./app/**/*.{js,ts,jsx,tsx,mdx}",
    ],
    theme: {
        extend: {
            colors: {
                "bg-deep": "#04080F",
                "bg-surface": "#0B1120",
                "accent-red": "#E63946",
                "accent-teal": "#2EC4B6",
                "accent-amber": "#F4A261",
                "accent-violet": "#7B61FF",
                "text-primary": "#F1F5F9",
                "text-muted": "#64748B",
            },
            fontFamily: {
                cormorant: ["Cormorant Garamond", "serif"],
                mono: ["DM Mono", "monospace"],
                bebas: ["Bebas Neue", "sans-serif"],
            },
            animation: {
                "pulse-red":
                    "pulse-red 2s cubic-bezier(0.4, 0, 0.6, 1) infinite",
                heartbeat: "heartbeat 1.5s ease-in-out infinite",
                float: "float 6s ease-in-out infinite",
                "glow-pulse": "glow-pulse 2s ease-in-out infinite",
            },
            keyframes: {
                "pulse-red": {
                    "0%, 100%": { boxShadow: "0 0 0 0 rgba(230, 57, 70, 0.4)" },
                    "70%": { boxShadow: "0 0 0 15px rgba(230, 57, 70, 0)" },
                },
                heartbeat: {
                    "0%, 100%": {
                        transform: "scale(1)",
                        filter: "brightness(1)",
                    },
                    "14%": {
                        transform: "scale(1.3)",
                        filter: "brightness(1.3)",
                    },
                    "28%": { transform: "scale(1)", filter: "brightness(1)" },
                    "42%": {
                        transform: "scale(1.15)",
                        filter: "brightness(1.15)",
                    },
                    "70%": { transform: "scale(1)", filter: "brightness(1)" },
                },
                float: {
                    "0%, 100%": { transform: "translateY(0px)" },
                    "50%": { transform: "translateY(-20px)" },
                },
                "glow-pulse": {
                    "0%, 100%": { opacity: "0.6" },
                    "50%": { opacity: "1" },
                },
            },
        },
    },
    plugins: [],
};
