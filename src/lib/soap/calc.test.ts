import assert from "node:assert/strict";
import { test } from "node:test";
import { calculate } from "./calc.ts";

test("everyday bar lye, water, and properties", () => {
  const result = calculate({
    kind: "solid",
    lines: [
      { oilId: "olive", grams: 200 },
      { oilId: "coconut-76", grams: 150 },
      { oilId: "shea", grams: 75 },
      { oilId: "cocoa", grams: 50 },
      { oilId: "castor", grams: 25 },
    ],
    superfat: 5,
    waterMethod: "oilPercent",
    waterValue: 38,
    kohPurity: 90,
    dilute: false,
    dilutePercent: 40,
    fragrancePercent: 0,
  });

  assert.equal(result.lyeFormula, "NaOH");
  assert.ok(Math.abs(result.pureLye - 74.15) < 0.001, `pure ${result.pureLye}`);
  assert.ok(Math.abs(result.lye - 70.4425) < 0.001, `lye ${result.lye}`);
  assert.ok(Math.abs(result.water - 190) < 0.001);
  assert.ok(result.lyeConcentration !== null && Math.abs(result.lyeConcentration - 27.0458) < 0.01);
  assert.ok(result.qualities.hardness !== null && Math.abs(result.qualities.hardness - 43.35) < 0.02);
  assert.ok(result.qualities.cleansing !== null && Math.abs(result.qualities.cleansing - 20.1) < 0.02);
  assert.ok(result.qualities.conditioning !== null && Math.abs(result.qualities.conditioning - 52.6) < 0.02);
  assert.ok(result.qualities.bubbly !== null && Math.abs(result.qualities.bubbly - 24.6) < 0.02);
  assert.ok(result.qualities.creamy !== null && Math.abs(result.qualities.creamy - 27.75) < 0.02);
  assert.ok(result.qualities.iodine !== null && Math.abs(result.qualities.iodine - 53.85) < 0.02);
  assert.ok(result.qualities.ins !== null && Math.abs(result.qualities.ins - 157.25) < 0.02);
  assert.equal(
    result.warnings.some((warning) => warning.level === "caution"),
    false,
  );
});

test("liquid KOH purity, ratio, and dilution", () => {
  const result = calculate({
    kind: "liquid",
    lines: [
      { oilId: "olive", grams: 200 },
      { oilId: "coconut-76", grams: 150 },
      { oilId: "shea", grams: 75 },
      { oilId: "cocoa", grams: 50 },
      { oilId: "castor", grams: 25 },
    ],
    superfat: 0,
    waterMethod: "ratio",
    waterValue: 3,
    kohPurity: 90,
    dilute: true,
    dilutePercent: 40,
    fragrancePercent: 0,
  });

  assert.equal(result.lyeFormula, "KOH");
  assert.ok(Math.abs(result.pureLye - 104.175) < 0.001, `pure ${result.pureLye}`);
  assert.ok(Math.abs(result.lye - 115.75) < 0.001, `flakes ${result.lye}`);
  assert.ok(Math.abs(result.water - 347.25) < 0.001, `water ${result.water}`);
  assert.ok(Math.abs(result.dilutionWater - 576.375) < 0.02, `dilution ${result.dilutionWater}`);
});

test("jojoba uses its low SAP, not olive", () => {
  const result = calculate({
    kind: "solid",
    lines: [{ oilId: "jojoba", grams: 100 }],
    superfat: 0,
    waterMethod: "concentration",
    waterValue: 33,
    kohPurity: 90,
    dilute: false,
    dilutePercent: 40,
    fragrancePercent: 0,
  });
  assert.ok(Math.abs(result.lye - 6.6) < 0.001);
});
