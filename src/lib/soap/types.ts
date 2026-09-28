export type SoapKind = "solid" | "liquid";
export type Unit = "g" | "oz";
export type EntryMode = "percent" | "weight";
export type WaterMethod = "oilPercent" | "concentration" | "ratio";
export type OilGroup = "hard" | "butter" | "liquid" | "animal" | "wax";

export type FattyAcids = {
  lauric: number;
  myristic: number;
  palmitic: number;
  stearic: number;
  ricinoleic: number;
  oleic: number;
  linoleic: number;
  linolenic: number;
};

export type Oil = {
  id: string;
  name: string;
  aka?: string;
  group: OilGroup;
  sapNaoh: number;
  sapKoh: number;
  iodine: number;
  ins: number;
  fattyAcids: FattyAcids;
  /** When false, fatty acids are too incomplete to score the bar. Lye still uses SAP. */
  acidsKnown: boolean;
  usageMin: number;
  usageMax: number;
  overuse?: string;
  summary: string;
  about: string;
  inSoap: string;
  liquidNote?: string;
  profileNote?: string;
};

export type RecipeLine = {
  oilId: string;
  /** Percent of the batch in percent mode, grams in weight mode. */
  amount: number;
};

export type Draft = {
  savedId: string | null;
  name: string;
  kind: SoapKind;
  unit: Unit;
  mode: EntryMode;
  batchGrams: number;
  superfat: number;
  waterMethod: WaterMethod;
  waterValue: number;
  kohPurity: number;
  dilute: boolean;
  dilutePercent: number;
  fragrancePercent: number;
  fragranceName: string;
  notes: string;
  lines: RecipeLine[];
};

export type SavedRecipe = Draft & {
  id: string;
  updatedAt: number;
};

export type WarningLevel = "note" | "caution";

export type RecipeWarning = {
  id: string;
  level: WarningLevel;
  text: string;
};

export type OilRow = {
  oil: Oil;
  grams: number;
  percent: number;
  pureLye: number;
};

export type Qualities = {
  hardness: number | null;
  cleansing: number | null;
  conditioning: number | null;
  bubbly: number | null;
  creamy: number | null;
  iodine: number | null;
  ins: number | null;
  linoleic: number | null;
  linolenic: number | null;
};

export type RecipeResult = {
  oilTotal: number;
  pureLye: number;
  lye: number;
  lyeName: string;
  lyeFormula: string;
  water: number;
  lyeConcentration: number | null;
  waterLyeRatio: number | null;
  waterOilPercent: number | null;
  dilutionWater: number;
  dilutionNote: string | null;
  fragrance: number;
  totalWeight: number;
  qualities: Qualities;
  fattyAcids: FattyAcids | null;
  knownShare: number;
  warnings: RecipeWarning[];
  rows: OilRow[];
  balanced: boolean;
};
