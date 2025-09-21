import { useMemo, useState } from "react";
import { cn } from "@/lib/utils";

type DeficiencyKey =
  | "iron"
  | "vitamin_d"
  | "vitamin_b12"
  | "calcium"
  | "magnesium"
  | "zinc"
  | "folate"
  | "iodine"
  | "vitamin_c"
  | "omega_3";

type Restriction = "vegetarian" | "vegan" | "kosher" | "halal";

interface PlanItem {
  name: string;
  serving: string;
  why: string;
  image: string;
  steps: string[];
}

interface SupplementRec {
  name: string;
  dose: string;
  note?: string;
}

interface PlanData {
  intro: string;
  causes: string[];
  foods: PlanItem[];
  supplement: SupplementRec;
  tips: string[];
}

const symptomsDB: Record<DeficiencyKey, string[]> = {
  iron: [
    "Fatigue, low energy",
    "Pale skin",
    "Shortness of breath with exertion",
    "Brittle nails or hair loss",
  ],
  vitamin_d: [
    "Bone or back pain",
    "Muscle weakness",
    "Frequent illness",
    "Low mood",
  ],
  vitamin_b12: [
    "Fatigue",
    "Numbness/tingling (hands/feet)",
    "Sore tongue",
    "Memory or focus issues",
  ],
  calcium: [
    "Muscle cramps",
    "Tingling in fingers",
    "Brittle nails",
    "Bone loss over time",
  ],
  magnesium: [
    "Muscle cramps/twitches",
    "Fatigue",
    "Sleep difficulty",
    "Headaches",
  ],
  zinc: [
    "Poor wound healing",
    "Hair loss",
    "Impaired taste/smell",
    "Frequent infections",
  ],
  folate: ["Fatigue", "Mouth sores", "Irritability", "Pale skin"],
  iodine: [
    "Fatigue",
    "Weight gain",
    "Cold intolerance",
    "Neck swelling (goiter)",
  ],
  vitamin_c: [
    "Bleeding gums",
    "Easy bruising",
    "Poor wound healing",
    "Frequent colds",
  ],
  omega_3: [
    "Dry skin",
    "Brittle hair/nails",
    "Inflammation",
    "Low fish/seed intake",
  ],
};

