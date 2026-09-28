import { useState } from "react";
import { calculate, QUALITY_RANGES } from "@/lib/soap/calc";
import { formatFixed, formatPercent, formatWeight, unitWord } from "@/lib/soap/format";
import { describeRecipe } from "@/lib/soap/recipe-text";
import { gramsOf, useSoapStore } from "@/lib/soap/store";
import { Button, QualityMeters } from "./parts";

export function useResult() {
  const draft = useSoapStore((state) => state.draft);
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
  return { draft, result };
}

export function Results({ dock = false }: { dock?: boolean }) {
  const { draft, result } = useResult();
  const save = useSoapStore((state) => state.save);
  const saveCopy = useSoapStore((state) => state.saveCopy);
  const unit = draft.unit;
  const word = unitWord(unit);
  const [copied, setCopied] = useState(false);
  const hasOils = result.oilTotal > 0;
  const cautions = result.warnings.filter((warning) => warning.level === "caution");
  const notes = result.warnings.filter((warning) => warning.level === "note");
  const inRange =
    hasOils &&
    (["hardness", "cleansing", "conditioning", "bubbly", "creamy", "iodine", "ins"] as const).every((key) => {
      const value = result.qualities[key];
      if (value === null) return true;
      const [min, max] = QUALITY_RANGES[key];
      return value >= min && value <= max;
    });

  if (dock) {
    return (
      <div className="page flex items-center justify-between gap-3 py-3">
        <div>
          <p className="text-sm text-muted">{hasOils ? result.lyeFormula : "Lye"}</p>
          <p className="font-display text-2xl tabular-nums leading-none" aria-live="polite">
            {hasOils ? formatWeight(result.lye, unit) : "—"}
            <span className="ml-1 font-sans text-base text-muted">{hasOils ? word : ""}</span>
          </p>
        </div>
        <div className="text-right">
          <p className="text-sm text-muted">Water</p>
          <p className="font-display text-2xl tabular-nums leading-none">
            {hasOils ? formatWeight(result.water, unit) : "—"}
            <span className="ml-1 font-sans text-base text-muted">{hasOils ? word : ""}</span>
          </p>
        </div>
      </div>
    );
  }

  async function copy() {
    try {
      await navigator.clipboard.writeText(describeRecipe(draft));
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2000);
    } catch {
      setCopied(false);
    }
  }

  return (
    <section className="grid gap-5 rounded-xl border border-line bg-surface p-4" aria-labelledby="results-heading">
      <div>
        <h2 id="results-heading" className="text-2xl font-medium">
          {hasOils ? result.lyeName : "Lye"}
        </h2>
        <p className="mt-2 font-display text-4xl tabular-nums leading-none" aria-live="polite">
          {hasOils ? formatWeight(result.lye, unit) : "—"}
          <span className="ml-2 font-sans text-lg text-muted">{hasOils ? word : ""}</span>
        </p>
        <p className="mt-2 text-sm text-caution">
          {hasOils
            ? "Add the lye to the water. Never the other way around. Wear gloves and eye protection."
            : "Add an oil to calculate a lye weight."}
        </p>
      </div>

      {hasOils ? (
        <dl className="grid grid-cols-2 gap-3">
          <div>
            <dt className="text-sm text-muted">Water for the lye</dt>
            <dd className="font-display text-2xl tabular-nums">
              {formatWeight(result.water, unit)} {word}
            </dd>
          </div>
          <div>
            <dt className="text-sm text-muted">Concentration</dt>
            <dd className="font-display text-2xl tabular-nums">{formatFixed(result.lyeConcentration, 1)}%</dd>
          </div>
          <div>
            <dt className="text-sm text-muted">Water to lye</dt>
            <dd className="tabular-nums font-medium">{formatFixed(result.waterLyeRatio, 2)} : 1</dd>
          </div>
          <div>
            <dt className="text-sm text-muted">Water vs oils</dt>
            <dd className="tabular-nums font-medium">{formatFixed(result.waterOilPercent, 1)}%</dd>
          </div>
        </dl>
      ) : null}

      {hasOils && draft.kind === "liquid" ? (
        <div className="grid gap-2 text-sm">
          <p>
            Pure KOH before purity and after {draft.superfat}% superfat would be{" "}
            <span className="tabular-nums font-medium">
              {formatWeight(result.pureLye * (1 - draft.superfat / 100), unit)} {word}
            </span>
            . At {draft.kohPurity}% purity you weigh the larger number above.
          </p>
          {draft.dilute ? (
            <p>
              Dilution water:{" "}
              <span className="tabular-nums font-medium">
                {formatWeight(result.dilutionWater, unit)} {word}
              </span>{" "}
              so the finished soap is about {draft.dilutePercent}% oils-plus-KOH.
            </p>
          ) : null}
          {result.dilutionNote ? <p>{result.dilutionNote}</p> : null}
        </div>
      ) : null}

      {hasOils && result.fragrance > 0 ? (
        <p className="text-sm">
          {draft.fragranceName || "Fragrance"}:{" "}
          <span className="tabular-nums font-medium">
            {formatWeight(result.fragrance, unit)} {word}
          </span>{" "}
          ({draft.fragrancePercent}% of the oils).
        </p>
      ) : null}

      {hasOils ? (
        <p className="text-sm text-muted">
          Everything on the counter, oils through fragrance:{" "}
          <span className="tabular-nums font-medium text-ink">
            {formatWeight(result.totalWeight, unit)} {word}
          </span>
          .
        </p>
      ) : null}

      {hasOils ? (
        <div>
          <h3 className="mb-3 text-xl font-medium">What this soap tends to do</h3>
          <QualityMeters qualities={result.qualities} />
          <p className="mt-3 text-sm text-muted">
            The pale band is the usual range. Iodine {formatFixed(result.qualities.iodine, 0)} (usual{" "}
            {QUALITY_RANGES.iodine[0]}–{QUALITY_RANGES.iodine[1]}). INS {formatFixed(result.qualities.ins, 0)} (usual{" "}
            {QUALITY_RANGES.ins[0]}–{QUALITY_RANGES.ins[1]}).
          </p>
        </div>
      ) : null}

      {hasOils && inRange && cautions.length === 0 ? (
        <p className="rounded-md bg-accent-soft px-3 py-3 text-sm">
          This blend sits inside the usual ranges. It can still misbehave if the fragrance seizes or the cure is hot —
          the numbers are a map, not a promise.
        </p>
      ) : null}

      {cautions.map((warning) => (
        <p key={warning.id} className="rounded-md bg-caution-soft px-3 py-3 text-sm">
          {warning.text}
        </p>
      ))}
      {notes.map((warning) => (
        <p key={warning.id} className="rounded-md bg-accent-soft px-3 py-3 text-sm">
          {warning.text}
        </p>
      ))}

      {hasOils ? (
        <details>
          <summary className="min-h-11 py-2 font-medium">Lye by oil</summary>
          <table className="mt-2 w-full text-left text-sm">
            <thead className="text-muted">
              <tr>
                <th className="py-1 font-medium">Oil</th>
                <th className="py-1 text-right font-medium">Weight</th>
                <th className="py-1 text-right font-medium">SAP</th>
                <th className="py-1 text-right font-medium">Lye</th>
              </tr>
            </thead>
            <tbody>
              {result.rows.map((row) => (
                <tr key={row.oil.id} className="border-t border-line">
                  <td className="py-2 pr-2">
                    {row.oil.name}
                    <span className="mt-0.5 block text-muted">{formatPercent(row.percent)}%</span>
                  </td>
                  <td className="py-2 text-right tabular-nums">
                    {formatWeight(row.grams, unit)} {word}
                  </td>
                  <td className="py-2 text-right tabular-nums">
                    {(draft.kind === "liquid" ? row.oil.sapKoh : row.oil.sapNaoh).toFixed(3)}
                  </td>
                  <td className="py-2 text-right tabular-nums">
                    {formatWeight((row.pureLye / (draft.kind === "liquid" ? draft.kohPurity / 100 : 1)) * (1 - draft.superfat / 100), unit)}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
          <p className="mt-2 text-sm text-muted">
            Lye = oil × SAP
            {draft.kind === "liquid" ? " ÷ KOH purity" : ""} × (1 − superfat). SAP values are averages. Weigh to 0.01 g
            and do not round the lye down.
          </p>
        </details>
      ) : null}

      {hasOils ? (
        <details>
          <summary className="min-h-11 py-2 font-medium">
            {draft.kind === "liquid" ? "How to make the liquid soap" : "How to make the bar"}
          </summary>
          {draft.kind === "solid" ? (
            <ol className="mt-2 grid list-decimal gap-2 pl-5 text-sm">
              <li>Wear goggles and gloves. Flush any splash with water for a long time. Do not put vinegar on skin.</li>
              <li>Weigh the water, then add the sodium hydroxide to the water. Stir until it is clear. It will heat up.</li>
              <li>Weigh the oils. Melt butters and hard oils just until they are liquid, then take them off the heat.</li>
              <li>When the oils and the lye solution are both roughly 90–110°F (32–43°C), blend to a light trace.</li>
              <li>Add fragrance at trace if you are using it. Pour, and unmold in a day or two.</li>
              <li>Cure with air for 4–6 weeks. A high-olive bar is better at six months.</li>
            </ol>
          ) : (
            <ol className="mt-2 grid list-decimal gap-2 pl-5 text-sm">
              <li>The same lye rules apply. Potassium hydroxide burns. The weight above is the flakes you put on the scale.</li>
              <li>Dissolve the KOH in the initial water — lye into water. Distilled water keeps the finished soap clearer.</li>
              <li>Combine with the warm oils and cook, in a slow cooker on low or over a double boiler, until the paste is translucent. Stir so it does not scorch. This often takes a few hours.</li>
              <li>Test a dissolved sample for leftover lye with a calibrated meter once it is diluted. Aim near pH 9–10, not 7. Soap is supposed to be alkaline.</li>
              <li>Stir in the dilution water a little at a time. Many liquid soaps clear after they rest overnight.</li>
              <li>Fragrance goes into the diluted soap, not the hot paste, and usually at a lower rate than a bar.</li>
            </ol>
          )}
        </details>
      ) : null}

      <div className="flex flex-wrap gap-2">
        <Button type="button" tone="primary" onClick={() => save()}>
          {draft.savedId ? "Update recipe" : "Save recipe"}
        </Button>
        <Button type="button" onClick={() => saveCopy()}>
          Save a copy
        </Button>
        <Button type="button" onClick={() => void copy()}>
          {copied ? "Copied" : "Copy"}
        </Button>
        <Button type="button" onClick={() => window.print()}>
          Print
        </Button>
      </div>
      <p className="text-sm text-muted">
        Saved recipes stay in this browser on this phone. Copy one if you want a backup. Clearing site data deletes them.
      </p>
    </section>
  );
}
