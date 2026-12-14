import { Fragment, type ReactNode } from "react";
import sections from "./slots.json";
import published from "./published.json";

// Text and photos the bakery edits from the dashboard ("Публічний сайт").
// slots.json lists every editable slot with its default; published.json is
// fetched from the dashboard at build time (scripts/fetch-content.mjs) and
// overrides those defaults. Layout stays in code; the "Мобільна версія" slots
// (choice / toggle / color) tune how it looks on phones — see MobileStyle.

export type SlotType = "text" | "longtext" | "image" | "choice" | "toggle" | "color";

interface Slot {
  key: string;
  type: string;
  default: string;
  options?: { value: string; label: string }[];
}

const slots = new Map<string, Slot>(sections.flatMap((s) => (s.slots as Slot[]).map((slot) => [slot.key, slot] as const)));
const overrides = published as Record<string, string>;

// Live preview: the dashboard shows the site in a phone frame and sends its
// saved (not yet published) values here — see PreviewBridge.
let preview: Record<string, string> | null = null;
let previewVersion = 0;
const listeners = new Set<() => void>();

export function setPreviewContent(content: Record<string, string>) {
  preview = content;
  previewVersion++;
  listeners.forEach((l) => l());
}
export const subscribePreview = (l: () => void) => (listeners.add(l), () => void listeners.delete(l));
export const getPreviewVersion = () => previewVersion;

const COLOR = /^#[0-9a-f]{3}(?:[0-9a-f]{3})?$/i;

function valid(slot: Slot, value: string): boolean {
  if (slot.type === "choice") return Boolean(slot.options?.some((o) => o.value === value));
  if (slot.type === "toggle") return value === "on" || value === "off";
  if (slot.type === "color") return COLOR.test(value);
  return true;
}

/** Current value of a content slot: the published edit, else the default. */
export function c(key: string): string {
  const slot = slots.get(key);
  if (!slot) throw new Error(`Unknown content slot "${key}" — add it to src/content/slots.json`);
  const value = preview && key in preview ? preview[key] : overrides[key];
  return typeof value === "string" && value.trim() && valid(slot, value.trim()) ? value.trim() : slot.default;
}

/** Whether a slot still has its default value (mobile settings only emit CSS when changed). */
export const isDefault = (key: string) => c(key) === slots.get(key)?.default;

/** Inline text where **double asterisks** mark a highlighted phrase. */
export function rich(text: string): ReactNode {
  return text.split(/\*\*(.+?)\*\*/g).map((part, i) =>
    i % 2 ? (
      <span key={i} className="text-foreground">
        {part}
      </span>
    ) : (
      <Fragment key={i}>{part}</Fragment>
    )
  );
}

/** A longtext slot rendered as paragraphs (separated by blank lines). */
export function Paragraphs({ k }: { k: string }) {
  return (
    <>
      {c(k)
        .split(/\n\s*\n/)
        .map((p) => p.trim())
        .filter(Boolean)
        .map((p, i) => (
          <p key={i}>{rich(p)}</p>
        ))}
    </>
  );
}

/** Plain text of a slot with the ** markers removed (for alt text, structured data). */
export function plain(key: string): string {
  return c(key).replace(/\*\*/g, "");
}
