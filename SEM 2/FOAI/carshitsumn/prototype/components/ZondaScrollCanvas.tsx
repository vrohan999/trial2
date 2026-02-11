"use client";

import { useEffect, useRef, useCallback } from "react";
import { MotionValue, useMotionValueEvent } from "framer-motion";

interface Props {
    scrollYProgress: MotionValue<number>;
    totalFrames: number;
    imageFolderPath: string;
}

export default function ZondaScrollCanvas({
    scrollYProgress,
    totalFrames,
    imageFolderPath,
}: Props) {
    const canvasRef = useRef<HTMLCanvasElement>(null);
    const imagesRef = useRef<HTMLImageElement[]>([]);
    const loadedCountRef = useRef(0);
    const currentFrameRef = useRef(0);
    const rafRef = useRef<number | null>(null);

    /* ── build filename from index ── */
    const getFrameSrc = useCallback(
        (index: number) => {
            const padded = String(index + 1).padStart(3, "0");
            return `${imageFolderPath}/ffout${padded}.gif`;
        },
        [imageFolderPath]
    );

    /* ── draw a frame ── */
    const drawFrame = useCallback((frameIndex: number) => {
        const canvas = canvasRef.current;
        if (!canvas) return;
        const ctx = canvas.getContext("2d");
        if (!ctx) return;
        const img = imagesRef.current[frameIndex];
        if (!img || !img.complete) return;

        /* object-fit: contain */
        const cw = canvas.width;
        const ch = canvas.height;
        const iw = img.naturalWidth;
        const ih = img.naturalHeight;
        const scale = Math.min(cw / iw, ch / ih);
        const dw = iw * scale;
        const dh = ih * scale;
        const dx = (cw - dw) / 2;
        const dy = (ch - dh) / 2;

        ctx.clearRect(0, 0, cw, ch);
        ctx.drawImage(img, dx, dy, dw, dh);
    }, []);

    /* ── preload all images ── */
    useEffect(() => {
        const imgs: HTMLImageElement[] = [];
        for (let i = 0; i < totalFrames; i++) {
            const img = new Image();
            img.src = getFrameSrc(i);
            img.onload = () => {
                loadedCountRef.current += 1;
                if (loadedCountRef.current === totalFrames) {
                    drawFrame(currentFrameRef.current);
                }
            };
            imgs.push(img);
        }
        imagesRef.current = imgs;
    }, [totalFrames, getFrameSrc, drawFrame]);

    /* ── scale canvas to DPR ── */
    useEffect(() => {
        const canvas = canvasRef.current;
        if (!canvas) return;
        const resize = () => {
            const dpr = window.devicePixelRatio || 1;
            canvas.width = window.innerWidth * dpr;
            canvas.height = window.innerHeight * dpr;
            canvas.style.width = `${window.innerWidth}px`;
            canvas.style.height = `${window.innerHeight}px`;
            const ctx = canvas.getContext("2d");
            if (ctx) ctx.setTransform(1, 0, 0, 1, 0, 0); // reset any prior scale
            drawFrame(currentFrameRef.current);
        };
        resize();
        window.addEventListener("resize", resize);
        return () => window.removeEventListener("resize", resize);
    }, [drawFrame]);

    /* ── map scroll → frame index ── */
    useMotionValueEvent(scrollYProgress, "change", (latest) => {
        const frameIndex = Math.min(
            totalFrames - 1,
            Math.max(0, Math.floor(latest * totalFrames))
        );
        if (frameIndex !== currentFrameRef.current) {
            currentFrameRef.current = frameIndex;
            if (rafRef.current) cancelAnimationFrame(rafRef.current);
            rafRef.current = requestAnimationFrame(() => drawFrame(frameIndex));
        }
    });

    return (
        <canvas
            ref={canvasRef}
            className="absolute inset-0 w-full h-full"
            style={{ zIndex: 0 }}
        />
    );
}