function usePlan(
  deficiency: DeficiencyKey | "",
  restrictions: Restriction[],
  allergiesCsv: string,
) {
  const allergies = useMemo(
    () =>
      allergiesCsv
        .split(",")
        .map((s) => s.trim().toLowerCase())
        .filter(Boolean),
    [allergiesCsv],
  );

  function allowed(name: string): boolean {
    const n = name.toLowerCase();
    if (
      restrictions.includes("vegetarian") &&
      /(chicken|beef|pork|fish|salmon|tuna|anchovy|sardine)/.test(n)
    )
      return false;
    if (
      restrictions.includes("vegan") &&
      /(milk|cheese|egg|yogurt|honey)/.test(n)
    )
      return false;
    if (allergies.some((a) => n.includes(a))) return false;
    return true;
  }

  const db: Record<DeficiencyKey, PlanData> = {
    iron: {
      intro:
        "We focus on boosting iron with vitamin C co-intake and avoiding inhibitors (tea/coffee) near iron-rich meals.",
      causes: [
        "Low iron intake (limited legumes/greens/meat)",
        "Higher needs or blood loss (e.g., menstruation)",
        "Reduced absorption (tea/coffee with meals, certain GI issues)",
      ],
      foods: [
        {
          name: "Spinach + chickpea salad",
          serving: "1 large bowl",
          why: "Chickpeas provide non-heme iron; spinach adds iron; citrus enhances absorption.",
          image:
            "https://images.pexels.com/photos/17597408/pexels-photo-17597408.jpeg",
          steps: [
            "Rinse 1 cup canned chickpeas; pat dry.",
            "Add 2 cups spinach, bell pepper, and chickpeas.",
            "Dress with 1 tbsp olive oil + juice of 1/2 lemon; toss.",
          ],
        },
        {
          name: "Fortified breakfast cereal + fruit",
          serving: "1 bowl cereal + 1 orange",
          why: "Many cereals are iron-fortified; pairing with citrus improves uptake.",
          image:
            "https://images.pexels.com/photos/8383462/pexels-photo-8383462.jpeg",
          steps: [
            "Add cereal, pour 200–250 ml fortified milk, top with orange.",
          ],
        },
        {
          name: "Lentil & zucchini salad",
          serving: "1 plate (~300 g)",
          why: "Lentils are rich in iron and fiber; add bell peppers for vitamin C.",
          image:
            "https://images.pexels.com/photos/6145896/pexels-photo-6145896.jpeg",
          steps: [
            "Simmer 1/2 cup dry lentils 15–20 min; drain.",
            "Sauté zucchini 3–4 min; combine with lentils, lemon, herbs.",
          ],
        },
      ],
      supplement: {
        name: "Oral iron (ferrous sulfate)",
        dose: "60 mg elemental iron/day",
        note: "Take away from tea/coffee/dairy; confirm with your clinician.",
      },
      tips: ["Pair iron with vitamin C", "Avoid tea/coffee 1–2 h around iron"],
    },
    vitamin_d: {
      intro: "Increase vitamin D via fortified foods/fish and safe daily D3.",
      causes: [
        "Minimal sun exposure or winter months",
        "Low intake of fortified dairy/plant milks or fish",
        "Higher needs (darker skin, obesity)",
      ],
      foods: [
        {
          name: "Mushroom bowl",
          serving: "1 bowl (~250 g)",
          why: "UV-exposed mushrooms can provide vitamin D.",
          image:
            "https://images.pexels.com/photos/5907906/pexels-photo-5907906.jpeg",
          steps: [
            "Sauté sliced mushrooms 6–7 min; season; serve over greens/grains.",
          ],
        },
        {
          name: "Fortified oat milk",
          serving: "250 ml glass",
          why: "Most oat milks are fortified with vitamin D and calcium.",
          image:
            "https://images.pexels.com/photos/6804191/pexels-photo-6804191.jpeg",
          steps: ["Shake well; pour 250 ml; enjoy with a meal."],
        },
        {
          name: "Grilled salmon with quinoa and greens",
          serving: "1 fillet (~120 g)",
          why: "Fatty fish provide vitamin D and omega-3s.",
          image:
            "https://images.pexels.com/photos/4663250/pexels-photo-4663250.jpeg",
          steps: [
            "Pan-sear salmon 3–4 min/side; serve over quinoa and greens.",
          ],
        },
      ],
      supplement: {
        name: "Vitamin D3",
        dose: "800–1000 IU/day",
        note: "Discuss higher doses with a clinician if diagnosed deficient.",
      },
      tips: ["Consider brief, safe sun exposure if appropriate"],
    },
    vitamin_b12: {
      intro:
        "Ensure reliable B12 from fortified foods or supplements, especially for vegans.",
      causes: [
        "Vegan/low-animal-product diet",
        "Malabsorption (pernicious anemia, GI disorders)",
        "Medications (metformin, PPIs)",
      ],
      foods: [
        {
          name: "Fortified cereal + plant milk",
          serving: "1 bowl",
          why: "Choose B12-fortified brands for reliable intake.",
          image:
            "https://images.pexels.com/photos/8383462/pexels-photo-8383462.jpeg",
          steps: ["Add cereal, pour fortified plant milk, top with fruit."],
        },
        {
          name: "Tofu vegetable stir-fry",
          serving: "1 plate (~350 g)",
          why: "Pairs with fortified sauces or yeast; high in protein.",
          image:
            "https://images.pexels.com/photos/5848480/pexels-photo-5848480.jpeg",
          steps: [
            "Press 200 g tofu; cube; stir-fry until golden.",
            "Cook veggies 3–4 min; return tofu; add low-sodium sauce.",
          ],
        },
        {
          name: "Dairy or eggs (if not vegan)",
          serving: "1 serving",
          why: "Natural sources of B12 for vegetarians/omnivores.",
          image:
            "https://images.pexels.com/photos/4815064/pexels-photo-4815064.jpeg",
          steps: [
            "Scramble 2 eggs 2–3 min or serve 150–200 g yogurt with fruit.",
          ],
        },
      ],
      supplement: {
        name: "Vitamin B12 (cyanocobalamin)",
        dose: "250–500 mcg/day (or 1000 mcg 2–3x/week)",
        note: "Check meds for interactions.",
      },
      tips: ["Use fortified foods consistently if avoiding animal products"],
    },
    calcium: {
      intro:
        "Reach ~1000–1200 mg/day from food + split supplements with vitamin D support.",
      causes: [
        "Low dairy/fortified-food intake or lactose intolerance",
        "Low vitamin D affecting absorption",
        "Higher needs (adolescence, pregnancy, older adults)",
      ],
      foods: [
        {
          name: "Fortified oat milk",
          serving: "250 ml glass",
          why: "Often fortified with calcium and vitamin D.",
          image:
            "https://images.pexels.com/photos/6804191/pexels-photo-6804191.jpeg",
          steps: ["Shake well; pour 250 ml; enjoy cold or warmed."],
        },
        {
          name: "Leafy greens bowl",
          serving: "1 large bowl",
          why: "Greens contribute calcium and magnesium.",
          image:
            "https://images.pexels.com/photos/17597408/pexels-photo-17597408.jpeg",
          steps: [
            "Sauté kale/spinach 2–3 min with garlic and olive oil; finish with lemon.",
          ],
        },
        {
          name: "Tofu stir-fry (calcium-set)",
          serving: "1 plate",
          why: "Calcium-set tofu is an excellent plant source of calcium.",
          image:
            "https://images.pexels.com/photos/5848480/pexels-photo-5848480.jpeg",
          steps: [
            "Use calcium-set tofu; stir-fry with broccoli or bok choy 3–4 min.",
          ],
        },
      ],
      supplement: {
        name: "Calcium citrate or carbonate",
        dose: "Up to 500 mg per dose (split if >500 mg/day)",
        note: "Separate from iron if taking both; don’t exceed 1200 mg/day unless advised.",
      },
      tips: ["Split larger doses to improve absorption"],
    },
    magnesium: {
      intro:
        "Raise magnesium with legumes, grains, nuts; gentle supplemental dose if needed.",
      causes: [
        "Low intake of whole grains, legumes, nuts/seeds",
        "GI losses or certain diuretics",
        "High alcohol intake",
      ],
      foods: [
        {
          name: "Lentil & grain bowl",
          serving: "1 bowl (~350 g)",
          why: "Legumes and whole grains are rich in magnesium and fiber.",
          image:
            "https://images.pexels.com/photos/6145896/pexels-photo-6145896.jpeg",
          steps: [
            "Cook 1/2 cup brown rice or quinoa; combine with warm lentils and herbs.",
          ],
        },
        {
          name: "Tofu vegetable stir-fry",
          serving: "1 plate",
          why: "Contains magnesium and complements many diets.",
          image:
            "https://images.pexels.com/photos/5848480/pexels-photo-5848480.jpeg",
          steps: [
            "Stir-fry tofu cubes; cook mixed vegetables; add sauce; serve.",
          ],
        },
        {
          name: "Citrus fruit",
          serving: "1–2 pieces",
          why: "Adds vitamin C and fluid; complements meals.",
          image:
            "https://images.pexels.com/photos/1937743/pexels-photo-1937743.jpeg",
          steps: ["Peel and eat fresh; add segments to salads."],
        },
      ],
      supplement: {
        name: "Magnesium glycinate or citrate",
        dose: "200–400 mg/day",
        note: "Lower starting doses may help limit GI upset.",
      },
      tips: ["Hydrate and spread intake across the day if sensitive"],
    },
    zinc: {
      intro:
        "Improve zinc status with legumes, tofu, nuts/seeds; pair with vitamin C foods.",
      causes: [
        "Low meat/seafood intake",
        "High-phytate diets (unsoaked legumes/whole grains) reduce absorption",
        "GI disorders affecting absorption",
      ],
      foods: [
        {
          name: "Tofu vegetable stir-fry",
          serving: "1 plate",
          why: "Tofu and veggies offer zinc and supportive micronutrients.",
          image:
            "https://images.pexels.com/photos/5848480/pexels-photo-5848480.jpeg",
          steps: [
            "Press tofu; stir-fry with mixed vegetables; season; serve hot.",
          ],
        },
        {
          name: "Lentil & grain bowl",
          serving: "1 bowl (~350 g)",
          why: "Legumes and whole grains contribute zinc; add lemon for flavor.",
          image:
            "https://images.pexels.com/photos/6145896/pexels-photo-6145896.jpeg",
          steps: [
            "Combine cooked lentils with grains; add herbs and olive oil.",
          ],
        },
        {
          name: "Fortified cereal + milk",
          serving: "1 bowl",
          why: "Some cereals include added zinc.",
          image:
            "https://images.pexels.com/photos/8383462/pexels-photo-8383462.jpeg",
          steps: ["Add cereal to bowl; pour 200–250 ml milk; top with fruit."],
        },
      ],
      supplement: {
        name: "Zinc (gluconate)",
        dose: "8–15 mg elemental zinc/day",
        note: "Avoid long-term high doses without guidance.",
      },
      tips: [
        "Soak/ferment legumes to reduce phytates",
        "Pair with vitamin C foods",
      ],
    },
    folate: {
      intro: "Support folate with leafy greens, legumes, and fortified grains.",
      causes: [
        "Low intake of greens/legumes/fortified grains",
        "Alcohol use interfering with folate metabolism",
        "Higher needs in pregnancy",
      ],
      foods: [
        {
          name: "Spinach + chickpea salad",
          serving: "1 large bowl",
          why: "Leafy greens and legumes are rich in folate.",
          image:
            "https://images.pexels.com/photos/17597408/pexels-photo-17597408.jpeg",
          steps: [
            "Combine spinach with chickpeas; dress with lemon and olive oil.",
          ],
        },
        {
          name: "Lentil & zucchini salad",
          serving: "1 plate (~300 g)",
          why: "Lentils are excellent folate sources.",
          image:
            "https://images.pexels.com/photos/6145896/pexels-photo-6145896.jpeg",
          steps: ["Cook lentils; sauté zucchini; toss with herbs and lemon."],
        },
        {
          name: "Fortified breakfast cereal",
          serving: "1 bowl",
          why: "Many cereals are folic acid–fortified.",
          image:
            "https://images.pexels.com/photos/8383462/pexels-photo-8383462.jpeg",
          steps: ["Add cereal; pour milk; serve with fruit."],
        },
      ],
      supplement: {
        name: "Folate (folic acid)",
        dose: "400 mcg/day (600 mcg in pregnancy)",
        note: "Consult clinician before use, especially in pregnancy.",
      },
      tips: [
        "Include greens most days",
        "Don’t overcook greens to preserve folate",
      ],
    },
    iodine: {
      intro:
        "Ensure adequate iodine for thyroid health via iodized salt and seafood (if permitted).",
      causes: [
        "Low use of iodized salt",
        "Low seafood/seaweed intake",
        "Higher needs in pregnancy/lactation",
      ],
      foods: [
        {
          name: "Grilled salmon with quinoa",
          serving: "1 fillet (~120 g)",
          why: "Seafood provides iodine and omega-3s.",
          image:
            "https://images.pexels.com/photos/4663250/pexels-photo-4663250.jpeg",
          steps: ["Pan-sear salmon; serve over cooked quinoa with greens."],
        },
        {
          name: "Tofu stir-fry (use iodized salt)",
          serving: "1 plate",
          why: "Use iodized salt when seasoning to add iodine.",
          image:
            "https://images.pexels.com/photos/5848480/pexels-photo-5848480.jpeg",
          steps: ["Stir-fry tofu/veg; season with iodized salt to taste."],
        },
        {
          name: "Fortified dairy/plant milk",
          serving: "250 ml glass",
          why: "Some milks include added iodine (check label).",
          image:
            "https://images.pexels.com/photos/6804191/pexels-photo-6804191.jpeg",
          steps: ["Shake well; pour and enjoy with meals."],
        },
      ],
      supplement: {
        name: "Iodine (potassium iodide)",
        dose: "150 mcg/day",
        note: "Avoid excess; thyroid conditions require clinician guidance.",
      },
      tips: [
        "Prefer iodized salt at home",
        "Check labels for iodine fortification",
      ],
    },
    vitamin_c: {
      intro:
        "Increase vitamin C from fruits and vegetables; supports iron absorption and immunity.",
      causes: [
        "Low fruit/vegetable intake",
        "Smoking increases vitamin C needs",
      ],
      foods: [
        {
          name: "Citrus fruit",
          serving: "1–2 pieces",
          why: "Citrus is rich in vitamin C.",
          image:
            "https://images.pexels.com/photos/1937743/pexels-photo-1937743.jpeg",
          steps: ["Peel and eat fresh; add to salads."],
        },
        {
          name: "Spinach + chickpea salad (with bell pepper)",
          serving: "1 bowl",
          why: "Bell peppers and greens add vitamin C.",
          image:
            "https://images.pexels.com/photos/17597408/pexels-photo-17597408.jpeg",
          steps: ["Toss spinach, chickpeas, diced peppers; dress with lemon."],
        },
        {
          name: "Fortified breakfast bowl",
          serving: "1 bowl",
          why: "Pair cereal with fruit for vitamin C.",
          image:
            "https://images.pexels.com/photos/8383462/pexels-photo-8383462.jpeg",
          steps: ["Add cereal; top with berries or citrus segments."],
        },
      ],
      supplement: {
        name: "Vitamin C",
        dose: "200–500 mg/day",
        note: "Avoid >2000 mg/day unless advised.",
      },
      tips: ["Include fruit/veg at most meals", "Keep pieces ready-to-eat"],
    },
    omega_3: {
      intro: "Add omega-3 sources for heart and brain health (EPA+DHA/ALA).",
      causes: [
        "Low fatty fish intake",
        "Limited nuts/seeds (walnuts, chia, flax)",
      ],
      foods: [
        {
          name: "Grilled salmon with greens",
          serving: "1 fillet (~120 g)",
          why: "Excellent EPA+DHA source.",
          image:
            "https://images.pexels.com/photos/4663250/pexels-photo-4663250.jpeg",
          steps: ["Pan-sear/roast salmon 8–10 min; serve with greens."],
        },
        {
          name: "Oat/seed breakfast bowl",
          serving: "1 bowl",
          why: "Use chia/flax/walnuts for ALA; bowl base pictured.",
          image:
            "https://images.pexels.com/photos/8383462/pexels-photo-8383462.jpeg",
          steps: [
            "Stir 1 tbsp ground flax or chia into oats/yogurt; top with fruit.",
          ],
        },
        {
          name: "Tofu vegetable stir-fry",
          serving: "1 plate",
          why: "Pairs well with walnut or canola oil for ALA.",
          image:
            "https://images.pexels.com/photos/5848480/pexels-photo-5848480.jpeg",
          steps: [
            "Stir-fry tofu/veg; finish with a splash of walnut/canola oil.",
          ],
        },
      ],
      supplement: {
        name: "Omega-3",
        dose: "EPA+DHA 250–500 mg/day (algae oil if vegetarian)",
        note: "Fish oil may interact with anticoagulants.",
      },
      tips: [
        "Include fatty fish 1–2x/week if permitted",
        "Use ground flax/chia daily",
      ],
    },
  };

  const plan = useMemo(() => {
    if (!deficiency) return null;
    const raw = db[deficiency];
    const foods = raw.foods.filter((f) => allowed(f.name));
    return { ...raw, foods } as PlanData;
  }, [deficiency, restrictions.join("|"), allergies.join("|")]);

  return plan;
}

