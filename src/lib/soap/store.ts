import { create } from "zustand";
import { createJSONStorage, persist } from "zustand/middleware";
import { getOil } from "./oils";
import { EVERYDAY, STARTERS } from "./starters";
import type { Draft, EntryMode, RecipeLine, SavedRecipe, SoapKind, Unit } from "./types";

export type SoapView = "bench" | "oils" | "saved";

type SoapState = {
  view: SoapView;
  oilId: string | null;
  addOpen: boolean;
  installOpen: boolean;
  notice: string | null;
  draft: Draft;
  recipes: SavedRecipe[];
  setView: (view: SoapView) => void;
  setOilId: (oilId: string | null) => void;
  setAddOpen: (open: boolean) => void;
  setInstallOpen: (open: boolean) => void;
  setNotice: (notice: string | null) => void;
  patch: (partial: Partial<Draft>) => void;
  setKind: (kind: SoapKind) => void;
  setMode: (mode: EntryMode) => void;
  setBatchGrams: (grams: number) => void;
  setLine: (oilId: string, amount: number) => void;
  addOil: (oilId: string) => void;
  removeOil: (oilId: string) => void;
  balance: () => void;
  loadDraft: (draft: Draft) => void;
  loadStarter: (id: string) => void;
  save: () => void;
  saveCopy: () => void;
  deleteRecipe: (id: string) => void;
};

const storage = {
  getItem: (key: string) => (typeof window === "undefined" ? null : window.localStorage.getItem(key)),
  setItem: (key: string, value: string) => {
    if (typeof window !== "undefined") window.localStorage.setItem(key, value);
  },
  removeItem: (key: string) => {
    if (typeof window !== "undefined") window.localStorage.removeItem(key);
  },
};

function num(value: unknown, fallback: number, min: number, max: number): number {
  const n = typeof value === "number" && Number.isFinite(value) ? value : fallback;
  return Math.min(max, Math.max(min, n));
}

function sanitizeLines(value: unknown, fallback: RecipeLine[]): RecipeLine[] {
  if (!Array.isArray(value)) return fallback;
  const lines: RecipeLine[] = [];
  for (const line of value) {
    if (!line || typeof line !== "object") continue;
    const oilId = "oilId" in line && typeof line.oilId === "string" ? line.oilId : "";
    const amount = "amount" in line && typeof line.amount === "number" ? line.amount : NaN;
    if (!getOil(oilId) || !Number.isFinite(amount) || amount < 0) continue;
    lines.push({ oilId, amount });
  }
  return lines.length > 0 ? lines : fallback;
}

export function sanitizeDraft(value: unknown, fallback: Draft = EVERYDAY): Draft {
  const raw = value && typeof value === "object" ? (value as Partial<Draft>) : {};
  const kind = raw.kind === "liquid" ? "liquid" : "solid";
  const mode = raw.mode === "weight" ? "weight" : "percent";
  const unit = raw.unit === "oz" ? "oz" : "g";
  return {
    savedId: typeof raw.savedId === "string" ? raw.savedId : null,
    name: typeof raw.name === "string" && raw.name.trim() ? raw.name.slice(0, 80) : fallback.name,
    kind,
    unit,
    mode,
    batchGrams: num(raw.batchGrams, fallback.batchGrams, 1, 100000),
    superfat: num(raw.superfat, fallback.superfat, 0, 20),
    waterMethod:
      raw.waterMethod === "concentration" || raw.waterMethod === "ratio" || raw.waterMethod === "oilPercent"
        ? raw.waterMethod
        : fallback.waterMethod,
    waterValue: num(raw.waterValue, fallback.waterValue, 0.5, 80),
    kohPurity: num(raw.kohPurity, 90, 50, 100),
    dilute: Boolean(raw.dilute),
    dilutePercent: num(raw.dilutePercent, 40, 10, 70),
    fragrancePercent: num(raw.fragrancePercent, 0, 0, 10),
    fragranceName: typeof raw.fragranceName === "string" ? raw.fragranceName.slice(0, 60) : "",
    notes: typeof raw.notes === "string" ? raw.notes.slice(0, 1000) : "",
    lines: sanitizeLines(raw.lines, fallback.lines),
  };
}

