import { useEffect, useSyncExternalStore } from "react";
import { c, getPreviewVersion, isDefault, setPreviewContent, subscribePreview } from "@/content";

// Phone-only design settings edited in the dashboard («Публічний сайт» → «Мобільна версія»).
// Every setting becomes CSS inside a (max-width: 767px) media query, so the computer
// layout never changes, and a setting left at its default adds no CSS at all.
//
// Hooks the CSS targets:
//   [data-m-main]          home page <main> (becomes a flex column so blocks can be reordered)
//   [data-m="<block>"]     wrapper around each home page block (hero, tiles, promo1…)
//   .m-btn                 buttons; [data-m-bar] the floating button bar
//   .m-tiles .m-promo-photo .m-map   pieces some settings move or hide

export const HOME_BLOCKS = [
  "hero",
  "marquee",
  "tiles",
  "promo1",
  "promo2",
  "promo3",
  "promo4",
  "reviews",
  "faq",
  "contact",
] as const;
export type HomeBlock = (typeof HOME_BLOCKS)[number];

const TEXT_SCALE = { s: "93.75%", l: "106.25%" } as const;
const HEADING_SIZE = { s: "1.875rem", l: "2.75rem" } as const;
const EDGE = { narrow: "1rem", wide: "2.25rem" } as const;
const BTN_SIZE = {
  s: "padding:.5rem 1rem;font-size:9px;",
  l: "padding:.9rem 1.6rem;font-size:12px;",
} as const;
const BTN_RADIUS = { rounded: ".5rem", square: "0" } as const;
const LOGO = { s: "2rem", l: "3.25rem" } as const;
const SPACE = { compact: "3.5rem", airy: "7rem" } as const;
const HERO_HEIGHT = { tall: "75svh", short: "55svh" } as const;
const HERO_TITLE = { s: "14vw", l: "21vw" } as const;

const pick = <T extends Record<string, string>>(map: T, key: string) => (map as Record<string, string>)[c(key)];

export function mobileCss(): string {
  const r: string[] = [];

  // General
  if (pick(TEXT_SCALE, "m.text")) r.push(`html{font-size:${pick(TEXT_SCALE, "m.text")}}`);
  if (pick(HEADING_SIZE, "m.headings"))
    r.push(`main section h2{font-size:${pick(HEADING_SIZE, "m.headings")}!important}`);
  if (pick(EDGE, "m.padding")) r.push(`.container{padding-left:${pick(EDGE, "m.padding")};padding-right:${pick(EDGE, "m.padding")}}`);

  // Buttons
  if (!isDefault("m.btn.style") || !isDefault("m.btn.bg") || !isDefault("m.btn.fg")) {
    const bg = c("m.btn.bg");
    const fg = c("m.btn.fg");
    r.push(
      c("m.btn.style") === "outline"
        ? `.m-btn{background:transparent!important;color:${bg}!important;border:1px solid ${bg}!important}`
        : `.m-btn{background:${bg}!important;color:${fg}!important;border:1px solid ${bg}!important}`
    );
  }
  if (pick(BTN_SIZE, "m.btn.size")) r.push(`.m-btn{${pick(BTN_SIZE, "m.btn.size")}}`);
  if (pick(BTN_RADIUS, "m.btn.shape")) r.push(`.m-btn{border-radius:${pick(BTN_RADIUS, "m.btn.shape")}!important}`);
  if (c("m.bar.show") === "off") r.push(`[data-m-bar]{display:none!important}`);
  if (c("m.bar.layout") === "column")
    r.push(`[data-m-bar]>div{flex-direction:column;border-radius:1.25rem}[data-m-bar] .m-btn{width:100%;text-align:center}`);

  // Header
  if (c("m.header.color") === "white") r.push(`nav.bg-brand-blue{background-color:hsl(var(--background))!important}`);
  if (pick(LOGO, "m.header.logo")) r.push(`nav img{height:${pick(LOGO, "m.header.logo")}!important;width:auto}`);

  // Home page blocks
  if (HOME_BLOCKS.some((b) => !isDefault(`m.${b}.order`))) {
    r.push(`[data-m-main]{display:flex;flex-direction:column}`);
    HOME_BLOCKS.forEach((b) => r.push(`[data-m="${b}"]{order:${Number(c(`m.${b}.order`))}}`));
  }
  for (const b of HOME_BLOCKS) {
    const sel = `[data-m="${b}"]`;
    if (c(`m.${b}.show`) === "off") r.push(`${sel}{display:none}`);
    if (b === "hero" || b === "marquee") continue;
    const space = pick(SPACE, `m.${b}.space`);
    if (space) r.push(`${sel}>section{padding-top:${space}!important;padding-bottom:${space}!important}`);
    const bg = c(`m.${b}.bg`);
    if (bg !== "auto")
      r.push(`${sel}>section{background-color:hsl(var(--${bg === "blue" ? "brand-blue" : "background"}))!important}`);
    const align = c(`m.${b}.align`);
    if (align !== "auto")
      r.push(
        `${sel} :is(h2,h3,p,blockquote,figcaption,dt,dd){text-align:${align}!important}` +
          `${sel} .flex-col{align-items:${align === "center" ? "center" : "flex-start"}}`
      );
  }

  // Block-specific
  if (pick(HERO_HEIGHT, "m.hero.height"))
    r.push(`[data-m="hero"]>header{min-height:${pick(HERO_HEIGHT, "m.hero.height")}!important}`);
  if (pick(HERO_TITLE, "m.hero.title")) r.push(`[data-m="hero"] h1{font-size:${pick(HERO_TITLE, "m.hero.title")}!important}`);
  if (c("m.tiles.layout") === "two")
    r.push(`[data-m="tiles"] .m-tiles{grid-template-columns:repeat(2,minmax(0,1fr))!important;gap:2rem 1rem!important}[data-m="tiles"] .m-tiles h3{font-size:1rem}`);
  if (c("m.tiles.layout") === "swipe")
    r.push(
      `[data-m="tiles"] .m-tiles{display:flex!important;gap:1rem!important;overflow-x:auto;scroll-snap-type:x mandatory;margin-inline:-1.5rem;padding-inline:1.5rem;scrollbar-width:none}` +
        `[data-m="tiles"] .m-tiles>*{flex:0 0 78%;scroll-snap-align:start}`
    );
  for (const n of [1, 2, 3, 4]) {
    const photo = c(`m.promo${n}.photo`);
    if (photo === "below") r.push(`[data-m="promo${n}"] .m-promo-photo{order:2}`);
    if (photo === "hidden") r.push(`[data-m="promo${n}"] .m-promo-photo{display:none}`);
  }
  if (c("m.contact.map") === "off") r.push(`.m-map{display:none!important}`);

  return r.length ? `@media (max-width: 767px){${r.join("")}}` : "";
}

