import type { FattyAcids, Oil, OilGroup } from "./types.ts";

function fa(partial: Partial<FattyAcids>): FattyAcids {
  return {
    lauric: 0,
    myristic: 0,
    palmitic: 0,
    stearic: 0,
    ricinoleic: 0,
    oleic: 0,
    linoleic: 0,
    linolenic: 0,
    ...partial,
  };
}

/**
 * SAP figures are NaOH or KOH grams per gram of oil — the multipliers
 * soap makers actually weigh by — aligned with the long-running SoapCalc
 * averages. They are crop averages, not a lab assay of your bottle.
 * A 5% superfat is the usual buffer for that variation.
 */
export const OILS: Oil[] = [
  {
    id: "olive",
    name: "Olive oil",
    aka: "Castile base",
    group: "liquid",
    sapNaoh: 0.135,
    sapKoh: 0.19,
    iodine: 85,
    ins: 105,
    fattyAcids: fa({ palmitic: 14, stearic: 3, oleic: 69, linoleic: 12, linolenic: 1 }),
    acidsKnown: true,
    usageMin: 5,
    usageMax: 100,
    summary: "Mild, stable, and slow. The backbone of castile and of most gentle bars.",
    about:
      "Olive oil is mostly oleic acid, a long monounsaturated chain. That is why a bar heavy in olive feels lotion-like rather than squeaky, and why pure castile has almost no cleansing number. Extra virgin traces slowly and can smell green in the pot; the scent fades in the cure. Pomace traces faster and is listed separately because its SAP is a hair lower.",
    inSoap:
      "In a bar it contributes conditioning and a low, creamy lather, not big bubbles. High-olive soaps stay soft for weeks and harden over a long cure — four to six weeks minimum, and many makers wait six months for 100% castile. It does not dry skin. It will not, by itself, make a bubbly shower bar.",
    liquidNote:
      "This is the classic liquid castile. It cooks to an amber paste and dilutes clear. Give it time; olive liquid soap finishes better after a rest.",
  },
  {
    id: "olive-pomace",
    name: "Olive oil, pomace",
    group: "liquid",
    sapNaoh: 0.134,
    sapKoh: 0.188,
    iodine: 84,
    ins: 104,
    fattyAcids: fa({ palmitic: 14, stearic: 3, oleic: 69, linoleic: 12, linolenic: 2 }),
    acidsKnown: true,
    usageMin: 5,
    usageMax: 100,
    summary: "The faster-tracing olive. Same mild bar, slightly different SAP.",
    about:
      "Pomace is pressed from the olive leftovers after virgin oil is taken. The fatty-acid picture is almost the same as other olive oil, so the bar feels the same: gentle, low-bubble, slow to harden. It is cheaper and it reaches trace sooner, which helps when the rest of the recipe is slow.",
    inSoap:
      "Treat it as olive oil in the formula. Do not swap it for virgin olive at the same weight without looking at the SAP — this table uses 0.134 instead of 0.135, a small difference that still belongs in the lye math. Cure it like any high-olive soap.",
    liquidNote: "Works as a liquid castile, same as other olive oil.",
  },
  {
    id: "coconut-76",
    name: "Coconut oil, 76°",
    aka: "Refined",
    group: "hard",
    sapNaoh: 0.183,
    sapKoh: 0.257,
    iodine: 10,
    ins: 258,
    fattyAcids: fa({ lauric: 48, myristic: 19, palmitic: 9, stearic: 3, oleic: 8, linoleic: 2 }),
    acidsKnown: true,
    usageMin: 10,
    usageMax: 30,
    overuse:
      "Above about 30%, coconut makes a hard, fast-lathering bar that can strip skin. Face and everyday body bars usually stay at or under that.",
    summary: "The bubble engine. Hardens the bar and cleans — too much of it dries skin.",
    about:
      "“76°” is the Fahrenheit melt point of the refined oil most soapers use. It is dominated by lauric and myristic acids, short saturated chains. Those acids are why the SAP is high: each gram needs more lye than olive does. Published NaOH factors for coconut run roughly 0.178–0.190 depending on the source. This app uses 0.183, the figure most hobby calculators have used for years. Keep a superfat so a higher-SAP bottle cannot land lye-heavy.",
    inSoap:
      "Coconut is what makes a bar bubbly and rinses clean. It also drives the cleansing number. At 15–30% of the oils you get lather without a harsh bar, especially if olive, shea, or tallow are there to condition. At 100% it is a laundry-hard, drying soap. It speeds trace and makes a bar that unmolds firmly.",
    liquidNote:
      "In liquid soap it adds bubbles and cleansing the same way. Stay near or under 30% if the soap is for skin. It dilutes readily.",
    profileNote:
      "Fractionated coconut, also called MCT oil, is not in this library. It is nearly pure lauric acid, needs much more lye, and makes a harsh soap. Do not substitute it for 76° coconut.",
  },
  {
    id: "coconut-virgin",
    name: "Coconut oil, virgin",
    group: "hard",
    sapNaoh: 0.183,
    sapKoh: 0.257,
    iodine: 10,
    ins: 258,
    fattyAcids: fa({ lauric: 48, myristic: 19, palmitic: 9, stearic: 3, oleic: 8, linoleic: 2 }),
    acidsKnown: true,
    usageMin: 10,
    usageMax: 30,
    overuse:
      "Same as refined coconut: above about 30% the bar gets drying. Virgin does not make that milder.",
    summary: "Same lather and the same lye as 76° coconut, with more coconut smell in the pot.",
    about:
      "Virgin (unrefined) coconut oil carries more scent and a little color. For saponification it behaves like refined 76° coconut, and this app uses the same SAP. Some supplier charts print a higher number for virgin oil. If yours does, the 5% superfat is there to cover a small gap — do not also raise the coconut to half the recipe.",
    inSoap:
      "Expect the same hard, bubbly, cleansing contribution as refined coconut. The fresh coconut smell mostly fades through cure unless you add fragrance back. It still traces quickly and can accelerate a recipe that also has water discount or fragrance oil.",
    liquidNote: "Same guidance as refined coconut: useful for bubbles, harsh if it dominates.",
  },
  {
    id: "palm",
    name: "Palm oil",
    group: "hard",
    sapNaoh: 0.142,
    sapKoh: 0.199,
    iodine: 53,
    ins: 145,
    fattyAcids: fa({ myristic: 1, palmitic: 44, stearic: 5, oleic: 39, linoleic: 10 }),
    acidsKnown: true,
    usageMin: 10,
    usageMax: 40,
    overuse: "Very high palm can feel brittle and a little waxy. Most bars keep it under half the oils.",
    summary: "The classic hardener. Palmitic acid gives a firm bar and a stable, creamy lather.",
    about:
      "Palm oil is rich in palmitic acid, which is why the bar feels dense and the lather stays creamy instead of foamy-then-gone. It is the fat that made the old “olive, coconut, palm” trinity work: olive conditions, coconut bubbles, palm holds the structure. Look for a certified supply if you use it. A shea-and-cocoa blend, or lard or tallow, can take its place if you would rather not.",
    inSoap:
      "At 20–40% it firms the bar, slows down DOS (rancidity), and thickens the lather. It does not clean the way coconut does — the cleansing number barely moves. It can slow trace slightly compared with coconut. It is a poor choice if you want a clear liquid soap.",
    liquidNote:
      "High palmitic fats cloud liquid soap and can refuse to dilute clear. Keep palm low, or skip it, when you want a transparent liquid.",
  },
  {
    id: "palm-kernel",
    name: "Palm kernel oil",
    group: "hard",
    sapNaoh: 0.176,
    sapKoh: 0.247,
    iodine: 20,
    ins: 227,
    fattyAcids: fa({ lauric: 49, myristic: 16, palmitic: 8, stearic: 2, oleic: 15, linoleic: 3 }),
    acidsKnown: true,
    usageMin: 5,
    usageMax: 25,
    overuse:
      "Palm kernel is a lauric oil, close to coconut. High amounts bubble hard and can dry skin. Do not treat it as the same oil as palm.",
    summary: "Not palm. A lauric oil, nearer to coconut, with a high SAP.",
    about:
      "Palm kernel comes from the seed, not the fruit flesh, so its fat looks like coconut: lots of lauric and myristic acid, a high SAP, big bubbles. Some older charts print a NaOH factor near 0.156. The fatty-acid profile cannot support a number that low — literature saponification values sit nearer 248 mg KOH per gram, which is about 0.176 g NaOH. This app uses 0.176. Using the lower chart by mistake under-lyes the batch.",
    inSoap:
      "Use it where you would use part of the coconut: hardness, cleansing, fluffy lather. It is a little gentler than coconut at the same percent because it carries a bit more oleic acid, but it is not a conditioning oil. Keep it inside the coconut budget so the cleansing number does not run away.",
    liquidNote: "Behaves like coconut in liquid soap: bubbles and cleansing, and it dilutes.",
  },
  {
    id: "babassu",
    name: "Babassu oil",
    group: "hard",
    sapNaoh: 0.175,
    sapKoh: 0.245,
    iodine: 15,
    ins: 230,
    fattyAcids: fa({ lauric: 50, myristic: 20, palmitic: 11, stearic: 4, oleic: 10 }),
    acidsKnown: true,
    usageMin: 5,
    usageMax: 30,
    overuse: "Babassu is a coconut stand-in. Above about 30% it cleans hard and can dry skin.",
    summary: "A South American lauric oil used in place of some or all of the coconut.",
    about:
      "Babassu comes from a palm seed and is dominated by lauric and myristic acids, so it plays coconut’s role: hard bar, fast bubbles, real cleansing. The SAP is a touch lower than 76° coconut (0.175 versus 0.183). Swap by percent only after the calculator redoes the lye — equal weights are not equal lye.",
    inSoap:
      "At 15–30% it firms the bar and opens the lather. Makers who find coconut drying sometimes prefer babassu, though the cleansing number is still high and the bar will not become a castile. It traces readily. It is a hard fat at cool room temperature.",
    liquidNote: "Useful in liquid soap the way coconut is. Watch the cleansing number.",
  },
  {
    id: "murumuru",
    name: "Murumuru butter",
    group: "butter",
    sapNaoh: 0.196,
    sapKoh: 0.275,
    iodine: 25,
    ins: 250,
    fattyAcids: fa({ lauric: 47, myristic: 26, palmitic: 6, stearic: 3, oleic: 15, linoleic: 3 }),
    acidsKnown: true,
    usageMin: 5,
    usageMax: 20,
    overuse:
      "Murumuru’s SAP is higher than coconut. A large dose makes a hard, very cleansing bar and demands a lot of lye. Keep it as part of the lauric portion, not the whole bar.",
    summary: "A hard butter with coconut-like bubbles and an even higher SAP.",
    about:
      "Murumuru is a dense Amazonian seed butter, solid at room temperature, loaded with lauric and myristic acids. It is fashionable in artisan bars as a partial coconut replacement. Because the chains are short, the NaOH factor is 0.196 — higher than coconut. Weigh it carefully and do not borrow coconut’s SAP.",
    inSoap:
      "Small amounts (5–15%) add hardness and a crisp, bubbly lather. It counts toward cleansing, so reduce coconut or palm kernel when you add it. It can speed trace. It does not condition the way shea does, despite being called a butter.",
    liquidNote: "It will add bubbles in a liquid soap. The high SAP means more KOH per gram than olive or coconut.",
  },
  {
    id: "shea",
    name: "Shea butter",
    group: "butter",
    sapNaoh: 0.128,
    sapKoh: 0.179,
    iodine: 59,
    ins: 116,
    fattyAcids: fa({ palmitic: 5, stearic: 40, oleic: 48, linoleic: 6 }),
    acidsKnown: true,
    usageMin: 5,
    usageMax: 20,
    overuse:
      "A lot of shea softens the bar, can make it sticky, and slows unmolding. Most recipes stay at or under 20%.",
    summary: "Creamy and kind. Stearic acid for body, oleic acid for a conditioned feel.",
    about:
      "Shea is a soft butter from the African shea nut, roughly half stearic acid and half oleic. The unsaponifiable fraction — the part that never becomes soap — is higher than in most oils, which is one reason a shea bar feels richer than the fatty-acid math alone predicts. Unrefined shea has a smoky, nutty scent that usually fades. The SAP is low (0.128), so it pulls the lye number down.",
    inSoap:
      "At 5–15% it adds creaminess, hardness from stearic acid, and a conditioned after-feel. Push it much higher and the bar can dent, stick in the mold, or feel like a lotion bar that happens to lather. It slows trace, which is useful when a recipe would otherwise seize. It is a common stand-in for part of the palm.",
    liquidNote:
      "Stearic-rich butters cloud liquid soap. A little shea can make a lotion-like liquid; a lot may never dilute clear.",
  },
  {
    id: "cocoa",
    name: "Cocoa butter",
    group: "butter",
    sapNaoh: 0.138,
    sapKoh: 0.194,
    iodine: 37,
    ins: 157,
    fattyAcids: fa({ palmitic: 28, stearic: 33, oleic: 35, linoleic: 3 }),
    acidsKnown: true,
    usageMin: 3,
    usageMax: 15,
    overuse: "High cocoa butter makes a brittle bar that cracks when cut. Stay near or under 15%.",
    summary: "A hard, stable butter. Creamy lather, chocolate scent that mostly cures out.",
    about:
      "Cocoa butter is the fat of the cacao bean: palmitic, stearic, and oleic in a firm balance. It is solid, brittle, and slow to melt, and it keeps well. The chocolate smell is obvious in the pot and quiet in a cured bar unless you add cocoa powder, which is a colorant, not this fat. Deodorized cocoa butter is the same fat without the aroma. SAP is 0.138.",
    inSoap:
      "At 5–15% it hardens the bar, lengthens shelf life, and builds a dense creamy lather. It does not add bubbles and it does not clean. Too much and the loaf cracks or feels waxy. It can slow trace. Melt it fully with the other hard oils or you will get cocoa specks and an uneven bar.",
    liquidNote: "Cocoa butter is a poor choice for clear liquid soap. It wants to stay solid and will cloud or grain the bottle.",
  },
  {
    id: "mango",
    name: "Mango butter",
    group: "butter",
    sapNaoh: 0.136,
    sapKoh: 0.191,
    iodine: 45,
    ins: 146,
    fattyAcids: fa({ palmitic: 7, stearic: 42, oleic: 45, linoleic: 3 }),
    acidsKnown: true,
    usageMin: 5,
    usageMax: 20,
    overuse: "Like shea, a heavy dose softens structure and can feel greasy. Keep it under about 20%.",
    summary: "Shea’s firmer cousin. Stearic and oleic, creamy, low scent.",
    about:
      "Mango butter is pressed from the seed kernel. The fatty-acid split is close to shea — lots of stearic, lots of oleic — with a slightly higher SAP (0.136) and a lower iodine value, so it is a bit harder and more stable. It is usually mild in smell. It is an easy palm or partial-shea substitute when you want creaminess without smoke.",
    inSoap:
      "At 5–15% it adds hardness and a creamy, conditioned lather. It does not create big bubbles. It tolerates a warm cure without going rancid quickly. Very high use makes a softer, slower bar than the stearic number suggests, because of the oleic acid sitting next to it.",
    liquidNote: "High stearic fats tend to cloud liquid soap. Use a light hand if you want clarity.",
  },
  {
    id: "kokum",
    name: "Kokum butter",
    group: "butter",
    sapNaoh: 0.135,
    sapKoh: 0.19,
    iodine: 35,
    ins: 155,
    fattyAcids: fa({ palmitic: 4, stearic: 56, oleic: 36, linoleic: 1 }),
    acidsKnown: true,
    usageMin: 3,
    usageMax: 12,
    overuse: "Kokum is extremely stearic. Too much makes a brittle, waxy bar. A little goes a long way.",
    summary: "One of the hardest butters. A small percent firms a soft recipe.",
    about:
      "Kokum butter, from the fruit seed of an Indian tree, is unusually high in stearic acid. It is hard, matte, and very stable. Makers reach for it when a high-olive or high-liquid recipe needs backbone and they only want to spend a few percent of the formula.",
    inSoap:
      "At 3–8% it raises hardness and creamy lather without taking over the feel of the bar. It does not bubble and it does not clean. Past the low teens the loaf can crack and the lather can turn waxy. Melt it completely; it has a higher melt point than shea.",
    liquidNote: "Skip it in liquid soap you want clear. Stearic acid does not want to stay dissolved.",
  },
  {
    id: "castor",
    name: "Castor oil",
    group: "liquid",
    sapNaoh: 0.128,
    sapKoh: 0.18,
    iodine: 86,
    ins: 95,
    fattyAcids: fa({ ricinoleic: 90, oleic: 4, linoleic: 4 }),
    acidsKnown: true,
    usageMin: 3,
    usageMax: 8,
    overuse:
      "Above about 10%, castor turns the bar soft, sticky, and translucent in a way most people do not want. It is a booster, not a base oil.",
    summary: "The lather booster. Ricinoleic acid makes bubbles bigger and creamier.",
    about:
      "Castor oil is pressed from the castor bean and is chemically unusual: about 90% ricinoleic acid, which carries a hydroxyl group. That group is why castor is thick, why it pulls water into the lather, and why both the bubbly and the creamy numbers move when you add it. The SAP is low (0.128). The oil in this library is the triglyceride used in soap, not the stimulant laxative dose — but it is still a processed bean oil, and the lye math assumes the soapmaking grade.",
    inSoap:
      "At 3–8% it opens a tight lather, helps a high-olive bar actually bubble, and adds a conditioned slip. It slows trace a little and can make the poured soap more translucent. It does not harden. It does not belong at 20%. A bar that will not lather often needs castor, coconut, or both — not more olive.",
    liquidNote:
      "In liquid soap, 3–8% castor thickens the diluted soap and boosts bubbles. More than that can become stringy or slimy.",
  },
  {
    id: "avocado",
    name: "Avocado oil",
    group: "liquid",
    sapNaoh: 0.133,
    sapKoh: 0.186,
    iodine: 86,
    ins: 99,
    fattyAcids: fa({ palmitic: 20, stearic: 2, oleic: 58, linoleic: 12 }),
    acidsKnown: true,
    usageMin: 5,
    usageMax: 25,
    overuse: "High avocado is still a soft oil. Past about 25% the bar loses firmness without gaining much else.",
    summary: "A rich, green-tending conditioning oil. More palmitic than olive, so a bit creamier.",
    about:
      "Avocado oil is mostly oleic acid, with more palmitic acid than olive, so it conditions and also nudges creamy lather. Unrefined oil is green from plant pigments and can tint a bar faintly; refined oil is pale. The color fades with light and time. SAP is 0.133, close to olive, but not close enough to swap blindly in a large batch.",
    inSoap:
      "At 5–20% it adds a conditioned, slightly creamier feel than the same amount of olive and keeps the bar gentle. It is not a hardener and it is not a bubble oil. It tolerates a normal cure. Use it in face bars and in recipes for dry skin, next to something hard.",
    liquidNote: "Fine in liquid soap as part of the conditioning portion. It will not clear a recipe full of butters.",
  },
  {
    id: "almond",
    name: "Sweet almond oil",
    group: "liquid",
    sapNaoh: 0.139,
    sapKoh: 0.195,
    iodine: 99,
    ins: 97,
    fattyAcids: fa({ palmitic: 7, oleic: 71, linoleic: 18 }),
    acidsKnown: true,
    usageMin: 5,
    usageMax: 20,
    overuse:
      "Almond carries more linoleic acid than olive. A large percent softens the bar and shortens how long it smells clean.",
    summary: "A light, skin-familiar oil. Conditioning, with a shorter shelf than olive.",
    about:
      "Sweet almond is a classic massage oil: mostly oleic, with a meaningful streak of linoleic acid. It feels light, absorbs in the story people tell about it, and in soap it behaves as a conditioning soft oil. It is a tree-nut oil. If the bar is for someone with a nut allergy, leave it out — washing soap is a low risk compared with eating, but it is not zero, and it is an easy omission. SAP is 0.139.",
    inSoap:
      "At 5–15% it adds slip and mildness. It does not harden and it does not build a big lather. The linoleic acid is the reason not to build half the recipe from it: iodine climbs, the bar stays softer, and orange spots (rancidity) get more likely if the cure is warm. Pair it with coconut, cocoa, tallow, or palm.",
    liquidNote: "A pleasant part of a liquid blend. Keep the linoleic share of the whole recipe in mind.",
  },
  {
    id: "apricot",
    name: "Apricot kernel oil",
    group: "liquid",
    sapNaoh: 0.139,
    sapKoh: 0.195,
    iodine: 100,
    ins: 91,
    fattyAcids: fa({ palmitic: 6, oleic: 66, linoleic: 27 }),
    acidsKnown: true,
    usageMin: 5,
    usageMax: 15,
    overuse: "More linoleic than almond. High use softens the bar and raises the chance of rancidity.",
    summary: "Light and conditioning, a step less stable than almond or olive.",
    about:
      "Apricot kernel oil is the seed oil of the apricot. It is mostly oleic acid with a larger linoleic share than sweet almond, so it feels similar on the bench and ages a little faster. SAP matches almond in this table (0.139). It is a supporting oil, not a base.",
    inSoap:
      "At 5–15% it adds a light conditioned feel, often in face bars. It will not firm the loaf or create bubbles. Keep the recipe’s combined linoleic and linolenic acids from climbing, and cure the bars cool and out of the sun.",
    liquidNote: "Fine in small amounts in liquid soap. Not a substitute for the olive bulk of a liquid castile.",
  },
  {
    id: "hazelnut",
    name: "Hazelnut oil",
    group: "liquid",
    sapNaoh: 0.139,
    sapKoh: 0.195,
    iodine: 97,
    ins: 94,
    fattyAcids: fa({ palmitic: 5, stearic: 3, oleic: 75, linoleic: 10 }),
    acidsKnown: true,
    usageMin: 5,
    usageMax: 20,
    overuse: "Still a soft oil. Past about 20% you are giving up hardness for a difference you may not feel.",
    summary: "Oleic and stable-leaning, with a faint nutty note. A tree-nut oil.",
    about:
      "Hazelnut oil is high in oleic acid and lower in linoleic acid than almond, so it keeps a bit better. It is still a liquid oil and still a nut oil — skip it for a nut-free bar. The SAP is 0.139. The scent is gentle and usually disappears in cure.",
    inSoap:
      "At 5–15% it conditions in the same family as olive, with a touch less hardness than olive because it has less palmitic acid. It does not lather on its own. Use it as part of the soft-oil half, not instead of a hard oil.",
    liquidNote: "Acceptable in a liquid soap’s soft-oil portion.",
  },
  {
    id: "sunflower-ho",
    name: "Sunflower oil, high oleic",
    group: "liquid",
    sapNaoh: 0.135,
    sapKoh: 0.189,
    iodine: 83,
    ins: 106,
    fattyAcids: fa({ palmitic: 3, stearic: 4, oleic: 83, linoleic: 4, linolenic: 1 }),
    acidsKnown: true,
    usageMin: 5,
    usageMax: 40,
    overuse: "Even high-oleic sunflower is a soft oil. Very high use makes a slow, tender bar.",
    summary: "The stable sunflower. An inexpensive olive stand-in when the label says high oleic.",
    about:
      "Plant breeders shifted sunflower from linoleic acid toward oleic acid. High-oleic sunflower has an iodine value near olive and a similar SAP (0.135), so it can carry a large part of a recipe without the rancidity problem of ordinary sunflower. Read the bottle. “Sunflower oil” with no “high oleic” claim is the other entry, and it is not the same fat.",
    inSoap:
      "At 15–40% it conditions, keeps a reasonable shelf life, and costs less than olive. The bar will be softer than one with palm or cocoa in that slot, and the lather will be quiet unless coconut and castor are present. It traces slowly. It is one of the better cheap oils in this list.",
    liquidNote: "A solid bulk oil for liquid soap if olive is scarce. It dilutes more willingly than butters do.",
  },
  {
    id: "sunflower",
    name: "Sunflower oil",
    aka: "Regular, not high oleic",
    group: "liquid",
    sapNaoh: 0.135,
    sapKoh: 0.189,
    iodine: 133,
    ins: 63,
    fattyAcids: fa({ palmitic: 7, stearic: 4, oleic: 16, linoleic: 70, linolenic: 1 }),
    acidsKnown: true,
    usageMin: 0,
    usageMax: 15,
    overuse:
      "Regular sunflower is about 70% linoleic acid. Above about 15% it softens the bar and is a common cause of orange spots months later.",
    summary: "The grocery-store sunflower. Softens the bar and ages faster. Prefer high oleic.",
    about:
      "Standard sunflower oil is a linoleic oil. The SAP happens to match high-oleic sunflower (0.135), so the lye number will not warn you — the iodine value will. A bar can be perfectly saponified and still go rancid if this oil dominates. If the bottle does not say high oleic, assume it is this one.",
    inSoap:
      "A little, under 15%, disappears into a well-hardened recipe. As a base oil it makes a soft bar with a short honest shelf life, especially if the cure is warm, sunny, or sealed in plastic. It does not add bubbles. It does not add hardness.",
    liquidNote:
      "Linoleic oils are less of a “orange spot” problem in liquid soap that is used up faster, but they still are not the best bulk. Olive or high-oleic sunflower is the better pour.",
  },
  {
    id: "rice-bran",
    name: "Rice bran oil",
    group: "liquid",
    sapNaoh: 0.133,
    sapKoh: 0.187,
    iodine: 100,
    ins: 87,
    fattyAcids: fa({ myristic: 1, palmitic: 22, stearic: 3, oleic: 38, linoleic: 34, linolenic: 2 }),
    acidsKnown: true,
    usageMin: 5,
    usageMax: 25,
    overuse:
      "Rice bran’s linoleic share is real. A very high percent both softens the bar and nudges it toward rancidity.",
    summary: "A balanced soft oil: some creaminess from palmitic acid, some softness from linoleic.",
    about:
      "Rice bran oil sits between olive and a linoleic oil. It has enough palmitic acid to add a little creamy lather and enough linoleic acid that you should not build the whole bar on it. SAP is 0.133. Refined rice bran is the one soap makers usually mean; it is pale and mild.",
    inSoap:
      "At 10–20% it is a useful olive extender: conditioning, a creamier lather than straight sunflower, and a moderate shelf life if the rest of the bar is hard and the superfat is not huge. It will not rescue a recipe that has no lauric oil and no castor.",
    liquidNote: "Acceptable as part of a liquid soap. Not as predictable as olive if you need the bottle clear and stable.",
  },
  {
    id: "canola",
    name: "Canola oil",
    aka: "Rapeseed",
    group: "liquid",
    sapNaoh: 0.133,
    sapKoh: 0.186,
    iodine: 110,
    ins: 56,
    fattyAcids: fa({ palmitic: 4, stearic: 2, oleic: 61, linoleic: 21, linolenic: 9 }),
    acidsKnown: true,
    usageMin: 5,
    usageMax: 20,
    overuse:
      "Canola’s linolenic acid is the problem, not the price. High use raises the odds of rancidity and keeps the bar soft.",
    summary: "Cheap and mostly oleic, but the linolenic fraction ages poorly in a bar.",
    about:
      "Canola (low-erucic rapeseed) is inexpensive and mostly oleic acid, which sounds like olive. The difference is about 9% linolenic acid, a polyunsaturated that oxidizes easily. The SAP is 0.133. It will saponify completely. The bar may not smell like itself in a year if canola is a large share.",
    inSoap:
      "At 5–15% in a hard, well-cured recipe it is an economical soft oil. It conditions and contributes nothing to bubbles or firmness. Store those bars cool, dark, and not wrapped airtight while they cure. If you can get high-oleic sunflower for a similar price, that is the more stable buy.",
    liquidNote: "Usable in liquid soap in moderation. Olive still makes the cleaner castile.",
  },
  {
    id: "grapeseed",
    name: "Grapeseed oil",
    group: "liquid",
    sapNaoh: 0.129,
    sapKoh: 0.181,
    iodine: 131,
    ins: 66,
    fattyAcids: fa({ palmitic: 8, stearic: 4, oleic: 20, linoleic: 68 }),
    acidsKnown: true,
    usageMin: 0,
    usageMax: 15,
    overuse:
      "Grapeseed is mostly linoleic acid. Above about 15% the bar stays soft and is more likely to develop orange spots.",
    summary: "A light, dry-feeling oil that makes a soft, shorter-lived bar if you use much of it.",
    about:
      "Grapeseed oil is a winery byproduct, high in linoleic acid, low in saturated fat. On skin as a leave-on oil it feels light. In soap, linoleic acid becomes a softer soap that oxidizes sooner. SAP is 0.129, lower than olive. The lye number will look modest; the iodine number tells the rest of the story.",
    inSoap:
      "Keep it at or under 15%, in a bar that already has real hardness from coconut, cocoa, palm, or tallow. It adds a light conditioned feel and a little linoleic-driven softness. It does not build lather. It is a poor castile substitute.",
    liquidNote: "Small amounts are fine in liquid soap. Do not use it as the main oil.",
  },
  {
    id: "soybean",
    name: "Soybean oil",
    group: "liquid",
    sapNaoh: 0.136,
    sapKoh: 0.191,
    iodine: 131,
    ins: 61,
    fattyAcids: fa({ palmitic: 11, stearic: 5, oleic: 24, linoleic: 50, linolenic: 8 }),
    acidsKnown: true,
    usageMin: 0,
    usageMax: 20,
    overuse:
      "Soy is high in linoleic and linolenic acids. A large percent softens the bar and shortens its shelf life.",
    summary: "A cheap soft oil. Fine in a supporting role, a weak choice as the star.",
    about:
      "Soybean oil is everywhere in food and in inexpensive “vegetable” blends. It saponifies at 0.136 NaOH. Almost 60% of it is polyunsaturated, so the soap it makes is softer and more perishable than olive soap. Hydrogenated soy is a different fat and is not this entry.",
    inSoap:
      "At 10–20% it stretches a recipe and adds some conditioning. It will not harden, and it will not save a lather. If the iodine number of the whole bar crosses about 70, soy is often why. Cure cool and give the bars air.",
    liquidNote: "Acceptable as a minor oil in liquid soap. There are better bulk oils.",
  },
  {
    id: "sesame",
    name: "Sesame oil",
    group: "liquid",
    sapNaoh: 0.134,
    sapKoh: 0.188,
    iodine: 110,
    ins: 81,
    fattyAcids: fa({ palmitic: 10, stearic: 5, oleic: 40, linoleic: 43 }),
    acidsKnown: true,
    usageMin: 5,
    usageMax: 15,
    overuse: "The linoleic half will soften and age the bar if sesame becomes a base oil.",
    summary: "Nutty, mid-weight, and a sesame allergen. A small conditioning addition.",
    about:
      "Sesame oil splits fairly evenly between oleic and linoleic acids, with a little palmitic and stearic for body. Toasted sesame oil is a flavoring oil — strongly scented, sometimes smoky — and will dominate a batch; untoasted refined oil is what most soapers intend. It is a common allergen. SAP is 0.134.",
    inSoap:
      "At 5–15% it adds conditioning and a little more substance than a fully linoleic oil. It can leave a faint warm note if you used toasted oil. It is not a hardener and not a lather oil. Label the bar if sesame matters in your house.",
    liquidNote: "Small amounts only. Toasted oil will scent the whole bottle.",
  },
  {
    id: "safflower-ho",
    name: "Safflower oil, high oleic",
    group: "liquid",
    sapNaoh: 0.135,
    sapKoh: 0.19,
    iodine: 93,
    ins: 97,
    fattyAcids: fa({ palmitic: 5, stearic: 2, oleic: 77, linoleic: 15 }),
    acidsKnown: true,
    usageMin: 5,
    usageMax: 30,
    overuse: "High-oleic or not, a very high percent leaves the bar soft. Keep a hard oil in the recipe.",
    summary: "Another stable oleic oil. Check the label — regular safflower is a linoleic oil and is not this entry.",
    about:
      "High-oleic safflower is bred to be mostly oleic acid, so it behaves more like olive than like classic safflower (which is a drying, high-linoleic paint oil and is intentionally not in this list). SAP is 0.135. If the bottle does not say high oleic, do not use this row for it.",
    inSoap:
      "At 10–30% it conditions and stays reasonably stable. Lather and hardness have to come from somewhere else. It traces slowly. It is a fair substitute for part of the olive or the high-oleic sunflower.",
    liquidNote: "A reasonable liquid-soap oil alongside or instead of some of the olive.",
  },
  {
    id: "macadamia",
    name: "Macadamia nut oil",
    group: "liquid",
    sapNaoh: 0.139,
    sapKoh: 0.195,
    iodine: 76,
    ins: 119,
    fattyAcids: fa({ palmitic: 9, stearic: 5, oleic: 79, linoleic: 2 }),
    acidsKnown: true,
    usageMin: 5,
    usageMax: 20,
    overuse: "A luxury soft oil. Past about 20% you are paying to make a softer bar.",
    summary: "Very stable and silky. The palmitoleic acid is counted with oleic here.",
    about:
      "Macadamia oil is unusually rich in palmitoleic acid, a monounsaturated fat that resists rancidity and conditions like oleic acid. This table folds that palmitoleic share into the oleic number so the conditioning score is honest. The SAP is unchanged by that choice: 0.139 NaOH. It is a nut oil.",
    inSoap:
      "At 5–15% it adds a stable, conditioned feel and a little creamy body from its palmitic and stearic acids. It is one of the better “expensive” oils because it does not punish you with a short shelf life. It will not create bubbles. It is a poor place to economize by using a mystery nut oil.",
    liquidNote: "Lovely in a small percent of a liquid soap. Not the workhorse.",
    profileNote: "Palmitoleic acid is included with oleic for the property bars. Lye uses the SAP only.",
  },
  {
    id: "argan",
    name: "Argan oil",
    group: "liquid",
    sapNaoh: 0.136,
    sapKoh: 0.191,
    iodine: 95,
    ins: 95,
    fattyAcids: fa({ myristic: 1, palmitic: 14, oleic: 46, linoleic: 34, linolenic: 1 }),
    acidsKnown: true,
    usageMin: 3,
    usageMax: 12,
    overuse:
      "Argan is expensive and a third linoleic. Using a lot of it softens the bar and mostly wastes the oil — a little carries the idea.",
    summary: "A cosmetic oil for a small percent of the batch. Not a base.",
    about:
      "Argan oil, from the Moroccan argan fruit kernel, mixes oleic and linoleic acids with some palmitic acid. Cosmetic grades are costly. In soap, most of any oil becomes soap, not “argan serum,” so the romantic story outruns the chemistry. SAP is 0.136. A small amount is a reasonable luxury; half the pot is not.",
    inSoap:
      "At 3–10% it adds conditioning and a bit of creamy palmitic body, with enough linoleic acid that it should stay a minor oil. You will not smell argan in the cured bar unless you also use an essential oil. It does not change lather in any dramatic way.",
    liquidNote: "If you want to spend it somewhere, a liquid soap shows a rich oil more kindly than a long-cured bar. Still keep the percent modest.",
  },
  {
    id: "meadowfoam",
    name: "Meadowfoam oil",
    group: "liquid",
    sapNaoh: 0.12,
    sapKoh: 0.169,
    iodine: 92,
    ins: 77,
    fattyAcids: fa({ oleic: 95 }),
    acidsKnown: true,
    usageMin: 5,
    usageMax: 20,
    overuse: "Meadowfoam is very stable but still liquid. High use softens the bar. The SAP is low — do not borrow olive’s number.",
    summary: "Exceptionally stable long-chain oil. A soft-oil luxury with a low SAP.",
    about:
      "Meadowfoam is mostly very long monounsaturated chains (longer than oleic). They resist oxidation, which is why the oil has a reputation for shelf life, and this table counts them in the oleic column so conditioning is not understated. The SAP is the part people get wrong: 0.120 NaOH, well below olive. Using olive’s SAP on meadowfoam over-lyes the batch.",
    inSoap:
      "At 5–15% it adds stable conditioning and a silky feel. It contributes almost nothing to hardness or bubbles. Because the SAP is low, swapping it in for olive without recalculating leaves too much lye in the pot. Recalculate every time.",
    liquidNote: "A small percent adds richness and stability to liquid soap. The low SAP still has to be respected.",
    profileNote: "Long-chain monounsaturates are scored with oleic. Lye uses the 0.120 SAP, not the fatty-acid story.",
  },
  {
    id: "hemp",
    name: "Hemp seed oil",
    group: "liquid",
    sapNaoh: 0.138,
    sapKoh: 0.193,
    iodine: 165,
    ins: 39,
    fattyAcids: fa({ palmitic: 6, stearic: 2, oleic: 12, linoleic: 57, linolenic: 21 }),
    acidsKnown: true,
    usageMin: 0,
    usageMax: 15,
    overuse:
      "Hemp is one of the least stable oils in soap. Above about 15%, orange spots and a soft bar are likely. The green color also fades.",
    summary: "Very nourishing on paper, very perishable in a bar. Use a little, cure it cool.",
    about:
      "Hemp seed oil is rich in linoleic and linolenic acids, the same reason it is prized in leave-on products and the reason soap made with a lot of it goes off. Unrefined oil is green and can tint the batter. The color fades to tan. SAP is 0.138. This is the seed oil, not an essential oil and not a THC product.",
    inSoap:
      "At 5–10% in a hard recipe it adds a conditioned feel and a story. At 30% it makes a soft bar you may have to throw out next summer. Keep superfat moderate, cure in the dark and cool, and do not store the bars sealed before they are cured. It does not add lather.",
    liquidNote:
      "Liquid soap is used faster than a cured bar, so a little hemp is less risky there. It can still tint the bottle green at first.",
  },
  {
    id: "jojoba",
    name: "Jojoba oil",
    aka: "Liquid wax",
    group: "wax",
    sapNaoh: 0.066,
    sapKoh: 0.092,
    iodine: 83,
    ins: 11,
    fattyAcids: fa({ palmitic: 1, oleic: 80, linoleic: 5 }),
    acidsKnown: true,
    usageMin: 3,
    usageMax: 10,
    overuse:
      "Jojoba is a wax ester, not a typical oil. Above about 10% the bar stays soft and oily, and a lot of the wax never becomes soap. The SAP is very low.",
    summary: "A liquid wax. Stable, luxurious in small amounts, and easy to over-lye if you use olive’s SAP.",
    about:
      "Jojoba is a wax ester from a desert shrub, chemically closer to the oils on human skin than to olive oil. Most of its chains are long monounsaturates; they are scored here as oleic so a small addition still shows up as conditioning. That model does not change the lye. The NaOH factor is 0.066 — about half of olive. Guessing with olive’s SAP will make a lye-heavy batch.",
    inSoap:
      "At 3–8% it adds stability and a silky residual feel, and it slightly increases the superfat behavior of the bar because wax esters saponify reluctantly. It does not harden like beeswax and it does not lather. It is a poor economic choice as a base. It shines in face bars at a low percent.",
    liquidNote:
      "A few percent can add slip to liquid soap. Do not expect it to behave like olive in the cook.",
    profileNote:
      "Wax esters are scored as long-chain monounsaturates for the property bars only. Weigh lye from the 0.066 SAP.",
  },
  {
    id: "lard",
    name: "Lard",
    aka: "Pig tallow",
    group: "animal",
    sapNaoh: 0.141,
    sapKoh: 0.198,
    iodine: 57,
    ins: 139,
    fattyAcids: fa({ myristic: 1, palmitic: 28, stearic: 13, oleic: 46, linoleic: 6 }),
    acidsKnown: true,
    usageMin: 5,
    usageMax: 100,
    summary: "A traditional soap fat. Hard, creamy, mild, and inexpensive. Not for a vegan bar.",
    about:
      "Lard is rendered pig fat. Its mix of palmitic, stearic, and oleic acids is close to what a balanced bar is chasing, which is why old soap was often mostly lard plus a little coconut for bubbles. SAP is 0.141. It is stable, low-odor if it was clean and fresh, and it traces at a friendly pace. It is an animal fat. Say so on any bar you give away.",
    inSoap:
      "Anywhere from a supporting 20% up to a nearly all-lard bar, it gives hardness, creamy lather, and real conditioning without the drying edge of a high-coconut soap. Pure lard is mild and a bit quiet in the bubbles; 15–25% coconut and a little castor wake it up. It unmolds well and cures into a long-lasting bar in four to six weeks.",
    liquidNote:
      "Lard will not make a clear liquid soap. It can make a creamy, opaque liquid if that is what you want. Most liquid recipes skip it.",
  },
  {
    id: "tallow",
    name: "Beef tallow",
    group: "animal",
    sapNaoh: 0.143,
    sapKoh: 0.2,
    iodine: 45,
    ins: 147,
    fattyAcids: fa({ lauric: 2, myristic: 6, palmitic: 28, stearic: 22, oleic: 36, linoleic: 3, linolenic: 1 }),
    acidsKnown: true,
    usageMin: 5,
    usageMax: 100,
    summary: "Harder and more stable than lard. Creamy lather, long shelf life, not vegan.",
    about:
      "Beef tallow is firmer than lard because it carries more stearic acid and less oleic. It is one of the most traditional soap fats in existence, with a SAP of 0.143 and a low iodine value, so the bar keeps. Clean, fresh tallow has a mild scent that cures out. Suet that still smells like roast beef will tell on you. It is not a vegan ingredient.",
    inSoap:
      "At 30–100% it makes a hard, creamy, long-lived bar with a gentle cleansing number. Bubbles are small unless you add coconut, babassu, or castor. It firms a high-olive recipe the way palm does. A 100% tallow bar is a legitimate soap; it will not be a fluffy shower bar. Cure four to six weeks.",
    liquidNote: "Expect an opaque liquid soap. Tallow is a bar fat first.",
  },
  {
    id: "beeswax",
    name: "Beeswax",
    group: "wax",
    sapNaoh: 0.067,
    sapKoh: 0.094,
    iodine: 10,
    ins: 84,
    fattyAcids: fa({}),
    acidsKnown: false,
    usageMin: 1,
    usageMax: 3,
    overuse:
      "Above about 3%, beeswax stifles lather and can leave a waxy film. It also has a very low SAP. Too much, calculated with the wrong number, is how people over-lye a batch.",
    summary: "A wax, not an oil. One to three percent hardens a bar and cuts the bubbles.",
    about:
      "Beeswax is mostly wax esters of long-chain alcohols. Only a fraction of it becomes soap, which is why the NaOH factor is 0.067, similar to jojoba and nothing like olive. The fatty-acid model in this app does not score it; the property bars ignore beeswax rather than pretend it is a triglyceride. It is an animal product. Melt it into the oils early — it has a high melt point and will seize into grains if you add it late and cool.",
    inSoap:
      "At 1–3% it makes a bar harder, slightly longer lasting, and less bubbly. Some makers like a thin wax contribution in shampoo bars or in a very soft high-olive recipe. Past that, the lather collapses. It will not “add honey.” It will not moisturize like shea. Recalculate lye; do not fold it in as if it were free.",
    liquidNote: "Leave beeswax out of liquid soap. It will not dilute, and it will sit in the bottle as wax.",
    profileNote: "Property bars ignore beeswax. Hardness you feel in the cured bar is ahead of the number on screen.",
  },
];

export const OIL_BY_ID: Record<string, Oil> = Object.fromEntries(OILS.map((oil) => [oil.id, oil]));

export function getOil(id: string): Oil | undefined {
  return OIL_BY_ID[id];
}

export const GROUP_LABEL: Record<OilGroup, string> = {
  hard: "Hard oil",
  butter: "Butter",
  liquid: "Liquid oil",
  animal: "Animal fat",
  wax: "Wax",
};

export const GROUP_ORDER: OilGroup[] = ["hard", "butter", "liquid", "animal", "wax"];
