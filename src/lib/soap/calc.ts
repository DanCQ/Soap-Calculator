import { getOil } from "./oils.ts";
import type {
  FattyAcids,
  Oil,
  Qualities,
  RecipeResult,
  RecipeWarning,
  SoapKind,
  WaterMethod,
} from "./types.ts";

export type CalcInput = {
  kind: SoapKind;
  lines: { oilId: string; grams: number }[];
  superfat: number;
  waterMethod: WaterMethod;
  waterValue: number;
  kohPurity: number;
  dilute: boolean;
  dilutePercent: number;
  fragrancePercent: number;
  /** Intended oil weight. When set, a short or long batch is flagged. */
  targetOilGrams?: number;
};

const RANGES = {
  hardness: [29, 54],
  cleansing: [12, 22],
  conditioning: [44, 69],
  bubbly: [14, 46],
  creamy: [16, 48],
  iodine: [41, 70],
  ins: [136, 165],
} as const;

function clamp(n: number, min: number, max: number): number {
  if (!Number.isFinite(n)) return min;
  return Math.min(max, Math.max(min, n));
}

function emptyAcids(): FattyAcids {
  return {
    lauric: 0,
    myristic: 0,
    palmitic: 0,
    stearic: 0,
    ricinoleic: 0,
    oleic: 0,
    linoleic: 0,
    linolenic: 0,
  };
}

function sapFor(oil: Oil, kind: SoapKind): number {
  return kind === "liquid" ? oil.sapKoh : oil.sapNaoh;
}

type Weighted = { grams: number; oil: Oil };

function weighted(rows: Weighted[], pick: (oil: Oil) => number, onlyKnown: boolean): number | null {
  let weight = 0;
  let sum = 0;
  for (const row of rows) {
    if (row.grams <= 0) continue;
    if (onlyKnown && !row.oil.acidsKnown) continue;
    weight += row.grams;
    sum += row.grams * pick(row.oil);
  }
  if (weight <= 0) return null;
  return sum / weight;
}

function qualitiesOf(rows: Weighted[]): { qualities: Qualities; fattyAcids: FattyAcids | null; knownShare: number } {
  const oilTotal = rows.reduce((sum, row) => sum + Math.max(0, row.grams), 0);
  const known = rows.reduce((sum, row) => sum + (row.oil.acidsKnown ? Math.max(0, row.grams) : 0), 0);
  const acids = emptyAcids();
  const keys = Object.keys(acids) as (keyof FattyAcids)[];
  if (known > 0) {
    for (const key of keys) {
      acids[key] = weighted(rows, (oil) => oil.fattyAcids[key], true) ?? 0;
    }
  }
  const qualities: Qualities = {
    hardness: weighted(rows, (o) => o.fattyAcids.lauric + o.fattyAcids.myristic + o.fattyAcids.palmitic + o.fattyAcids.stearic, true),
    cleansing: weighted(rows, (o) => o.fattyAcids.lauric + o.fattyAcids.myristic, true),
    conditioning: weighted(
      rows,
      (o) => o.fattyAcids.oleic + o.fattyAcids.linoleic + o.fattyAcids.linolenic + o.fattyAcids.ricinoleic,
      true,
    ),
    bubbly: weighted(rows, (o) => o.fattyAcids.lauric + o.fattyAcids.myristic + o.fattyAcids.ricinoleic, true),
    creamy: weighted(rows, (o) => o.fattyAcids.palmitic + o.fattyAcids.stearic + o.fattyAcids.ricinoleic, true),
    iodine: weighted(rows, (o) => o.iodine, false),
    ins: weighted(rows, (o) => o.ins, false),
    linoleic: known > 0 ? acids.linoleic : null,
    linolenic: known > 0 ? acids.linolenic : null,
  };
  return {
    qualities,
    fattyAcids: known > 0 ? acids : null,
    knownShare: oilTotal > 0 ? known / oilTotal : 0,
  };
}

function rangeNote(id: string, label: string, value: number | null, low: string, high: string): RecipeWarning | null {
  if (value === null) return null;
  const [min, max] = RANGES[id as keyof typeof RANGES];
  if (value < min) return { id, level: "note", text: `${label} is ${value.toFixed(0)}, under the usual ${min}–${max}. ${low}` };
  if (value > max) return { id, level: "caution", text: `${label} is ${value.toFixed(0)}, over the usual ${min}–${max}. ${high}` };
  return null;
}

