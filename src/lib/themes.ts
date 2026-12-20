export interface NaturalTheme {
  id: string;
  name: string;
  hint: string;
  /** main accent */
  dot: string;
  /** soft background tint */
  tint: string;
  /** deep shade for text/preview */
  deep: string;
}

/** Natural colour themes — calm, earthy palettes that keep text readable. */
export const NATURAL_THEMES: NaturalTheme[] = [
  { id: "forest", name: "Forest", hint: "Cream & leaf green", dot: "#5f8540", tint: "#eef0e0", deep: "#2c4220" },
  { id: "terracotta", name: "Terracotta", hint: "Warm clay & sand", dot: "#b35527", tint: "#f6e3d3", deep: "#5f2c17" },
  { id: "ocean", name: "Ocean", hint: "Sea green & mist", dot: "#2f7466", tint: "#d9ebe6", deep: "#173b35" },
  { id: "honey", name: "Honey", hint: "Golden honey & cream", dot: "#a9822e", tint: "#f5ead0", deep: "#554217" },
  { id: "berry", name: "Berry", hint: "Soft plum & rose", dot: "#8f4668", tint: "#f0dde6", deep: "#4a2336" },
];

export const DEFAULT_ACCENT = "forest";
