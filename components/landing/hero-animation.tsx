"use client";

import { useEffect, useRef } from "react";
import { motion } from "framer-motion";

// ─── Animated Finance Canvas ───────────────────────────────────────────────
// Draws: flowing candlestick chart, rising line, animated particles, floating metrics
type Particle = {
    x: number;
    y: number;
    vx: number;
    vy: number;
    size: number;
    life: number;
    maxLife: number;
    opacity: number;
};

type Bar = {
    x: number;
    open: number;
    close: number;
    high: number;
    low: number;
};

function FinanceCanvas() {
    const canvasRef = useRef<HTMLCanvasElement>(null);
    const frameRef = useRef<number>(0);
    const timeRef = useRef<number>(0);
    const particlesRef = useRef<Particle[]>([]);

    useEffect(() => {
        const canvas = canvasRef.current;
        if (!canvas) return;
        const ctx = canvas.getContext("2d")!;

        const resize = () => {
            canvas.width = canvas.offsetWidth * window.devicePixelRatio;
            canvas.height = canvas.offsetHeight * window.devicePixelRatio;
            ctx.scale(window.devicePixelRatio, window.devicePixelRatio);
        };
        resize();
        window.addEventListener("resize", resize);

        const W = () => canvas.offsetWidth;
        const H = () => canvas.offsetHeight;

        // Generate smooth price data
        const generatePriceData = (points: number, baseY: number, amplitude: number) => {
            const data: number[] = [];
            let current = baseY;
            for (let i = 0; i < points; i++) {
                current += (Math.random() - 0.44) * amplitude; // Slightly upward bias
                current = Math.max(baseY - amplitude * 3, Math.min(baseY + amplitude * 3, current));
                data.push(current);
            }
            return data;
        };

        const PRICE_POINTS = 80;
        let priceData: number[] = [];
        let candleOffset = 0;

        const initPrices = () => {
            priceData = generatePriceData(PRICE_POINTS + 40, H() * 0.55, H() * 0.06);
        };
        initPrices();

        // Spawn particles
        const spawnParticle = (x: number, y: number) => {
            particlesRef.current.push({
                x,
                y,
                vx: (Math.random() - 0.5) * 1.5,
                vy: -(Math.random() * 1.5 + 0.5),
                size: Math.random() * 2.5 + 0.5,
                life: 0,
                maxLife: 60 + Math.random() * 60,
                opacity: Math.random() * 0.5 + 0.3,
            });
        };

        // Draw flowing price line
        const drawPriceLine = (t: number) => {
            const w = W();
            const h = H();
            const offset = (t * 0.4) % 1;
            const step = w / (PRICE_POINTS - 1);

            // Shadow glow
            ctx.shadowColor = "rgba(228,242,34,0.4)";
            ctx.shadowBlur = 12;

            // Main line
            ctx.beginPath();
            ctx.strokeStyle = "#E4F222";
            ctx.lineWidth = 2;
            for (let i = 0; i < PRICE_POINTS; i++) {
                const x = i * step - offset * step;
                const dataIndex = (i + Math.floor(t * 0.4)) % priceData.length;
                const y = priceData[dataIndex] ?? h * 0.55;
                if (i === 0) ctx.moveTo(x, y);
                else ctx.lineTo(x, y);
            }
            ctx.stroke();
            ctx.shadowBlur = 0;

            // Gradient fill under line
            const lastX = (PRICE_POINTS - 1) * step - offset * step;
            const lastDataIndex = ((PRICE_POINTS - 1) + Math.floor(t * 0.4)) % priceData.length;
            const lastY = priceData[lastDataIndex] ?? h * 0.55;

            const grad = ctx.createLinearGradient(0, h * 0.2, 0, h * 0.85);
            grad.addColorStop(0, "rgba(228,242,34,0.12)");
            grad.addColorStop(1, "rgba(228,242,34,0)");

            ctx.beginPath();
            for (let i = 0; i < PRICE_POINTS; i++) {
                const x = i * step - offset * step;
                const dataIndex = (i + Math.floor(t * 0.4)) % priceData.length;
                const y = priceData[dataIndex] ?? h * 0.55;
                if (i === 0) ctx.moveTo(x, y);
                else ctx.lineTo(x, y);
            }
            ctx.lineTo(lastX, h * 0.85);
            ctx.lineTo(-offset * step, h * 0.85);
            ctx.closePath();
            ctx.fillStyle = grad;
            ctx.fill();

            // Animated dot at front of line
            const dotY = priceData[((PRICE_POINTS - 1) + Math.floor(t * 0.4)) % priceData.length];
            ctx.beginPath();
            ctx.arc(lastX, dotY, 5, 0, Math.PI * 2);
            ctx.fillStyle = "#E4F222";
            ctx.fill();
            ctx.shadowColor = "rgba(228,242,34,0.8)";
            ctx.shadowBlur = 16;
            ctx.fill();
            ctx.shadowBlur = 0;

            // Spawn particle at dot
            if (Math.random() < 0.4) spawnParticle(lastX, dotY);
        };

        // Draw mini candlesticks at the bottom
        const drawCandlesticks = (t: number) => {
            const w = W();
            const h = H();
            const barW = 18;
            const barGap = 8;
            const totalBars = Math.ceil(w / (barW + barGap)) + 2;
            const scrollOffset = (t * 12) % (barW + barGap);

            for (let i = 0; i < totalBars; i++) {
                const x = i * (barW + barGap) - scrollOffset;
                const seed = Math.floor(i + t * 0.5);
                const open = h * 0.78 + Math.sin(seed * 2.1) * h * 0.03;
                const close = open + (Math.cos(seed * 1.7) > 0 ? 1 : -1) * h * 0.018;
                const high = Math.min(open, close) - h * 0.01;
                const low = Math.max(open, close) + h * 0.01;

                const isGreen = close < open;
                ctx.strokeStyle = isGreen ? "rgba(34,197,94,0.5)" : "rgba(239,68,68,0.4)";
                ctx.fillStyle = isGreen ? "rgba(34,197,94,0.25)" : "rgba(239,68,68,0.2)";
                ctx.lineWidth = 1;

                // Wick
                ctx.beginPath();
                ctx.moveTo(x + barW / 2, high);
                ctx.lineTo(x + barW / 2, low);
                ctx.stroke();

                // Body
                ctx.fillRect(x, Math.min(open, close), barW, Math.abs(close - open));
                ctx.strokeRect(x, Math.min(open, close), barW, Math.abs(close - open));
            }
        };

        // Draw floating metric label
        const drawMetricBadge = (
            x: number,
            y: number,
            label: string,
            value: string,
            color: string,
            pulse: number
        ) => {
            const alpha = 0.6 + Math.sin(pulse) * 0.15;
            ctx.save();
            ctx.globalAlpha = alpha;

            // Background
            ctx.fillStyle = "rgba(10,15,44,0.85)";
            const w2 = 120, h2 = 36;
            ctx.fillRect(x - w2 / 2, y - h2 / 2, w2, h2);
            ctx.strokeStyle = `rgba(228,242,34,0.3)`;
            ctx.lineWidth = 1;
            ctx.strokeRect(x - w2 / 2, y - h2 / 2, w2, h2);

            // Text
            ctx.fillStyle = "#7882a4";
            ctx.font = "10px Inter, sans-serif";
            ctx.textAlign = "center";
            ctx.fillText(label, x, y - 3);
            ctx.fillStyle = color;
            ctx.font = "bold 12px Inter, sans-serif";
            ctx.fillText(value, x, y + 11);

            ctx.restore();
        };

        // Draw horizontal grid lines
        const drawGrid = () => {
            const w = W();
            const h = H();
            const lines = 5;
            ctx.strokeStyle = "rgba(255,255,255,0.03)";
            ctx.lineWidth = 1;
            for (let i = 0; i < lines; i++) {
                const y = (h / lines) * i;
                ctx.beginPath();
                ctx.moveTo(0, y);
                ctx.lineTo(w, y);
                ctx.stroke();
            }
        };

        // Update & draw particles
        const updateParticles = () => {
            particlesRef.current = particlesRef.current.filter((p) => p.life < p.maxLife);
            for (const p of particlesRef.current) {
                p.x += p.vx;
                p.y += p.vy;
                p.vy += 0.02; // gravity
                p.life++;
                const lifeRatio = 1 - p.life / p.maxLife;
                ctx.beginPath();
                ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2);
                ctx.fillStyle = `rgba(228,242,34,${p.opacity * lifeRatio})`;
                ctx.fill();
            }
        };

        // Main loop
        const draw = (ts: number) => {
            const t = ts / 1000;
            timeRef.current = t;
            ctx.clearRect(0, 0, W(), H());

            drawGrid();
            drawCandlesticks(t);
            drawPriceLine(t);
            updateParticles();

            // Floating badges
            drawMetricBadge(
                W() * 0.2,
                H() * 0.25,
                "Portfolio",
                "+$12,450",
                "#E4F222",
                t * 1.2
            );
            drawMetricBadge(
                W() * 0.5,
                H() * 0.18,
                "Savings Rate",
                "32%",
                "#4ade80",
                t * 0.9 + 1
            );
            drawMetricBadge(
                W() * 0.8,
                H() * 0.28,
                "Net Worth",
                "+18.4%",
                "#E4F222",
                t * 1.1 + 2
            );

            frameRef.current = requestAnimationFrame(draw);
        };

        frameRef.current = requestAnimationFrame(draw);

        return () => {
            cancelAnimationFrame(frameRef.current);
            window.removeEventListener("resize", resize);
        };
    }, []);

    return (
        <canvas
            ref={canvasRef}
            className="absolute inset-0 w-full h-full"
            style={{ opacity: 0.8 }}
        />
    );
}

