import { calculate } from "./calc";
import { gramsOf } from "./store";
import { formatPercent, formatWeight, unitWord } from "./format";
import type { Draft } from "./types";

export function describeRecipe(draft: Draft): string {
  const result = calculate({
    kind: draft.kind,
    lines: gramsOf(draft),
    superfat: draft.superfat,
    waterMethod: draft.waterMethod,
    waterValue: draft.waterValue,
    kohPurity: draft.kohPurity,
    dilute: draft.dilute,
    dilutePercent: draft.dilutePercent,
    fragrancePercent: draft.fragrancePercent,
  });
  const unit = draft.unit;
  const lines = [
    `Soap — ${draft.name || "Untitled recipe"}`,
    `${draft.kind === "liquid" ? "Liquid soap" : "Solid bar"} · ${result.lyeFormula} · ${draft.superfat}% superfat`,
    `Oils ${formatWeight(result.oilTotal, unit)} ${unitWord(unit)}`,
    "",
  ];
  for (const row of result.rows) {
    lines.push(
      `${row.oil.name} — ${formatWeight(row.grams, unit)} ${unitWord(unit)} (${formatPercent(row.percent)}%)`,
    );
  }
  lines.push(
    "",
    `${result.lyeName} — ${formatWeight(result.lye, unit)} ${unitWord(unit)}`,
  );
  if (draft.kind === "liquid") {
    lines.push(`KOH purity ${draft.kohPurity}% (pure KOH before the purity adjustment: ${formatWeight(result.pureLye * (1 - draft.superfat / 100), unit)} ${unitWord(unit)})`);
  }
  lines.push(
    `Water for the lye — ${formatWeight(result.water, unit)} ${unitWord(unit)}`,
    result.lyeConcentration !== null ? `Lye concentration ${result.lyeConcentration.toFixed(1)}%` : "",
    result.waterLyeRatio !== null ? `Water:lye ${result.waterLyeRatio.toFixed(2)} : 1` : "",
  );
  if (draft.kind === "liquid" && draft.dilute) {
    lines.push(`Dilution water — ${formatWeight(result.dilutionWater, unit)} ${unitWord(unit)} to about ${draft.dilutePercent}% soap`);
  }
  if (result.fragrance > 0) {
    lines.push(
      `${draft.fragranceName || "Fragrance"} — ${formatWeight(result.fragrance, unit)} ${unitWord(unit)} (${draft.fragrancePercent}% of oils)`,
    );
  }
  const q = result.qualities;
  lines.push(
    "",
    "Properties (usual ranges in parentheses)",
    q.hardness !== null ? `Hardness ${q.hardness.toFixed(0)} (29–54)` : "",
    q.cleansing !== null ? `Cleansing ${q.cleansing.toFixed(0)} (12–22)` : "",
    q.conditioning !== null ? `Conditioning ${q.conditioning.toFixed(0)} (44–69)` : "",
    q.bubbly !== null ? `Bubbly lather ${q.bubbly.toFixed(0)} (14–46)` : "",
    q.creamy !== null ? `Creamy lather ${q.creamy.toFixed(0)} (16–48)` : "",
    q.iodine !== null ? `Iodine ${q.iodine.toFixed(0)} (41–70)` : "",
    q.ins !== null ? `INS ${q.ins.toFixed(0)} (136–165)` : "",
    "",
    draft.notes ? `Notes: ${draft.notes}` : "",
    "SAP values are published averages. Weigh lye to the hundredth of a gram if you can.",
    "Add lye to water, never water to lye. Wear gloves and eye protection.",
  );
  return lines.filter((line) => line !== "").join("\n");
}
