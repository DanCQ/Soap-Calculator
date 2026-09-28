import { useState } from "react";
import { STARTERS } from "@/lib/soap/starters";
import { useSoapStore } from "@/lib/soap/store";
import { Button } from "./parts";

export function Saved() {
  const recipes = useSoapStore((state) => state.recipes);
  const loadDraft = useSoapStore((state) => state.loadDraft);
  const deleteRecipe = useSoapStore((state) => state.deleteRecipe);
  const loadStarter = useSoapStore((state) => state.loadStarter);
  const [confirmId, setConfirmId] = useState<string | null>(null);

  return (
    <section className="grid gap-6" aria-labelledby="saved-heading">
      <div>
        <h2 id="saved-heading" className="text-2xl font-medium">
          Saved recipes
        </h2>
        <p className="mt-1 text-muted">
          These stay on this phone, in this app. They are not uploaded. Copy a recipe from the formula if you want a
          backup you can paste into a note.
        </p>
      </div>

      {recipes.length === 0 ? (
        <p className="rounded-md border border-line bg-surface px-3 py-4">
          Nothing saved yet. Build a formula, then save it. It will be here the next time you open Soap.
        </p>
      ) : (
        <ul className="grid gap-3">
          {recipes.map((recipe) => (
            <li key={recipe.id} className="rounded-xl border border-line bg-surface p-4">
              <p className="font-display text-xl font-medium">{recipe.name}</p>
              <p className="mt-1 text-sm text-muted">
                {recipe.kind === "liquid" ? "Liquid soap" : "Solid bar"} · {recipe.lines.length} oils ·{" "}
                {recipe.superfat}% superfat · {new Date(recipe.updatedAt).toLocaleDateString(undefined, { month: "short", day: "numeric", year: "numeric" })}
              </p>
              <div className="mt-3 flex flex-wrap gap-2">
                <Button type="button" tone="primary" onClick={() => loadDraft(recipe)}>
                  Open
                </Button>
                {confirmId === recipe.id ? (
                  <>
                    <Button type="button" tone="caution" onClick={() => { deleteRecipe(recipe.id); setConfirmId(null); }}>
                      Confirm remove
                    </Button>
                    <Button type="button" onClick={() => setConfirmId(null)}>
                      Keep
                    </Button>
                  </>
                ) : (
                  <Button type="button" onClick={() => setConfirmId(recipe.id)}>
                    Remove
                  </Button>
                )}
              </div>
            </li>
          ))}
        </ul>
      )}

      <div>
        <h3 className="text-xl font-medium">Starter formulas</h3>
        <p className="mt-1 text-sm text-muted">These are built in. Opening one does not overwrite a saved recipe.</p>
        <ul className="mt-3 grid gap-3">
          {STARTERS.map((starter) => (
            <li key={starter.id} className="rounded-xl border border-line bg-surface p-4">
              <p className="font-medium">{starter.name}</p>
              <p className="mt-1 text-sm text-muted">{starter.blurb}</p>
              <Button type="button" className="mt-3" onClick={() => loadStarter(starter.id)}>
                Use this
              </Button>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