// ─── Floating UI card overlays ──────────────────────────────────────────
function FloatingCard({
    children,
    className,
    delay = 0,
}: {
    children: React.ReactNode;
    className?: string;
    delay?: number;
}) {
    return (
        <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay, duration: 0.7 }}
            className={`absolute glass-lime text-white text-xs px-4 py-3 shadow-lime-glow-sm pointer-events-none ${className}`}
        >
            {children}
        </motion.div>
    );
}

// ─── Main exported component ─────────────────────────────────────────────
export function HeroAnimation() {
    return (
        <div className="relative w-full h-full min-h-[420px] select-none overflow-hidden">
            {/* Canvas layer */}
            <FinanceCanvas />

            {/* Floating badge cards */}
            <FloatingCard className="top-[12%] left-[5%]" delay={0.5}>
                <div className="flex items-center gap-2">
                    <div className="w-2 h-2 bg-green-400 animate-pulse" />
                    <span className="text-[#7882a4]">Emergency Fund</span>
                </div>
                <div className="text-[#E4F222] font-bold text-sm mt-1.5">$2,100 / $9,000</div>
                <div className="mt-1.5 h-0.5 bg-white/10 w-28">
                    <div className="h-full bg-[#E4F222] w-[23%]" />
                </div>
            </FloatingCard>

            <FloatingCard className="top-[12%] right-[5%]" delay={0.8}>
                <div className="text-[#7882a4] mb-1">Financial Level</div>
                <div className="flex items-end gap-1">
                    <span className="text-[#E4F222] font-bold text-2xl">3</span>
                    <span className="text-[#7882a4] text-xs mb-1">/ 10</span>
                </div>
                <div className="text-green-400 text-xs font-semibold">↑ Level up soon</div>
            </FloatingCard>

            <FloatingCard className="bottom-[18%] left-[5%]" delay={1.1}>
                <div className="text-[#7882a4] mb-1.5">Debt Payoff</div>
                <div className="text-white font-semibold">18 months left</div>
                <div className="text-[#E4F222] text-xs font-medium">-$650/mo on track</div>
            </FloatingCard>

            <FloatingCard className="bottom-[18%] right-[5%]" delay={1.3}>
                <div className="flex items-center gap-1.5 mb-1">
                    <div className="w-1.5 h-1.5 bg-[#E4F222]" />
                    <span className="text-[#7882a4]">Next Step</span>
                </div>
                <div className="text-white font-semibold text-xs max-w-[120px]">
                    Build Emergency Fund
                </div>
            </FloatingCard>

            {/* Center pulsing glow */}
            <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
                <motion.div
                    animate={{ scale: [1, 1.08, 1], opacity: [0.06, 0.12, 0.06] }}
                    transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
                    className="w-72 h-72 bg-[#E4F222]"
                    style={{ filter: "blur(60px)" }}
                />
            </div>
        </div>
    );
}
