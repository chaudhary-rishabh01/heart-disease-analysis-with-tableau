"use client";
import { useEffect, useRef } from "react";

export default function CustomCursor() {
    const dotRef = useRef<HTMLDivElement>(null);
    const ringRef = useRef<HTMLDivElement>(null);

    useEffect(() => {
        const dot = dotRef.current;
        const ring = ringRef.current;
        if (!dot || !ring) return;

        let mouseX = 0,
            mouseY = 0,
            ringX = 0,
            ringY = 0;
        let rafId: number;

        const onMouseMove = (e: MouseEvent) => {
            mouseX = e.clientX;
            mouseY = e.clientY;
            dot.style.left = mouseX + "px";
            dot.style.top = mouseY + "px";
        };

        const animateRing = () => {
            ringX += (mouseX - ringX) * 0.12;
            ringY += (mouseY - ringY) * 0.12;
            ring.style.left = ringX + "px";
            ring.style.top = ringY + "px";
            rafId = requestAnimationFrame(animateRing);
        };

        const onMouseEnterCard = () => ring.classList.add("hover-card");
        const onMouseLeaveCard = () => ring.classList.remove("hover-card");
        const onMouseEnterChart = () => ring.classList.add("hover-chart");
        const onMouseLeaveChart = () => ring.classList.remove("hover-chart");

        document.addEventListener("mousemove", onMouseMove);
        rafId = requestAnimationFrame(animateRing);

        document.querySelectorAll('[data-cursor="card"]').forEach((el) => {
            el.addEventListener("mouseenter", onMouseEnterCard);
            el.addEventListener("mouseleave", onMouseLeaveCard);
        });
        document.querySelectorAll('[data-cursor="chart"]').forEach((el) => {
            el.addEventListener("mouseenter", onMouseEnterChart);
            el.addEventListener("mouseleave", onMouseLeaveChart);
        });

        return () => {
            document.removeEventListener("mousemove", onMouseMove);
            cancelAnimationFrame(rafId);
        };
    }, []);

    return (
        <>
            <div ref={dotRef} className="cursor-dot" />
            <div ref={ringRef} className="cursor-ring" />
        </>
    );
}
