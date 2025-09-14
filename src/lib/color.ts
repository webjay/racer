// Color utilities for UI components

// Lighten/darken hex colors (#rrggbb or #rgb). amount in [-1, 1]
export function shade(hex: string, amount: number) {
  try {
    const h = hex.replace(/^#/, "");
    const full = h.length === 3 ? h.split("").map((c) => c + c).join("") : h;
    const r = Math.min(255, Math.max(0, parseInt(full.slice(0, 2), 16) + Math.round(255 * amount)));
    const g = Math.min(255, Math.max(0, parseInt(full.slice(2, 4), 16) + Math.round(255 * amount)));
    const b = Math.min(255, Math.max(0, parseInt(full.slice(4, 6), 16) + Math.round(255 * amount)));
    return `#${r.toString(16).padStart(2, "0")}${g.toString(16).padStart(2, "0")}${b
      .toString(16)
      .padStart(2, "0")}`;
  } catch {
    return hex;
  }
}