export default function Analyze() {
  const [def, setDef] = useState<DeficiencyKey | "">("");
  const [restrictions, setRestrictions] = useState<Restriction[]>([]);
  const [allergies, setAllergies] = useState("");

  const plan = usePlan(def, restrictions, allergies);

  function toggleRestriction(r: Restriction) {
    setRestrictions((prev) =>
      prev.includes(r) ? prev.filter((x) => x !== r) : [...prev, r],
    );
  }

  return (
    <div className="grid gap-10 lg:grid-cols-2">
      <section>
        <h1 className="text-3xl md:text-4xl font-extrabold tracking-tight">
          Nutrition Survey
        </h1>
        <p className="text-muted-foreground mt-2">
          Select a nutrient deficiency and your constraints. We’ll generate
          clear guidance with pictures and suggested amounts.
        </p>

        <div className="mt-6 space-y-6">
          <label className="block">
            <div className="mb-2 text-sm font-medium">Nutrient deficiency</div>
            <select
              className="w-full rounded-xl border border-border bg-background p-3 shadow-sm focus:outline-none focus:ring-2 focus:ring-ring"
              value={def}
              onChange={(e) => setDef(e.target.value as DeficiencyKey | "")}
            >
              <option value="">Select…</option>
              <option value="iron">Iron</option>
              <option value="vitamin_d">Vitamin D</option>
              <option value="vitamin_b12">Vitamin B12</option>
              <option value="calcium">Calcium</option>
              <option value="magnesium">Magnesium</option>
              <option value="zinc">Zinc</option>
              <option value="folate">Folate</option>
              <option value="iodine">Iodine</option>
              <option value="vitamin_c">Vitamin C</option>
              <option value="omega_3">Omega-3</option>
            </select>
          </label>

          <div>
            <div className="mb-2 text-sm font-medium">
              Dietary restrictions (optional)
            </div>
            <div className="flex flex-wrap gap-2">
              {(
                ["vegetarian", "vegan", "kosher", "halal"] as Restriction[]
              ).map((r) => (
                <button
                  key={r}
                  type="button"
                  onClick={() => toggleRestriction(r)}
                  className={cn(
                    "rounded-full border px-3 py-1 text-sm",
                    restrictions.includes(r)
                      ? "bg-primary text-primary-foreground border-transparent"
                      : "bg-background border-border",
                  )}
                >
                  {r}
                </button>
              ))}
            </div>
          </div>

          <label className="block">
            <div className="mb-2 text-sm font-medium">
              Allergies (comma-separated)
            </div>
            <input
              type="text"
              value={allergies}
              onChange={(e) => setAllergies(e.target.value)}
              placeholder="e.g., peanut, dairy"
              className="w-full rounded-xl border border-border bg-background p-3 shadow-sm focus:outline-none focus:ring-2 focus:ring-ring"
            />
          </label>

          {def && (
            <div className="mt-8 rounded-xl border border-border bg-card/60 p-4 shadow-sm">
              <h2 className="text-lg font-semibold">
                Why these are recommended
              </h2>
              <p className="mt-2 text-sm text-muted-foreground">
                We prioritize foods and supplements that efficiently raise{" "}
                {def.replace("_", " ")} while respecting your dietary rules and
                allergies.
              </p>
              <ul className="mt-3 list-disc pl-6 text-sm text-muted-foreground space-y-1">
                <li>
                  Focus:{" "}
                  {def === "iron"
                    ? "Improve iron status and absorption (pair with vitamin C; avoid tea/coffee near iron)."
                    : def === "vitamin_d"
                      ? "Increase vitamin D through fortified foods/fish and a safe daily D3 dose."
                      : def === "vitamin_b12"
                        ? "Ensure reliable B12 from fortified foods or supplements, especially for vegans."
                        : def === "calcium"
                          ? "Reach ~1000–1200 mg/day from food + split supplements with vitamin D support."
                          : def === "magnesium"
                            ? "Raise magnesium with legumes, grains, nuts; gentle supplemental dose if needed."
                            : def === "zinc"
                              ? "Add zinc from legumes/tofu/fortified foods; soaking/fermenting reduces phytates."
                              : def === "folate"
                                ? "Emphasize leafy greens, legumes, and fortified grains to raise folate."
                                : def === "iodine"
                                  ? "Use iodized salt and include seafood or fortified milks if permitted."
                                  : def === "vitamin_c"
                                    ? "Add fruits/vegetables rich in vitamin C daily."
                                    : "Boost omega-3 via fish (EPA+DHA) or seeds/oils (ALA)."}
                </li>
                <li>
                  Serving guidance mirrors practical portions shown on the right
                  so you know how much to take.
                </li>
                <li>
                  Supplements: typical amount{" "}
                  {plan?.supplement.dose ?? "as indicated"}; confirm with your
                  clinician.
                </li>
                <li>
                  Filters applied silently:{" "}
                  {restrictions.length ? restrictions.join(", ") : "none"}{" "}
                  {allergies ? `(allergies filtered: ${allergies})` : ""}.
                </li>
              </ul>
              {plan?.causes?.length ? (
                <div className="mt-4">
                  <div className="font-medium">Possible causes</div>
                  <ul className="mt-2 list-disc pl-6 text-sm text-muted-foreground">
                    {plan.causes.map((c) => (
                      <li key={c}>{c}</li>
                    ))}
                  </ul>
                </div>
              ) : null}
              {def && symptomsDB[def]?.length ? (
                <div className="mt-4">
                  <div className="font-medium">Common symptoms</div>
                  <ul className="mt-2 list-disc pl-6 text-sm text-muted-foreground">
                    {symptomsDB[def].map((s) => (
                      <li key={s}>{s}</li>
                    ))}
                  </ul>
                </div>
              ) : null}
              <p className="mt-3 text-xs text-muted-foreground">
                Note: Educational information, not medical advice. Personal
                needs vary with labs, meds, and conditions.
              </p>
            </div>
          )}

          <p className="text-xs text-muted-foreground">
            Disclaimer: Educational use only, not medical advice. Consult a
            clinician before starting supplements.
          </p>
        </div>
      </section>

      <section>
        <div className="rounded-xl border border-border bg-card/60 backdrop-blur p-6 shadow-sm min-h-[320px]">
          {!plan ? (
            <p className="text-muted-foreground">
              Choose a nutrient to see recommendations in plain language.
            </p>
          ) : (
            <div className="space-y-6">
              <div>
                <h2 className="text-xl font-bold capitalize">
                  Plan for {def.replace("_", " ")}
                </h2>
                <p className="mt-2 text-sm text-muted-foreground">
                  {plan.intro}
                </p>
              </div>

              <div>
                <h3 className="font-semibold">What to eat</h3>
                <ul className="mt-3 grid gap-4 md:grid-cols-2">
                  {plan.foods.map((f) => (
                    <li
                      key={f.name}
                      className="overflow-hidden rounded-xl border border-border"
                    >
                      <img
                        src={f.image}
                        alt={f.name}
                        className="h-32 w-full object-cover"
                      />
                      <div className="p-3">
                        <div className="font-medium">{f.name}</div>
                        <div className="text-xs text-muted-foreground">
                          Serving: {f.serving}
                        </div>
                        <p className="mt-1 text-sm text-muted-foreground">
                          {f.why}
                        </p>
                      </div>
                    </li>
                  ))}
                  {plan.foods.length === 0 && (
                    <li className="text-muted-foreground">
                      All suggested foods are filtered out by your
                      restrictions/allergies. Try adjusting filters.
                    </li>
                  )}
                </ul>
              </div>

              <div>
                <h3 className="font-semibold">Recipes: How to cook</h3>
                <div className="mt-3 grid gap-4">
                  {plan.foods.map((f) => (
                    <div
                      key={f.name}
                      className="rounded-xl border border-border p-4"
                    >
                      <div className="font-medium">{f.name}</div>
                      <div className="text-xs text-muted-foreground">
                        Serving: {f.serving}
                      </div>
                      <ol className="mt-2 list-decimal pl-6 text-sm text-muted-foreground space-y-1">
                        {f.steps.map((s, i) => (
                          <li key={i}>{s}</li>
                        ))}
                      </ol>
                    </div>
                  ))}
                  {plan.foods.length === 0 && (
                    <p className="text-muted-foreground">
                      No recipes due to current filters.
                    </p>
                  )}
                </div>
              </div>

              <div>
                <h3 className="font-semibold">Supplements</h3>
                <div className="mt-2 flex items-start gap-3 rounded-lg border border-border p-3">
                  <img
                    src="https://images.pexels.com/photos/4489301/pexels-photo-4489301.jpeg"
                    alt="Supplement"
                    className="h-14 w-20 object-cover rounded"
                  />
                  <div>
                    <div className="font-medium">{plan.supplement.name}</div>
                    <div className="text-sm">
                      Suggested amount: {plan.supplement.dose}
                    </div>
                    {plan.supplement.note && (
                      <p className="text-xs text-muted-foreground mt-1">
                        {plan.supplement.note}
                      </p>
                    )}
                  </div>
                </div>
              </div>

              {plan.tips.length > 0 && (
                <div>
                  <h3 className="font-semibold">Tips</h3>
                  <ul className="mt-2 list-disc pl-6 text-sm text-muted-foreground">
                    {plan.tips.map((t) => (
                      <li key={t}>{t}</li>
                    ))}
                  </ul>
                </div>
              )}
            </div>
          )}
        </div>
      </section>
    </div>
  );
}
