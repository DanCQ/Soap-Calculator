import { useMemo, useState } from "react";
import * as Dialog from "@radix-ui/react-dialog";
import { X } from "lucide-react";
import { qualitiesForOil } from "@/lib/soap/calc";
import { GROUP_LABEL, GROUP_ORDER, OILS, getOil } from "@/lib/soap/oils";
import { useSoapStore } from "@/lib/soap/store";
import type { Oil, OilGroup } from "@/lib/soap/types";
import { Button, QualityMeters } from "./parts";

export function Library() {
  const [query, setQuery] = useState("");
  const [group, setGroup] = useState<OilGroup | "all">("all");
  const setOilId = useSoapStore((state) => state.setOilId);
  const oils = useMemo(() => {
    const needle = query.trim().toLowerCase();
    return OILS.filter((oil) => {
      if (group !== "all" && oil.group !== group) return false;
      if (!needle) return true;
      return `${oil.name} ${oil.aka ?? ""} ${oil.summary}`.toLowerCase().includes(needle);
    });
  }, [query, group]);

  return (
    <section className="grid gap-4" aria-labelledby="oils-heading">
      <div>
        <h2 id="oils-heading" className="text-2xl font-medium">
          Oils
        </h2>
        <p className="mt-1 text-muted">
          What the common soap fats are, and what they do once they become soap. Open one to add it to the formula.
        </p>
      </div>
      <input
        className="h-11 w-full rounded-sm border border-line bg-surface px-3"
        value={query}
        placeholder="Search oils"
        aria-label="Search oils"
        onChange={(event) => setQuery(event.target.value)}
      />
      <div className="flex flex-wrap gap-2">
        <FilterChip current={group} value="all" onChange={setGroup}>
          All
        </FilterChip>
        {GROUP_ORDER.map((item) => (
          <FilterChip key={item} current={group} value={item} onChange={setGroup}>
            {GROUP_LABEL[item]}
          </FilterChip>
        ))}
      </div>
      <ul className="divide-y divide-line border-y border-line">
        {oils.map((oil) => (
          <li key={oil.id}>
            <button type="button" className="w-full py-3 text-left" onClick={() => setOilId(oil.id)}>
              <span className="flex items-baseline justify-between gap-3">
                <span className="font-medium">{oil.name}</span>
                <span className="shrink-0 text-sm tabular-nums text-muted">SAP {oil.sapNaoh.toFixed(3)}</span>
              </span>
              <span className="mt-1 block text-sm text-muted">
                {GROUP_LABEL[oil.group]} · {oil.summary}
              </span>
            </button>
          </li>
        ))}
      </ul>
      {oils.length === 0 ? <p className="text-muted">No oils match that search.</p> : null}
      <PropertyLegend />
    </section>
  );
}

function FilterChip({
  current,
  value,
  onChange,
  children,
}: {
  current: OilGroup | "all";
  value: OilGroup | "all";
  onChange: (value: OilGroup | "all") => void;
  children: string;
}) {
  const selected = current === value;
  return (
    <button
      type="button"
      className={`press min-h-11 rounded-sm border px-3 ${selected ? "border-accent bg-accent text-accent-fg" : "border-line bg-surface text-ink"}`}
      aria-pressed={selected}
      onClick={() => onChange(value)}
    >
      {children}
    </button>
  );
}

export function PropertyLegend() {
  return (
    <div className="grid gap-3 text-sm">
      <h3 className="text-xl font-medium">How to read the numbers</h3>
      <p>
        <span className="font-medium">SAP</span> is grams of lye per gram of oil. A higher SAP needs more lye. The
        NaOH number is for bars. The KOH number is for liquid soap, before the purity adjustment.
      </p>
      <p>
        <span className="font-medium">Hardness</span> comes from lauric, myristic, palmitic, and stearic acids. Usual
        range 29–54.
      </p>
      <p>
        <span className="font-medium">Cleansing</span> is lauric plus myristic. Usual range 12–22. Higher feels squeaky
        and can dry skin.
      </p>
      <p>
        <span className="font-medium">Conditioning</span> is oleic, linoleic, linolenic, and ricinoleic. Usual range
        44–69. It is the rich feel, not a claim that the bar is a lotion.
      </p>
      <p>
        <span className="font-medium">Bubbly lather</span> is lauric, myristic, and ricinoleic. Usual range 14–46.
      </p>
      <p>
        <span className="font-medium">Creamy lather</span> is palmitic, stearic, and ricinoleic. Usual range 16–48.
      </p>
      <p>
        <span className="font-medium">Iodine</span> tracks softness and shelf life. Lower keeps longer. Usual range
        41–70.
      </p>
      <p>
        <span className="font-medium">INS</span> folds iodine and SAP into one guess. Usual range 136–165. Castile sits
        near 105 and people still love it, so this is a guide, not a law.
      </p>
    </div>
  );
}

export function OilDialog() {
  const oilId = useSoapStore((state) => state.oilId);
  const setOilId = useSoapStore((state) => state.setOilId);
  const addOil = useSoapStore((state) => state.addOil);
  const setView = useSoapStore((state) => state.setView);
  const lines = useSoapStore((state) => state.draft.lines);
  const oil = oilId ? getOil(oilId) : undefined;
  const inRecipe = oil ? lines.some((line) => line.oilId === oil.id) : false;

  return (
    <Dialog.Root open={Boolean(oil)} onOpenChange={(open) => !open && setOilId(null)}>
      <Dialog.Portal>
        <Dialog.Overlay className="sheet-overlay" />
        <Dialog.Content className="sheet" aria-describedby="oil-about">
          {oil ? <OilBody oil={oil} inRecipe={inRecipe} onAdd={() => addOil(oil.id)} onBench={() => { setOilId(null); setView("bench"); }} onClose={() => setOilId(null)} /> : null}
        </Dialog.Content>
      </Dialog.Portal>
    </Dialog.Root>
  );
}