export function calculate(input: CalcInput): RecipeResult {
  const superfat = clamp(input.superfat, 0, 20);
  const purity = clamp(input.kohPurity, 50, 100) / 100;
  const purityDivisor = input.kind === "liquid" ? purity : 1;
  const sfKeep = 1 - superfat / 100;

  const rows = input.lines
    .map((line) => {
      const oil = getOil(line.oilId);
      if (!oil) return null;
      const grams = Math.max(0, line.grams);
      const pureLye = grams * sapFor(oil, input.kind);
      return { oil, grams, pureLye, percent: 0 };
    })
    .filter((row): row is NonNullable<typeof row> => row !== null);

  const oilTotal = rows.reduce((sum, row) => sum + row.grams, 0);
  for (const row of rows) {
    row.percent = oilTotal > 0 ? (row.grams / oilTotal) * 100 : 0;
  }

  const pureLye = rows.reduce((sum, row) => sum + row.pureLye, 0);
  const lye = oilTotal > 0 ? (pureLye / purityDivisor) * sfKeep : 0;

  let water = 0;
  if (oilTotal > 0 && lye > 0) {
    if (input.waterMethod === "oilPercent") {
      const pct = clamp(input.waterValue, 15, 80);
      water = oilTotal * (pct / 100);
    } else if (input.waterMethod === "concentration") {
      const conc = clamp(input.waterValue, 20, 50) / 100;
      water = lye * ((1 - conc) / conc);
    } else {
      const ratio = clamp(input.waterValue, 0.8, 6);
      water = lye * ratio;
    }
  }

  const solution = lye + water;
  const lyeConcentration = solution > 0 ? (lye / solution) * 100 : null;
  const waterLyeRatio = lye > 0 ? water / lye : null;
  const waterOilPercent = oilTotal > 0 ? (water / oilTotal) * 100 : null;

  let dilutionWater = 0;
  let dilutionNote: string | null = null;
  if (input.kind === "liquid" && input.dilute && oilTotal > 0 && lye > 0) {
    const target = clamp(input.dilutePercent, 10, 70) / 100;
    const solids = oilTotal + lye;
    const finished = solids / target;
    const extra = finished - solids - water;
    if (extra > 0.05) {
      dilutionWater = extra;
    } else {
      dilutionWater = 0;
      dilutionNote =
        "The initial water already makes a thinner soap than the dilution target. Lower the water ratio, or lower the target percent, if you wanted a second dilution step.";
    }
  }

  const fragrance = oilTotal > 0 ? oilTotal * (clamp(input.fragrancePercent, 0, 10) / 100) : 0;
  const totalWeight = oilTotal + lye + water + dilutionWater + fragrance;

  const { qualities, fattyAcids, knownShare } = qualitiesOf(rows);
  const warnings: RecipeWarning[] = [];

  if (input.targetOilGrams && input.targetOilGrams > 0 && oilTotal > 0) {
    const gap = input.targetOilGrams - oilTotal;
    if (Math.abs(gap) > Math.max(0.5, input.targetOilGrams * 0.005)) {
      warnings.push({
        id: "batch-short",
        level: "caution",
        text:
          gap > 0
            ? `The oils add up to less than the batch. You are making ${gap.toFixed(1)} g less oil than the batch size, and the lye matches only the oils you entered.`
            : `The oils add up to more than the batch size. The lye matches the oils on the list, not the batch number.`,
      });
    }
  }

  if (oilTotal > 0) {
    for (const row of rows) {
      if (row.oil.overuse && row.percent > row.oil.usageMax + 0.4) {
        warnings.push({
          id: `over-${row.oil.id}`,
          level: "caution",
          text: `${row.oil.name} is ${row.percent.toFixed(0)}% of the oils. Usual range is ${row.oil.usageMin}–${row.oil.usageMax}%. ${row.oil.overuse}`,
        });
      }
    }

    const push = (warning: RecipeWarning | null) => {
      if (warning) warnings.push(warning);
    };
    push(
      rangeNote(
        "hardness",
        "Hardness",
        qualities.hardness,
        "The bar may stay soft and take longer to unmold. A hard oil, a butter, or a longer cure will help.",
        "Very hard numbers can mean a brittle bar that cracks when you cut it.",
      ),
    );
    push(
      rangeNote(
        "cleansing",
        "Cleansing",
        qualities.cleansing,
        "The bar will be gentle and the bubbles quieter. That is normal for castile and for many tallow or lard soaps.",
        "The bar may feel stripping, especially on the face. Lauric oils — coconut, palm kernel, babassu, murumuru — are the usual cause.",
      ),
    );
    push(
      rangeNote(
        "conditioning",
        "Conditioning",
        qualities.conditioning,
        "The bar may feel clean but not rich. More olive, shea, avocado, lard, or tallow would raise it.",
        "Very high conditioning often comes with a softer bar.",
      ),
    );
    push(
      rangeNote(
        "bubbly",
        "Bubbly lather",
        qualities.bubbly,
        "Bubbles will be quiet. A little castor or a lauric oil wakes them up.",
        "Lather will be big and fast, and can lean drying if cleansing is also high.",
      ),
    );
    push(
      rangeNote(
        "creamy",
        "Creamy lather",
        qualities.creamy,
        "Lather may rinse thin rather than dense. Palm, cocoa, shea, lard, or tallow thicken it.",
        "Lather will be dense. Very high creamy numbers sometimes mean less foam, not more.",
      ),
    );
    push(
      rangeNote(
        "iodine",
        "Iodine",
        qualities.iodine,
        "The bar will be hard and very stable, sometimes brittle.",
        "The bar is softer and more likely to go rancid. Prefer high-oleic oils over regular sunflower, grapeseed, soy, or hemp.",
      ),
    );
    push(
      rangeNote(
        "ins",
        "INS",
        qualities.ins,
        "Under 136 often means a softer soap. Castile lives near 105 and is still a real soap — treat INS as a guide, not a law.",
        "Expect a hard bar. Very high INS, the way 100% coconut is near 258, can also mean a harsh one.",
      ),
    );

    if (
      qualities.linoleic !== null &&
      qualities.linolenic !== null &&
      qualities.linoleic + qualities.linolenic > 15
    ) {
      warnings.push({
        id: "dos",
        level: "caution",
        text: `Linoleic and linolenic acids together are ${(qualities.linoleic + qualities.linolenic).toFixed(0)}%, over 15%. That raises the chance of orange spots as the bar ages. Cure it cool and dark, and do not wrap it airtight while it cures.`,
      });
    }

    if (input.kind === "solid" && superfat < 3) {
      warnings.push({
        id: "sf-low",
        level: "note",
        text: "Superfat is under 3%. There is little buffer if an oil’s real SAP runs higher than the average. Five percent is the usual margin for a bar.",
      });
    }
    if (input.kind === "solid" && superfat > 10) {
      warnings.push({
        id: "sf-high",
        level: "note",
        text: "Superfat over 10% feels rich and can soften the bar and shorten its life. Fine for a face bar, generous for a family hand soap.",
      });
    }
    if (input.kind === "liquid" && superfat > 3) {
      warnings.push({
        id: "sf-liquid",
        level: "caution",
        text: "Liquid soap above about 3% superfat often stays cloudy or weeps oil. Many liquid recipes use 0–2%.",
      });
    }
    if (lyeConcentration !== null && lyeConcentration > 40) {
      warnings.push({
        id: "conc-high",
        level: "caution",
        text: `Lye concentration is ${lyeConcentration.toFixed(0)}%. It may not fully dissolve, and it will trace fast. Most bars sit between 28% and 35%. Liquid paste is often nearer a 3:1 water-to-KOH ratio.`,
      });
    }
    if (lyeConcentration !== null && lyeConcentration < 25 && input.kind === "solid") {
      warnings.push({
        id: "conc-low",
        level: "note",
        text: "This is a water-heavy bar. It will trace slowly, stay soft longer, and may warp as it dries. That is workable, just slower.",
      });
    }
    if (input.fragrancePercent > 5) {
      warnings.push({
        id: "fragrance",
        level: "caution",
        text: "Fragrance over 5% of the oils can seize, separate, or irritate. Use the supplier’s skin-safe rate. Bars often land near 3%; liquid soap usually less.",
      });
    }
    if (input.kind === "liquid" && fattyAcids) {
      const hardFa = fattyAcids.palmitic + fattyAcids.stearic;
      if (hardFa > 35) {
        warnings.push({
          id: "liquid-cloud",
          level: "note",
          text: "This blend is rich in palmitic and stearic acids. Liquid soap made from it often turns cloudy or pearly instead of clear.",
        });
      }
    }
    if (knownShare < 0.999 && knownShare > 0) {
      warnings.push({
        id: "wax-ignore",
        level: "note",
        text: "Beeswax is left out of the property bars. It still firms the bar and dulls lather. The lye number does include it.",
      });
    }
  }

  const balanced =
    oilTotal > 0 &&
    warnings.every((warning) => warning.level !== "caution" || warning.id === "batch-short");

  return {
    oilTotal,
    pureLye,
    lye,
    lyeName: input.kind === "liquid" ? "Potassium hydroxide" : "Sodium hydroxide",
    lyeFormula: input.kind === "liquid" ? "KOH" : "NaOH",
    water,
    lyeConcentration,
    waterLyeRatio,
    waterOilPercent,
    dilutionWater,
    dilutionNote,
    fragrance,
    totalWeight,
    qualities,
    fattyAcids,
    knownShare,
    warnings,
    rows,
    balanced,
  };
}

export function qualitiesForOil(oil: Oil): Qualities {
  return qualitiesOf([{ grams: 100, oil }]).qualities;
}

export const QUALITY_RANGES = RANGES;
