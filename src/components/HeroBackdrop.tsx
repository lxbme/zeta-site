import { useEffect, useRef } from "react";

interface FlowLine {
  yRatio: number;
  x: number;
  length: number;
  speed: number;
  hue: "blue" | "violet";
  alpha: number;
}

/**
 * Refined kinetic Hero atmosphere tuned for both signature daylight porcelain
 * and deep ink dark mode. Renders subtle pointer-aware grid dots and silky
 * horizontal keystroke light ribbons that pause offscreen or on reduced motion.
 */
export default function HeroBackdrop() {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const motion = window.matchMedia("(prefers-reduced-motion: reduce)");

    let width = 0;
    let height = 0;
    let dpr = Math.min(window.devicePixelRatio || 1, 2);
    let rafId = 0;
    let isVisible = true;
    let isDark = document.documentElement.classList.contains("dark");
    const pointer = { x: -9999, y: -9999, active: false };

    const lines: FlowLine[] = Array.from({ length: 16 }, (_, i) => ({
      yRatio: 0.08 + ((i * 0.056) % 0.82),
      x: (i * 181) % 1600,
      length: 140 + (i % 4) * 65,
      speed: 0.58 + (i % 5) * 0.22,
      hue: i % 3 === 0 ? "violet" : "blue",
      alpha: 0.26 + (i % 4) * 0.07,
    }));

    const resize = () => {
      const rect = canvas.getBoundingClientRect();
      width = Math.max(1, Math.floor(rect.width));
      height = Math.max(1, Math.floor(rect.height));
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.floor(width * dpr);
      canvas.height = Math.floor(height * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    const drawFrame = (time: number) => {
      ctx.clearRect(0, 0, width, height);

      const spacing = 32;
      const cx = width * 0.5;
      const cy = height * 0.36;
      const maxDist = Math.hypot(width * 0.54, height * 0.56);

      for (let gx = spacing / 2; gx < width; gx += spacing) {
        for (let gy = spacing / 2; gy < height; gy += spacing) {
          const distCenter = Math.hypot(gx - cx, gy - cy);
          const radialFade = Math.max(0, 1 - distCenter / maxDist);
          if (radialFade <= 0.04) continue;

          let boost = 0;
          if (pointer.active) {
            const dp = Math.hypot(gx - pointer.x, gy - pointer.y);
            if (dp < 165) {
              boost = (1 - dp / 165) * 0.42;
            }
          }

          const baseAlpha = isDark ? 0.24 : 0.19;
          const alpha = Math.min(0.78, radialFade * baseAlpha + boost);
          ctx.fillStyle =
            boost > 0.08
              ? isDark
                ? `rgba(125, 175, 255, ${alpha})`
                : `rgba(59, 118, 246, ${alpha})`
              : isDark
                ? `rgba(180, 198, 232, ${alpha})`
                : `rgba(82, 97, 128, ${alpha})`;

          const r = boost > 0.08 ? 1.4 : 1.0;
          ctx.beginPath();
          ctx.arc(gx, gy, r, 0, Math.PI * 2);
          ctx.fill();
        }
      }

      const t = motion.matches ? 0 : time * 0.055;
      for (const line of lines) {
        const y =
          Math.round((line.yRatio * height) / spacing) * spacing + spacing / 2;
        const travel = width + line.length * 2;
        const headX = ((line.x + t * line.speed) % travel) - line.length;
        const tailX = headX - line.length;

        const midX = headX - line.length * 0.5;
        const edgeFade = Math.max(
          0,
          1 - Math.pow(Math.abs(midX - cx) / (width * 0.55), 2)
        );
        if (edgeFade <= 0.02) continue;

        const peak = line.alpha * edgeFade * (isDark ? 1.2 : 1.15);
        const rgb =
          line.hue === "violet"
            ? isDark
              ? "186, 148, 255"
              : "147, 102, 246"
            : isDark
              ? "98, 160, 255"
              : "59, 118, 246";

        const grad = ctx.createLinearGradient(tailX, y, headX, y);
        grad.addColorStop(0, `rgba(${rgb}, 0)`);
        grad.addColorStop(0.68, `rgba(${rgb}, ${peak * 0.65})`);
        grad.addColorStop(1, `rgba(${rgb}, ${peak})`);

        ctx.strokeStyle = grad;
        ctx.lineWidth = 1.4;
        ctx.beginPath();
        ctx.moveTo(tailX, y);
        ctx.lineTo(headX, y);
        ctx.stroke();

        ctx.fillStyle = `rgba(${rgb}, ${Math.min(0.92, peak * 1.85)})`;
        ctx.beginPath();
        ctx.arc(headX, y, 2.0, 0, Math.PI * 2);
        ctx.fill();
      }
    };

    const tick = (time: number) => {
      drawFrame(time);
      rafId = window.requestAnimationFrame(tick);
    };

    const updateMotion = () => {
      window.cancelAnimationFrame(rafId);
      if (!isVisible) return;
      if (motion.matches) {
        pointer.active = false;
        drawFrame(0);
      } else {
        rafId = window.requestAnimationFrame(tick);
      }
    };

    const sizeObs = new ResizeObserver(() => {
      resize();
      updateMotion();
    });
    sizeObs.observe(canvas);
    motion.addEventListener("change", updateMotion);

    const onPointerMove = (e: MouseEvent) => {
      if (!isVisible || motion.matches) return;
      const rect = canvas.getBoundingClientRect();
      const x = e.clientX - rect.left;
      const y = e.clientY - rect.top;
      if (x >= 0 && x <= rect.width && y >= 0 && y <= rect.height) {
        pointer.x = x;
        pointer.y = y;
        pointer.active = true;
      } else {
        pointer.active = false;
      }
    };

    const onPointerLeave = () => {
      pointer.active = false;
    };

    const themeObs = new MutationObserver(() => {
      isDark = document.documentElement.classList.contains("dark");
      if (motion.matches) drawFrame(0);
    });
    themeObs.observe(document.documentElement, {
      attributes: true,
      attributeFilter: ["class"],
    });

    const io = new IntersectionObserver(
      (entries) => {
        isVisible = entries[0]?.isIntersecting ?? true;
        updateMotion();
      },
      { threshold: 0.05 }
    );
    io.observe(canvas);

    window.addEventListener("mousemove", onPointerMove, { passive: true });
    document.addEventListener("mouseleave", onPointerLeave);

    return () => {
      window.cancelAnimationFrame(rafId);
      motion.removeEventListener("change", updateMotion);
      sizeObs.disconnect();
      window.removeEventListener("mousemove", onPointerMove);
      document.removeEventListener("mouseleave", onPointerLeave);
      themeObs.disconnect();
      io.disconnect();
    };
  }, []);

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 z-0 overflow-hidden"
    >
      <div className="hero-orb hero-orb-blue" />
      <div className="hero-orb hero-orb-violet" />
      <canvas
        ref={canvasRef}
        className="h-full w-full"
        style={{ maskImage: "radial-gradient(ellipse 390px 380px at 50% 185px, transparent 50%, black 100%)" }}
      />
      <div
        className="absolute inset-x-0 bottom-0 h-28"
        style={{
          background:
            "linear-gradient(to bottom, transparent 0%, var(--paper) 100%)",
        }}
      />
    </div>
  );
}