/** The phone settings as a <style> tag; re-renders when the dashboard preview sends new values. */
export function MobileStyle() {
  useSyncExternalStore(subscribePreview, getPreviewVersion, getPreviewVersion);
  const css = mobileCss();
  return css ? <style data-mobile-settings>{css}</style> : null;
}

// The dashboard's origins that may drive the live preview.
const PREVIEW_ORIGINS = [
  "https://craft-bakery-all-the-hosting.vercel.app",
  "https://order.peremogabakery.com",
  "http://localhost:3000",
  ...(import.meta.env.VITE_DASHBOARD_ORIGIN ? [String(import.meta.env.VITE_DASHBOARD_ORIGIN)] : []),
];

/**
 * Live preview for the dashboard: only when the site is opened inside a frame with
 * ?preview=1, it accepts {type:"peremoga:preview", content} from the dashboard
 * and shows those values instead of the published ones. Nothing is saved.
 */
export function PreviewBridge({ onText }: { onText: () => void }) {
  useEffect(() => {
    if (window.parent === window || !new URLSearchParams(window.location.search).has("preview")) return;
    let last: Record<string, string> = {};
    const onMessage = (e: MessageEvent) => {
      if (!PREVIEW_ORIGINS.includes(e.origin)) return;
      const data = e.data as { type?: string; content?: unknown };
      if (data?.type !== "peremoga:preview" || !data.content || typeof data.content !== "object") return;
      const content = Object.fromEntries(
        Object.entries(data.content as Record<string, unknown>).filter(([, v]) => typeof v === "string")
      ) as Record<string, string>;
      // Phone design settings only restyle; changed texts or photos re-render the page.
      const textChanged = [...new Set([...Object.keys(content), ...Object.keys(last)])].some(
        (k) => !k.startsWith("m.") && content[k] !== last[k]
      );
      last = content;
      setPreviewContent(content);
      if (textChanged) onText();
    };
    window.addEventListener("message", onMessage);
    window.parent.postMessage({ type: "peremoga:preview-ready" }, "*");
    return () => window.removeEventListener("message", onMessage);
  }, [onText]);
  return null;
}
