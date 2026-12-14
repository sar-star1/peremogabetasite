import { useEffect, useRef } from "react";
import { motion, useReducedMotion } from "framer-motion";
import bauble from "@/assets/christmas/bauble-gold.webp";
import hollyGarland from "@/assets/christmas/holly-garland.webp";
import hollySprig from "@/assets/christmas/holly-sprig.webp";
import larchBranch from "@/assets/christmas/larch-branch.webp";
import pineBranch from "@/assets/christmas/pine-branch.webp";
import pinecones from "@/assets/christmas/pinecones.webp";
import treeEngraved from "@/assets/christmas/tree-engraved.webp";
import treeVintage from "@/assets/christmas/tree-vintage.webp";
import { EASE } from "@/components/motion";

/**
 * Christmas edition.
 *
 * Switch the whole thing off (snow and every decoration) by setting this to
 * false and redeploying. Nothing else needs to change.
 *
 * The pictures are public-domain (CC0) vintage illustrations from rawpixel,
 * found via Openverse, with the backgrounds removed. No credit is required.
 */
export const CHRISTMAS_EDITION = true;

const images = {
  bauble,
  hollyGarland,
  hollySprig,
  larchBranch,
  pineBranch,
  pinecones,
  treeEngraved,
  treeVintage,
} as const;

export type DecorName = keyof typeof images;

/**
 * One decoration: drifts into place when it scrolls into view, then sways
 * very slightly, like a branch in a warm room. Purely decorative: hidden
 * from screen readers and never catches clicks.
 */
export function Decor({
  name,
  className = "",
  width,
  sway = 2,
  delay = 0,
  flip = false,
  turn = 0,
}: {
  name: DecorName;
  /** Position and size, e.g. "top-20 -left-6 w-28 md:w-44". */
  className?: string;
  /** Fixed width in px (or size it with w-* classes in className). */
  width?: number;
  /** Static rotation in degrees, e.g. to point a branch in from a corner. */
  turn?: number;
  sway?: number;
  delay?: number;
  flip?: boolean;
}) {
  if (!CHRISTMAS_EDITION) return null;
  return (
    <motion.div
      aria-hidden="true"
      className={`pointer-events-none select-none absolute z-20 ${className}`}
      style={width ? { width } : undefined}
      initial={{ opacity: 0, y: -12 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 1.2, ease: EASE, delay }}
    >
      <div style={turn ? { transform: `rotate(${turn}deg)` } : undefined}>
      <motion.img
        src={images[name]}
        alt=""
        loading="lazy"
        decoding="async"
        draggable={false}
        className="block w-full h-auto"
        style={{ scaleX: flip ? -1 : 1, transformOrigin: "50% 0%" }}
        animate={sway ? { rotate: [-sway, sway, -sway] } : undefined}
        transition={{ duration: 7 + delay * 3, repeat: Infinity, ease: "easeInOut" }}
      />
      </div>
    </motion.div>
  );
}

/** A gold bauble hanging on a thread from the top of its container, swinging gently. */
export function HangingBauble({
  className = "",
  thread = 80,
  size = 56,
  delay = 0,
}: {
  className?: string;
  thread?: number;
  size?: number;
  delay?: number;
}) {
  if (!CHRISTMAS_EDITION) return null;
  return (
    <motion.div
      aria-hidden="true"
      className={`pointer-events-none select-none absolute top-0 z-20 flex flex-col items-center ${className}`}
      style={{ transformOrigin: "50% 0%" }}
      initial={{ opacity: 0, y: -thread }}
      animate={{ opacity: 1, y: 0, rotate: [-5, 5, -5] }}
      transition={{
        opacity: { duration: 0.8, delay },
        y: { duration: 1.6, ease: EASE, delay },
        rotate: { duration: 4.5 + delay, repeat: Infinity, ease: "easeInOut", delay: delay + 1.2 },
      }}
    >
      <span className="block w-px bg-[#b8924a]" style={{ height: thread }} />
      <img src={bauble} alt="" width={size} draggable={false} className="-mt-1 h-auto" style={{ width: size }} />
    </motion.div>
  );
}

type Flake = { x: number; y: number; r: number; vy: number; vx: number; phase: number; drift: number };

/**
 * Light snowfall over the whole page. A single canvas, drawn only while the tab
 * is visible; switched off for visitors who ask for reduced motion. Flakes have
 * a faint blue-grey rim so they read on the cream pages as well as on photos.
 */
export function Snowfall() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const reduce = useReducedMotion();

  useEffect(() => {
    if (!CHRISTMAS_EDITION || reduce) return;
    const canvas = canvasRef.current;
    const ctx = canvas?.getContext("2d");
    if (!canvas || !ctx) return;

    let w = 0;
    let h = 0;
    let flakes: Flake[] = [];
    let frame = 0;
    let last = performance.now();

    const make = (anywhere: boolean): Flake => ({
      x: Math.random() * w,
      y: anywhere ? Math.random() * h : -10,
      r: 1.4 + Math.random() * 2.8,
      vy: 18 + Math.random() * 32,
      vx: -6 + Math.random() * 12,
      phase: Math.random() * Math.PI * 2,
      drift: 8 + Math.random() * 18,
    });

    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      w = window.innerWidth;
      h = window.innerHeight;
      canvas.width = w * dpr;
      canvas.height = h * dpr;
      canvas.style.width = `${w}px`;
      canvas.style.height = `${h}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      // Phones resize on every scroll (address bar), so keep existing flakes
      // and only top up or trim to the new count.
      const target = Math.min(140, Math.round((w * h) / 11000));
      while (flakes.length < target) flakes.push(make(true));
      flakes.length = target;
    };

    const tick = (now: number) => {
      const dt = Math.min(0.05, (now - last) / 1000);
      last = now;
      ctx.clearRect(0, 0, w, h);
      for (const f of flakes) {
        f.phase += dt * 0.8;
        f.y += f.vy * dt;
        f.x += (f.vx + Math.sin(f.phase) * f.drift) * dt;
        if (f.y > h + 10) Object.assign(f, make(false));
        if (f.x < -10) f.x = w + 10;
        if (f.x > w + 10) f.x = -10;
        ctx.beginPath();
        ctx.arc(f.x, f.y, f.r + 0.8, 0, Math.PI * 2);
        ctx.fillStyle = "rgba(110, 128, 158, 0.28)";
        ctx.fill();
        ctx.beginPath();
        ctx.arc(f.x, f.y, f.r, 0, Math.PI * 2);
        ctx.fillStyle = "rgba(255, 255, 255, 0.95)";
        ctx.fill();
      }
      frame = requestAnimationFrame(tick);
    };

    const onVisibility = () => {
      cancelAnimationFrame(frame);
      if (!document.hidden) {
        last = performance.now();
        frame = requestAnimationFrame(tick);
      }
    };

    resize();
    frame = requestAnimationFrame(tick);
    window.addEventListener("resize", resize);
    document.addEventListener("visibilitychange", onVisibility);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("resize", resize);
      document.removeEventListener("visibilitychange", onVisibility);
    };
  }, [reduce]);

  if (!CHRISTMAS_EDITION) return null;
  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-[45]"
    />
  );
}
