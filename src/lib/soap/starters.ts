import type { Draft } from "./types";

export type Starter = {
  id: string;
  name: string;
  blurb: string;
  draft: Draft;
};

function draft(partial: Omit<Draft, "savedId" | "unit" | "fragranceName" | "notes"> & Partial<Draft>): Draft {
  return {
    savedId: null,
    unit: "g",
    fragranceName: "",
    notes: "",
    ...partial,
  };
}

export const STARTERS: Starter[] = [
  {
    id: "everyday",
    name: "Everyday bar",
    blurb: "Olive, coconut, shea, cocoa, and a little castor. A balanced palm-free bar.",
    draft: draft({
      name: "Everyday bar",
      kind: "solid",
      mode: "percent",
      batchGrams: 500,
      superfat: 5,
      waterMethod: "oilPercent",
      waterValue: 38,
      kohPurity: 90,
      dilute: false,
      dilutePercent: 40,
      fragrancePercent: 0,
      lines: [
        { oilId: "olive", amount: 40 },
        { oilId: "coconut-76", amount: 30 },
        { oilId: "shea", amount: 15 },
        { oilId: "cocoa", amount: 10 },
        { oilId: "castor", amount: 5 },
      ],
    }),
  },
  {
    id: "castile",
    name: "Castile",
    blurb: "100% olive. Mild, quiet lather, and a long cure. The oldest bar in the book.",
    draft: draft({
      name: "Castile",
      kind: "solid",
      mode: "percent",
      batchGrams: 500,
      superfat: 5,
      waterMethod: "oilPercent",
      waterValue: 38,
      kohPurity: 90,
      dilute: false,
      dilutePercent: 40,
      fragrancePercent: 0,
      lines: [{ oilId: "olive", amount: 100 }],
    }),
  },
  {
    id: "bastille",
    name: "Bastille",
    blurb: "Mostly olive, with coconut for bubbles. Gentler than a coconut-heavy bar.",
    draft: draft({
      name: "Bastille",
      kind: "solid",
      mode: "percent",
      batchGrams: 500,
      superfat: 5,
      waterMethod: "oilPercent",
      waterValue: 38,
      kohPurity: 90,
      dilute: false,
      dilutePercent: 40,
      fragrancePercent: 0,
      lines: [
        { oilId: "olive", amount: 70 },
        { oilId: "coconut-76", amount: 30 },
      ],
    }),
  },
  {
    id: "cream",
    name: "Cream bar",
    blurb: "Shea, cocoa, and avocado over a coconut and castor base. A slower, richer bar.",
    draft: draft({
      name: "Cream bar",
      kind: "solid",
      mode: "percent",
      batchGrams: 500,
      superfat: 6,
      waterMethod: "oilPercent",
      waterValue: 36,
      kohPurity: 90,
      dilute: false,
      dilutePercent: 40,
      fragrancePercent: 0,
      lines: [
        { oilId: "olive", amount: 35 },
        { oilId: "coconut-76", amount: 25 },
        { oilId: "shea", amount: 20 },
        { oilId: "cocoa", amount: 10 },
        { oilId: "avocado", amount: 5 },
        { oilId: "castor", amount: 5 },
      ],
    }),
  },
  {
    id: "liquid-castile",
    name: "Liquid castile",
    blurb: "Olive and potassium hydroxide, cooked to a paste and diluted. The classic liquid soap.",
    draft: draft({
      name: "Liquid castile",
      kind: "liquid",
      mode: "percent",
      batchGrams: 500,
      superfat: 0,
      waterMethod: "ratio",
      waterValue: 3,
      kohPurity: 90,
      dilute: true,
      dilutePercent: 40,
      fragrancePercent: 0,
      lines: [{ oilId: "olive", amount: 100 }],
    }),
  },
];

export const EVERYDAY = STARTERS[0].draft;
