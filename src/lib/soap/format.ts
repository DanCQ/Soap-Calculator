import type { Unit } from "./types.ts";

export const GRAMS_PER_OZ = 28.349523125;

export function round(n: number, digits = 2): number {
  if (!Number.isFinite(n)) return 0;
  const p = 10 ** digits;
  return Math.round(n * p) / p;
}

export function toDisplay(grams: number, unit: Unit): number {
  return unit === "oz" ? grams / GRAMS_PER_OZ : grams;
}

export function fromDisplay(value: number, unit: Unit): number {
  return unit === "oz" ? value * GRAMS_PER_OZ : value;
}

export function formatWeight(grams: number, unit: Unit): string {
  if (!Number.isFinite(grams)) return "—";
  const n = toDisplay(grams, unit);
  return unit === "oz" ? n.toFixed(3) : n.toFixed(2);
}

export function unitWord(unit: Unit): string {
  return unit === "oz" ? "oz" : "g";
}

export function formatPercent(n: number): string {
  if (!Number.isFinite(n)) return "—";
  const rounded = round(n, 1);
  return Number.isInteger(rounded) ? String(rounded) : rounded.toFixed(1);
}

export function formatFixed(n: number | null, digits: number): string {
  if (n === null || !Number.isFinite(n)) return "—";
  return n.toFixed(digits);
}
