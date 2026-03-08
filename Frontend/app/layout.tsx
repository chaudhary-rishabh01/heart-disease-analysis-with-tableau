import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
    title: "Heart Disease Analysis | Smartbridge Research Project",
    description:
        "A cinematic data-driven investigation into cardiovascular disease risk factors across 4,500 patient records. Analyzed by Piyush Chaudhary, Rishabh Chaudhary, Prtyaksh Dahiya, and Rishik Goel.",
    keywords: [
        "heart disease",
        "data analysis",
        "tableau",
        "cardiovascular",
        "health data",
        "smartbridge",
    ],
    openGraph: {
        title: "Heart Disease Analysis — A Data Story",
        description:
            "Every 33 seconds, a heart stops. Explore what the data reveals.",
        type: "website",
    },
};

export default function RootLayout({
    children,
}: {
    children: React.ReactNode;
}) {
    return (
        <html lang="en">
            <head>
                <link rel="preconnect" href="https://fonts.googleapis.com" />
                <link
                    rel="preconnect"
                    href="https://fonts.gstatic.com"
                    crossOrigin="anonymous"
                />
                <link
                    href="https://fonts.googleapis.com/css2?family=Cormorant+Garamond:ital,wght@0,300;0,400;0,500;0,600;0,700;1,300;1,400;1,600;1,700&family=DM+Mono:ital,wght@0,300;0,400;0,500;1,300;1,400&family=Bebas+Neue&display=swap"
                    rel="stylesheet"
                />
            </head>
            <body className="bg-bg-deep text-text-primary antialiased">
                {children}
            </body>
        </html>
    );
}
