// Caption font / direction selection (pure helpers, no React).
// Arabic captions render as LOGICAL text (no presentation-form conversion):
// Chromium/HarfBuzz shapes logical Arabic via Cairo's GSUB init/medi/fina/rlig
// features. Pre-shaping to presentation forms would be wrong here — the
// bundled Cairo 900 woff2 lacks isolated presentation forms (e.g. U+FE8D
// alef isolated), so a pre-shaped word-initial alef would render as tofu.
export const ARABIC_RE = /[\u0600-\u06FF\u0750-\u077F\u08A0-\u08FF\uFB50-\uFDFF\uFE70-\uFEFF]/;

export function isArabicText(txt: string): boolean {
  return ARABIC_RE.test(txt);
}

export interface CaptionStyle {
  fontFamily: string;
  fontWeight: number;
  letterSpacing: number;
  direction: 'rtl' | 'ltr';
}

export function captionStyleFor(txt: string, k: number): CaptionStyle {
  if (ARABIC_RE.test(txt)) {
    return {
      fontFamily: '"Cairo", "Archivo Black", sans-serif',
      fontWeight: 900,
      letterSpacing: 0,
      direction: 'rtl',
    };
  }
  return {
    fontFamily: '"Archivo Black", Impact, sans-serif',
    fontWeight: 400,
    letterSpacing: 0.5 * k,
    direction: 'ltr',
  };
}