function OilBody({
  oil,
  inRecipe,
  onAdd,
  onBench,
  onClose,
}: {
  oil: Oil;
  inRecipe: boolean;
  onAdd: () => void;
  onBench: () => void;
  onClose: () => void;
}) {
  const qualities = qualitiesForOil(oil);
  return (
    <div className="grid gap-4">
      <div className="flex items-start justify-between gap-3">
        <div>
          <p className="text-sm text-muted">{GROUP_LABEL[oil.group]}{oil.aka ? ` · ${oil.aka}` : ""}</p>
          <Dialog.Title className="font-display text-3xl font-medium">{oil.name}</Dialog.Title>
        </div>
        <Dialog.Close className="grid size-11 place-items-center rounded-sm" aria-label="Close">
          <X className="size-5" />
        </Dialog.Close>
      </div>
      <Dialog.Description id="oil-about" className="text-base">
        {oil.about}
      </Dialog.Description>
      <div>
        <h3 className="text-xl font-medium">In the soap</h3>
        <p className="mt-1">{oil.inSoap}</p>
      </div>
      {oil.liquidNote ? (
        <p className="rounded-md bg-accent-soft px-3 py-3 text-sm">
          <span className="font-medium">Liquid soap. </span>
          {oil.liquidNote}
        </p>
      ) : null}
      {oil.profileNote ? <p className="text-sm text-muted">{oil.profileNote}</p> : null}
      <dl className="grid grid-cols-2 gap-3 text-sm">
        <div>
          <dt className="text-muted">NaOH SAP</dt>
          <dd className="tabular-nums text-lg font-medium">{oil.sapNaoh.toFixed(3)}</dd>
        </div>
        <div>
          <dt className="text-muted">KOH SAP</dt>
          <dd className="tabular-nums text-lg font-medium">{oil.sapKoh.toFixed(3)}</dd>
        </div>
        <div>
          <dt className="text-muted">Usual amount</dt>
          <dd className="font-medium">{oil.usageMin}–{oil.usageMax}% of oils</dd>
        </div>
        <div>
          <dt className="text-muted">Iodine / INS</dt>
          <dd className="tabular-nums font-medium">{oil.iodine} / {oil.ins}</dd>
        </div>
      </dl>
      {oil.acidsKnown ? (
        <div>
          <h3 className="mb-3 text-xl font-medium">If the soap were only this</h3>
          <QualityMeters qualities={qualities} />
        </div>
      ) : (
        <p className="text-sm text-muted">
          This is a wax. The property bars would lie, so they are left blank. The SAP is still real, and it is low.
        </p>
      )}
      <div className="flex flex-wrap gap-2">
        <Button type="button" tone="primary" disabled={inRecipe} onClick={onAdd}>
          {inRecipe ? "Already in the formula" : "Add to formula"}
        </Button>
        <Button type="button" onClick={onBench}>
          Go to formula
        </Button>
        <Button type="button" tone="ghost" onClick={onClose}>
          Close
        </Button>
      </div>
    </div>
  );
}

export function AddOilDialog() {
  const open = useSoapStore((state) => state.addOpen);
  const setAddOpen = useSoapStore((state) => state.setAddOpen);
  const addOil = useSoapStore((state) => state.addOil);
  const setOilId = useSoapStore((state) => state.setOilId);
  const lines = useSoapStore((state) => state.draft.lines);
  const [query, setQuery] = useState("");
  const chosen = new Set(lines.map((line) => line.oilId));
  const oils = OILS.filter((oil) => {
    const needle = query.trim().toLowerCase();
    if (!needle) return true;
    return `${oil.name} ${oil.aka ?? ""}`.toLowerCase().includes(needle);
  });

  return (
    <Dialog.Root open={open} onOpenChange={setAddOpen}>
      <Dialog.Portal>
        <Dialog.Overlay className="sheet-overlay" />
        <Dialog.Content className="sheet">
          <div className="mb-3 flex items-start justify-between gap-3">
            <Dialog.Title className="font-display text-2xl font-medium">Add an oil</Dialog.Title>
            <Dialog.Close className="grid size-11 place-items-center rounded-sm" aria-label="Close">
              <X className="size-5" />
            </Dialog.Close>
          </div>
          <Dialog.Description className="sr-only">Choose an oil to add to the recipe.</Dialog.Description>
          <input
            className="mb-3 h-11 w-full rounded-sm border border-line bg-paper px-3"
            placeholder="Search"
            aria-label="Search oils to add"
            value={query}
            onChange={(event) => setQuery(event.target.value)}
          />
          <ul className="divide-y divide-line">
            {oils.map((oil) => {
              const already = chosen.has(oil.id);
              return (
                <li key={oil.id} className="flex items-center gap-2 py-2">
                  <button
                    type="button"
                    className="min-h-11 flex-1 text-left disabled:opacity-50"
                    disabled={already}
                    onClick={() => {
                      addOil(oil.id);
                      setAddOpen(false);
                      setQuery("");
                    }}
                  >
                    <span className="block font-medium">{oil.name}</span>
                    <span className="block text-sm text-muted">
                      {already ? "Already in the formula" : oil.summary}
                    </span>
                  </button>
                  <button
                    type="button"
                    className="min-h-11 shrink-0 px-2 text-sm font-medium"
                    onClick={() => {
                      setAddOpen(false);
                      setOilId(oil.id);
                    }}
                  >
                    About
                  </button>
                </li>
              );
            })}
          </ul>
        </Dialog.Content>
      </Dialog.Portal>
    </Dialog.Root>
  );
}
