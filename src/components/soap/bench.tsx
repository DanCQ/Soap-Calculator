import { Info, Plus, X } from "lucide-react";
import { getOil } from "@/lib/soap/oils";
import { STARTERS } from "@/lib/soap/starters";
import { gramsOf, percentSum, useSoapStore } from "@/lib/soap/store";
import { formatPercent, formatWeight, fromDisplay, toDisplay, unitWord } from "@/lib/soap/format";
import type { EntryMode, Unit, WaterMethod } from "@/lib/soap/types";
import { Button, Choice, NumericField, RangeField, TextField } from "./parts";

const BATCHES = [
  { label: "500 g", grams: 500 },
  { label: "1 kg", grams: 1000 },
  { label: "16 oz", grams: 16 * 28.349523125 },
  { label: "32 oz", grams: 32 * 28.349523125 },
];

export function Bench() {
  const draft = useSoapStore((state) => state.draft);
  const patch = useSoapStore((state) => state.patch);
  const setKind = useSoapStore((state) => state.setKind);
  const setMode = useSoapStore((state) => state.setMode);
  const setBatchGrams = useSoapStore((state) => state.setBatchGrams);
  const setLine = useSoapStore((state) => state.setLine);
  const removeOil = useSoapStore((state) => state.removeOil);
  const balance = useSoapStore((state) => state.balance);
  const setAddOpen = useSoapStore((state) => state.setAddOpen);
  const setOilId = useSoapStore((state) => state.setOilId);
  const loadStarter = useSoapStore((state) => state.loadStarter);

  const digits = draft.unit === "oz" ? 3 : 2;
  const sum = percentSum(draft);
  const off = draft.mode === "percent" && Math.abs(sum - 100) > 0.15;
  const oilGrams = gramsOf(draft).reduce((total, line) => total + line.grams, 0);

  return (
    <section className="grid gap-5" aria-labelledby="formula-heading">
      <div>
        <h2 id="formula-heading" className="text-2xl font-medium">
          Formula
        </h2>
        <p className="mt-1 text-muted">
          Solid bars use sodium hydroxide. Liquid soap uses potassium hydroxide, then a dilution.
        </p>
      </div>

      <Choice
        label="Soap type"
        value={draft.kind}
        onChange={(value) => setKind(value === "liquid" ? "liquid" : "solid")}
        options={[
          { value: "solid", title: "Solid bar", detail: "Sodium hydroxide" },
          { value: "liquid", title: "Liquid soap", detail: "Potassium hydroxide" },
        ]}
      />

      <TextField
        label="Recipe name"
        value={draft.name}
        onChange={(name) => patch({ name })}
        placeholder="Everyday bar"
      />

      <label className="block">
        <span className="mb-1 block text-sm font-medium text-muted">Start from</span>
        <select
          className="h-11 w-full rounded-sm border border-line bg-paper px-3"
          value=""
          onChange={(event) => {
            if (event.target.value) loadStarter(event.target.value);
          }}
        >
          <option value="">Choose a starter formula</option>
          {STARTERS.map((starter) => (
            <option key={starter.id} value={starter.id}>
              {starter.name}
            </option>
          ))}
        </select>
      </label>

      <div className="grid gap-3">
        <div className="grid gap-3 fold-fields">
          <NumericField
            label={draft.mode === "percent" ? "Oil batch" : "Scale oils to"}
            value={toDisplay(draft.mode === "percent" ? draft.batchGrams : oilGrams || draft.batchGrams, draft.unit)}
            min={draft.unit === "oz" ? 0.1 : 1}
            max={draft.unit === "oz" ? 400 : 20000}
            digits={digits}
            suffix={unitWord(draft.unit)}
            onChange={(value) => setBatchGrams(fromDisplay(value, draft.unit))}
          />
          <div>
            <span className="mb-1 block text-sm font-medium text-muted">Units and entry</span>
            <div className="grid grid-cols-2 gap-2">
              <Choice
                label="Units"
                value={draft.unit}
                onChange={(value) => patch({ unit: value as Unit })}
                options={[
                  { value: "g", title: "Grams" },
                  { value: "oz", title: "Ounces" },
                ]}
              />
            </div>
          </div>
        </div>
        <div className="flex flex-wrap gap-2">
          {BATCHES.map((batch) => (
            <Button key={batch.label} type="button" onClick={() => setBatchGrams(batch.grams)}>
              {batch.label}
            </Button>
          ))}
        </div>
        <Choice
          label="How oils are entered"
          value={draft.mode}
          onChange={(value) => setMode(value as EntryMode)}
          options={[
            { value: "percent", title: "By percent" },
            { value: "weight", title: "By weight" },
          ]}
        />
      </div>

      <div>
        <div className="mb-2 flex items-end justify-between gap-3">
          <h3 className="text-xl font-medium">Oils</h3>
          <p className={`tabular-nums text-sm font-medium ${off ? "text-caution" : "text-muted"}`}>
            {draft.mode === "percent" ? `${formatPercent(sum)}% of the batch` : `${formatWeight(oilGrams, draft.unit)} ${unitWord(draft.unit)}`}
          </p>
        </div>
        {off ? (
          <div className="mb-3 flex flex-wrap items-center justify-between gap-2 rounded-md bg-caution-soft px-3 py-3 text-sm">
            <p>These percents {sum < 100 ? "don’t fill" : "overshoot"} the batch. Lye follows the oils you typed, not an assumed 100%.</p>
            <Button type="button" tone="primary" onClick={() => balance()}>
              Balance to 100%
            </Button>
          </div>
        ) : null}
        <ul className="divide-y divide-line border-y border-line">
          {draft.lines.map((line) => {
            const oil = getOil(line.oilId);
            if (!oil) return null;
            const grams = draft.mode === "weight" ? line.amount : (draft.batchGrams * line.amount) / 100;
            const pct = draft.mode === "percent" ? line.amount : oilGrams > 0 ? (grams / oilGrams) * 100 : 0;
            return (
              <li key={line.oilId} className="py-3">
                <div className="flex items-start justify-between gap-2">
                  <div className="min-w-0">
                    <p className="font-medium">{oil.name}</p>
                    <p className="text-sm text-muted">{oil.summary}</p>
                  </div>
                  <div className="flex shrink-0">
                    <button
                      type="button"
                      className="grid size-11 place-items-center rounded-sm text-ink"
                      aria-label={`About ${oil.name}`}
                      onClick={() => setOilId(oil.id)}
                    >
                      <Info className="size-5" aria-hidden="true" />
                    </button>
                    <button
                      type="button"
                      className="grid size-11 place-items-center rounded-sm text-caution"
                      aria-label={`Remove ${oil.name}`}
                      onClick={() => removeOil(oil.id)}
                    >
                      <X className="size-5" aria-hidden="true" />
                    </button>
                  </div>
                </div>
                <div className="mt-2 grid grid-cols-2 gap-2">
                  <NumericField
                    label={draft.mode === "percent" ? "Percent" : `Weight (${unitWord(draft.unit)})`}
                    value={draft.mode === "percent" ? line.amount : toDisplay(line.amount, draft.unit)}
                    min={0}
                    max={draft.mode === "percent" ? 100 : draft.unit === "oz" ? 400 : 20000}
                    digits={draft.mode === "percent" ? 1 : digits}
                    suffix={draft.mode === "percent" ? "%" : unitWord(draft.unit)}
                    onChange={(value) =>
                      setLine(oil.id, draft.mode === "percent" ? value : fromDisplay(value, draft.unit))
                    }
                  />
                  <p className="self-end pb-2 text-right tabular-nums text-sm text-muted">
                    {draft.mode === "percent"
                      ? `${formatWeight(grams, draft.unit)} ${unitWord(draft.unit)}`
                      : `${formatPercent(pct)}%`}
                  </p>
                </div>
              </li>
            );
          })}
        </ul>
        {draft.lines.length === 0 ? (
          <p className="mt-3 text-muted">Add at least one oil. The lye number stays blank until you do.</p>
        ) : null}
        <Button type="button" tone="primary" className="mt-3 w-full" onClick={() => setAddOpen(true)}>
          <Plus className="size-5" aria-hidden="true" />
          Add an oil
        </Button>
      </div>

      <RangeField
        label="Superfat"
        value={draft.superfat}
        min={0}
        max={20}
        step={0.5}
        display={`${draft.superfat.toFixed(1)}%`}
        onChange={(superfat) => patch({ superfat })}
      />
      <p className="text-sm text-muted">
        Superfat is oil left unsaponified. It makes a bar milder and covers the gap if a bottle’s real SAP is a
        little higher than the average. Five percent is the usual start for a bar. Liquid soap is often 0–3%.
      </p>

      <div className="grid gap-3">
        <label className="block">
          <span className="mb-1 block text-sm font-medium text-muted">Water</span>
          <select
            className="h-11 w-full rounded-sm border border-line bg-paper px-3"
            value={draft.waterMethod}
            onChange={(event) => {
              const waterMethod = event.target.value as WaterMethod;
              const waterValue = waterMethod === "oilPercent" ? 38 : waterMethod === "concentration" ? 33 : 2;
              patch({ waterMethod, waterValue: draft.kind === "liquid" && waterMethod === "ratio" ? 3 : waterValue });
            }}
          >
            <option value="oilPercent">Percent of the oils</option>
            <option value="concentration">Lye concentration</option>
            <option value="ratio">Water-to-lye ratio</option>
          </select>
        </label>
        {draft.waterMethod === "oilPercent" ? (
          <NumericField
            label="Water as a percent of oils"
            value={draft.waterValue}
            min={15}
            max={80}
            digits={0}
            suffix="%"
            onChange={(waterValue) => patch({ waterValue })}
          />
        ) : null}
        {draft.waterMethod === "concentration" ? (
          <NumericField
            label="Lye concentration"
            value={draft.waterValue}
            min={20}
            max={50}
            digits={0}
            suffix="%"
            onChange={(waterValue) => patch({ waterValue })}
          />
        ) : null}
        {draft.waterMethod === "ratio" ? (
          <NumericField
            label="Parts water per 1 part lye"
            value={draft.waterValue}
            min={0.8}
            max={6}
            digits={2}
            suffix=": 1"
            onChange={(waterValue) => patch({ waterValue })}
          />
        ) : null}
        <p className="text-sm text-muted">
          {draft.waterMethod === "oilPercent"
            ? "38% of the oils is the old full-water default. It traces slowly and takes longer to unmold."
            : draft.waterMethod === "concentration"
              ? "Concentration is lye divided by lye plus water. 33% is a common bar. Higher traces faster and can be harder to dissolve."
              : "A 2:1 water-to-lye ratio is about 33% concentration. Liquid paste often starts nearer 3:1, then gets a second dilution."}
        </p>
      </div>

      {draft.kind === "liquid" ? (
        <div className="grid gap-3 rounded-md bg-accent-soft p-3">
          <NumericField
            label="KOH purity"
            value={draft.kohPurity}
            min={50}
            max={100}
            digits={0}
            suffix="%"
            onChange={(kohPurity) => patch({ kohPurity })}
          />
          <p className="text-sm">
            Most flake and pellet potassium hydroxide is about 90% pure. The weighed number is higher than the pure
            KOH the oils require, so the batch is not accidentally lye-heavy.
          </p>
          <label className="flex min-h-11 items-center gap-3">
            <input
              type="checkbox"
              className="size-5 accent-accent"
              checked={draft.dilute}
              onChange={(event) => patch({ dilute: event.target.checked })}
            />
            <span>Add dilution water after the paste cooks</span>
          </label>
          {draft.dilute ? (
            <NumericField
              label="Finished soap concentration"
              value={draft.dilutePercent}
              min={15}
              max={70}
              digits={0}
              suffix="%"
              onChange={(dilutePercent) => patch({ dilutePercent })}
            />
          ) : null}
        </div>
      ) : null}

      <div className="grid gap-3">
        <NumericField
          label="Fragrance, percent of oils"
          value={draft.fragrancePercent}
          min={0}
          max={10}
          digits={1}
          suffix="%"
          onChange={(fragrancePercent) => patch({ fragrancePercent })}
        />
        {draft.fragrancePercent > 0 ? (
          <TextField
            label="Fragrance name"
            value={draft.fragranceName}
            placeholder="Lavender essential oil"
            onChange={(fragranceName) => patch({ fragranceName })}
          />
        ) : null}
        <p className="text-sm text-muted">
          Optional. A lot of bars use about 3% of the oil weight. Check the supplier’s skin-safe rate. Liquid soap
          usually takes less, added after dilution.
        </p>
      </div>

      <label className="block">
        <span className="mb-1 block text-sm font-medium text-muted">Notes</span>
        <textarea
          className="min-h-24 w-full rounded-sm border border-line bg-paper px-3 py-2 text-ink outline-none"
          value={draft.notes}
          maxLength={1000}
          placeholder="Mold, cure, what you would change next time."
          onChange={(event) => patch({ notes: event.target.value })}
        />
      </label>
    </section>
  );
}
