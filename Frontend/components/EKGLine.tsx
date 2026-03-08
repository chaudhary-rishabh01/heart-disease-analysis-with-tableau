"use client";

export default function EKGLine() {
    const d =
        "M0,40 L80,40 L100,40 L110,38 L115,42 L120,20 L125,65 L130,38 L140,40 L160,40 L240,40 L260,40 L270,38 L275,42 L280,20 L285,65 L290,38 L300,40 L320,40 L400,40 L420,40 L430,38 L435,42 L440,20 L445,65 L450,38 L460,40 L480,40 L560,40 L580,40 L590,38 L595,42 L600,20 L605,65 L610,38 L620,40 L640,40 L720,40 L740,40 L750,38 L755,42 L760,20 L765,65 L770,38 L780,40 L800,40 L880,40 L900,40 L910,38 L915,42 L920,20 L925,65 L930,38 L940,40 L960,40 L1040,40 L1060,40 L1070,38 L1075,42 L1080,20 L1085,65 L1090,38 L1100,40 L1120,40 L1200,40 L1220,40 L1230,38 L1235,42 L1240,20 L1245,65 L1250,38 L1260,40 L1280,40 L1360,40 L1380,40 L1390,38 L1395,42 L1400,20 L1405,65 L1410,38 L1420,40 L1440,40";
    const anim = {
        strokeDasharray: "4000",
        strokeDashoffset: "4000",
        animation: "ekg-draw 3s ease forwards 0.5s",
    };

    return (
        <div
            className="w-full overflow-hidden pointer-events-none"
            style={{ height: "80px" }}
        >
            <svg
                viewBox="0 0 1440 80"
                fill="none"
                xmlns="http://www.w3.org/2000/svg"
                className="w-full h-full"
                preserveAspectRatio="none"
            >
                <defs>
                    <filter id="ekg-glow">
                        <feGaussianBlur stdDeviation="2" result="blur" />
                        <feMerge>
                            <feMergeNode in="blur" />
                            <feMergeNode in="SourceGraphic" />
                        </feMerge>
                    </filter>
                    <linearGradient
                        id="ekg-gradient"
                        x1="0%"
                        y1="0%"
                        x2="100%"
                        y2="0%"
                    >
                        <stop offset="0%" stopColor="#E63946" stopOpacity="0" />
                        <stop
                            offset="20%"
                            stopColor="#E63946"
                            stopOpacity="1"
                        />
                        <stop
                            offset="80%"
                            stopColor="#E63946"
                            stopOpacity="1"
                        />
                        <stop
                            offset="100%"
                            stopColor="#E63946"
                            stopOpacity="0"
                        />
                    </linearGradient>
                </defs>
                <path
                    d={d}
                    stroke="url(#ekg-gradient)"
                    strokeWidth="1.5"
                    fill="none"
                    filter="url(#ekg-glow)"
                    style={anim}
                />
                <path
                    d={d}
                    stroke="rgba(230, 57, 70, 0.15)"
                    strokeWidth="4"
                    fill="none"
                    style={anim}
                />
            </svg>
        </div>
    );
}