function freshId(): string {
  if (typeof crypto !== "undefined" && "randomUUID" in crypto) return crypto.randomUUID();
  return `recipe-${Date.now()}`;
}

function withKind(draft: Draft, kind: SoapKind): Draft {
  if (kind === draft.kind) return draft;
  if (kind === "liquid") {
    return {
      ...draft,
      kind,
      waterMethod: "ratio",
      waterValue: 3,
      dilute: true,
      dilutePercent: draft.dilutePercent || 40,
    };
  }
  return { ...draft, kind, waterMethod: "oilPercent", waterValue: 38, dilute: false };
}

export function gramsOf(draft: Draft): { oilId: string; grams: number }[] {
  if (draft.mode === "weight") {
    return draft.lines.map((line) => ({ oilId: line.oilId, grams: line.amount }));
  }
  return draft.lines.map((line) => ({
    oilId: line.oilId,
    grams: (draft.batchGrams * line.amount) / 100,
  }));
}

export function percentSum(draft: Draft): number {
  if (draft.mode === "weight") {
    const total = draft.lines.reduce((sum, line) => sum + line.amount, 0);
    return total > 0 ? 100 : 0;
  }
  return draft.lines.reduce((sum, line) => sum + line.amount, 0);
}

export const useSoapStore = create<SoapState>()(
  persist(
    (set, get) => ({
      view: "bench",
      oilId: null,
      addOpen: false,
      installOpen: false,
      notice: null,
      draft: EVERYDAY,
      recipes: [],
      setView: (view) => set({ view }),
      setOilId: (oilId) => set({ oilId }),
      setAddOpen: (addOpen) => set({ addOpen }),
      setInstallOpen: (installOpen) => set({ installOpen }),
      setNotice: (notice) => set({ notice }),
      patch: (partial) => set({ draft: { ...get().draft, ...partial } }),
      setKind: (kind) => set({ draft: withKind(get().draft, kind) }),
      setMode: (mode) => {
        const draft = get().draft;
        if (mode === draft.mode) return;
        if (mode === "weight") {
          const lines = draft.lines.map((line) => ({
            oilId: line.oilId,
            amount: (draft.batchGrams * line.amount) / 100,
          }));
          const batchGrams = lines.reduce((sum, line) => sum + line.amount, 0) || draft.batchGrams;
          set({ draft: { ...draft, mode, lines, batchGrams } });
          return;
        }
        const total = draft.lines.reduce((sum, line) => sum + line.amount, 0);
        const batchGrams = total > 0 ? total : draft.batchGrams;
        const lines =
          total > 0
            ? draft.lines.map((line) => ({ oilId: line.oilId, amount: (line.amount / total) * 100 }))
            : draft.lines;
        set({ draft: { ...draft, mode, batchGrams, lines } });
      },
      setBatchGrams: (grams) => {
        const draft = get().draft;
        const next = Math.max(1, grams);
        if (draft.mode === "percent") {
          set({ draft: { ...draft, batchGrams: next } });
          return;
        }
        const total = draft.lines.reduce((sum, line) => sum + line.amount, 0);
        if (total <= 0) {
          set({ draft: { ...draft, batchGrams: next } });
          return;
        }
        const scale = next / total;
        set({
          draft: {
            ...draft,
            batchGrams: next,
            lines: draft.lines.map((line) => ({ ...line, amount: line.amount * scale })),
          },
        });
      },
      setLine: (oilId, amount) => {
        const draft = get().draft;
        const lines = draft.lines.map((line) =>
          line.oilId === oilId ? { ...line, amount: Math.max(0, amount) } : line,
        );
        const batchGrams =
          draft.mode === "weight" ? lines.reduce((sum, line) => sum + line.amount, 0) : draft.batchGrams;
        set({ draft: { ...draft, lines, batchGrams: Math.max(batchGrams, 0) } });
      },
      addOil: (oilId) => {
        const draft = get().draft;
        if (!getOil(oilId) || draft.lines.some((line) => line.oilId === oilId)) return;
        if (draft.mode === "percent") {
          const used = draft.lines.reduce((sum, line) => sum + line.amount, 0);
          const room = Math.max(0, 100 - used);
          const amount = room > 0 ? Math.min(10, room) : 10;
          set({ draft: { ...draft, lines: [...draft.lines, { oilId, amount }] } });
          return;
        }
        set({
          draft: {
            ...draft,
            lines: [...draft.lines, { oilId, amount: 50 }],
            batchGrams: draft.batchGrams + 50,
          },
        });
      },
      removeOil: (oilId) => {
        const draft = get().draft;
        const lines = draft.lines.filter((line) => line.oilId !== oilId);
        const batchGrams =
          draft.mode === "weight" ? lines.reduce((sum, line) => sum + line.amount, 0) : draft.batchGrams;
        set({ draft: { ...draft, lines, batchGrams } });
      },
      balance: () => {
        const draft = get().draft;
        if (draft.mode !== "percent") return;
        const total = draft.lines.reduce((sum, line) => sum + line.amount, 0);
        if (total <= 0) return;
        set({
          draft: {
            ...draft,
            lines: draft.lines.map((line) => ({ ...line, amount: (line.amount / total) * 100 })),
          },
        });
      },
      loadDraft: (draft) => set({ draft: sanitizeDraft(draft), view: "bench", notice: null }),
      loadStarter: (id) => {
        const starter = STARTERS.find((item) => item.id === id);
        if (!starter) return;
        set({ draft: sanitizeDraft({ ...starter.draft, savedId: null }), view: "bench", notice: null });
      },
      save: () => {
        const { draft, recipes } = get();
        const name = draft.name.trim() || "Untitled recipe";
        const now = Date.now();
        if (draft.savedId) {
          const next = recipes.map((recipe) =>
            recipe.id === draft.savedId ? { ...draft, name, id: recipe.id, updatedAt: now } : recipe,
          );
          const exists = recipes.some((recipe) => recipe.id === draft.savedId);
          if (exists) {
            set({
              recipes: next,
              draft: { ...draft, name },
              notice: "Recipe updated on this device.",
            });
            return;
          }
        }
        const id = freshId();
        const recipe: SavedRecipe = { ...draft, name, savedId: id, id, updatedAt: now };
        set({
          recipes: [recipe, ...recipes].slice(0, 80),
          draft: { ...draft, name, savedId: id },
          notice: "Recipe saved on this device.",
        });
      },
      saveCopy: () => {
        const { draft, recipes } = get();
        const id = freshId();
        const name = `${draft.name.trim() || "Untitled recipe"} copy`.slice(0, 80);
        const recipe: SavedRecipe = { ...draft, name, savedId: id, id, updatedAt: Date.now() };
        set({
          recipes: [recipe, ...recipes].slice(0, 80),
          draft: { ...draft, name, savedId: id },
          notice: "Copy saved on this device.",
        });
      },
      deleteRecipe: (id) => {
        const { recipes, draft } = get();
        set({
          recipes: recipes.filter((recipe) => recipe.id !== id),
          draft: draft.savedId === id ? { ...draft, savedId: null } : draft,
          notice: "Recipe removed from this device.",
        });
      },
    }),
    {
      name: "stillroom-soap-v1",
      skipHydration: true,
      storage: createJSONStorage(() => storage),
      partialize: (state) => ({ draft: state.draft, recipes: state.recipes }),
      merge: (persisted, current) => {
        const data = persisted && typeof persisted === "object" ? (persisted as Partial<SoapState>) : {};
        const recipes = Array.isArray(data.recipes)
          ? data.recipes
              .map((recipe) => {
                const draft = sanitizeDraft(recipe, EVERYDAY);
                const id =
                  recipe && typeof recipe === "object" && "id" in recipe && typeof recipe.id === "string"
                    ? recipe.id
                    : freshId();
                const updatedAt =
                  recipe && typeof recipe === "object" && "updatedAt" in recipe && typeof recipe.updatedAt === "number"
                    ? recipe.updatedAt
                    : Date.now();
                return { ...draft, id, updatedAt };
              })
              .slice(0, 80)
          : [];
        return { ...current, draft: sanitizeDraft(data.draft, EVERYDAY), recipes };
      },
    },
  ),
);

export function recipeById(id: string): SavedRecipe | undefined {
  return useSoapStore.getState().recipes.find((recipe) => recipe.id === id);
}

export type { Unit };
