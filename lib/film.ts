// Roteiro do filme interativo: capítulos, textos e enquadramento.
// Os textos vivem em HTML sobre o canvas — nunca dentro dos frames.

export type ChapterLayout = "bottom-left" | "left" | "top-right" | "left-hud" | "top-center" | "final";

export type Chapter = {
  id: string;
  index: number;
  label: string;
  title: string;
  subtitle: string;
  frames: [number, number];
  layout: ChapterLayout;
};

export const TOTAL_FRAMES = 360;
export const SCROLL_HEIGHT_VH = 500;

export const CHAPTERS: Chapter[] = [
  { id: "inicio", index: 0, label: "Three Parts", title: "Three Parts.", subtitle: "Eight sides. One perfect brew.", frames: [0, 59], layout: "bottom-left" },
  { id: "carregar", index: 1, label: "Load It", title: "Fill the Base.", subtitle: "Cold water up to the valve. No more, no less.", frames: [60, 119], layout: "left" },
  { id: "moer", index: 2, label: "The Grind", title: "Coarse Grounds.", subtitle: "Loose in the basket. Never tamped.", frames: [120, 179], layout: "top-right" },
  { id: "extrair", index: 3, label: "Low Flame", title: "Gentle Heat.", subtitle: "Listen for the gurgle. That's the song of extraction.", frames: [180, 239], layout: "left-hud" },
  { id: "servir", index: 4, label: "The Pour", title: "Dark and Rich.", subtitle: "Straight into the cup. The crema says it all.", frames: [240, 359], layout: "top-center" },
];

/**
 * Ponto focal da imagem (0–1) por frame, usado no "cover" do canvas quando a
 * tela é mais estreita que o frame (retrato). Mantém o assunto no centro da
 * composição em cada cena.
 */
export const FOCUS_KEYS: { frame: number; x: number; y: number }[] = [
  { frame: 0, x: 0.5, y: 0.5 },
  { frame: 30, x: 0.5, y: 0.5 },
  { frame: 90, x: 0.5, y: 0.5 },
  { frame: 180, x: 0.5, y: 0.5 },
  { frame: 240, x: 0.5, y: 0.5 },
  { frame: 300, x: 0.5, y: 0.5 },
  { frame: 359, x: 0.5, y: 0.5 },
];

export function focusAt(frame: number) {
  for (let k = 0; k < FOCUS_KEYS.length - 1; k++) {
    const a = FOCUS_KEYS[k];
    const b = FOCUS_KEYS[k + 1];
    if (frame >= a.frame && frame <= b.frame) {
      const t = (frame - a.frame) / Math.max(1, b.frame - a.frame);
      const s = t * t * (3 - 2 * t);
      return { x: a.x + (b.x - a.x) * s, y: a.y + (b.y - a.y) * s };
    }
  }
  const last = FOCUS_KEYS[FOCUS_KEYS.length - 1];
  return { x: last.x, y: last.y };
}
