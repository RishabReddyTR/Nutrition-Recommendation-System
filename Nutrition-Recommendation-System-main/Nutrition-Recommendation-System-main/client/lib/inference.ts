export type Sex = "male" | "female";

export interface UserProfile {
  user_id: string;
  age: number;
  sex: Sex;
  weight_kg: number;
  height_cm: number;
  activity_level: "sedentary" | "light" | "moderate" | "active" | "very_active";
  medical_conditions?: string[];
  allergies?: string[];
  dietary_restrictions?: string[];
}

export interface LabResults {
  serum_ferritin_ng_per_ml?: number;
  vitamin_b12_pg_per_ml?: number;
  hemoglobin_g_per_dl?: number;
  vitamin_d_25oh_ng_per_ml?: number;
}

export interface SymptomsInput {
  reported_fatigue?: boolean;
  minimal_sun_exposure?: boolean;
  diet_lacks_fortified_dairy_or_fish?: boolean;
}

export interface InferredDeficiency {
  nutrient: string;
  confidence: "low" | "medium" | "high";
  evidence: string[];
}

export interface RecommendationMeal {
  name: string;
  serving_size: string;
  nutrient_contribution: Record<string, number>;
}

export interface RecommendationReport {
  user_id: string;
  date: string;
  inferred_deficiencies: InferredDeficiency[];
  recommendations: {
    meals: RecommendationMeal[];
    supplements: { name: string; dose: string; note?: string }[];
    grocery_list: string[];
  };
}

function genderHbThreshold(sex: Sex): number {
  return sex === "male" ? 13.2 : 11.7; // g/dL (approx adult ref)
}

export function inferDeficiencies(
  profile: UserProfile,
  labs: LabResults,
  symptoms: SymptomsInput,
): InferredDeficiency[] {
  const inferred: InferredDeficiency[] = [];

  // Iron deficiency rule
  const ironEvidence: string[] = [];
  if (
    labs.serum_ferritin_ng_per_ml !== undefined &&
    labs.serum_ferritin_ng_per_ml < 15
  ) {
    ironEvidence.push(`serum_ferritin:${labs.serum_ferritin_ng_per_ml}`);
  }
  if (
    labs.hemoglobin_g_per_dl !== undefined &&
    labs.hemoglobin_g_per_dl < genderHbThreshold(profile.sex)
  ) {
    ironEvidence.push(`hemoglobin:${labs.hemoglobin_g_per_dl}`);
  }
  if (symptoms.reported_fatigue) ironEvidence.push("symptoms:fatigue");
  if (ironEvidence.length >= 2) {
    inferred.push({
      nutrient: "iron",
      confidence: "high",
      evidence: ironEvidence,
    });
  }

  // Vitamin D insufficiency heuristic
  const dEvidence: string[] = [];
  if (
    labs.vitamin_d_25oh_ng_per_ml !== undefined &&
    labs.vitamin_d_25oh_ng_per_ml < 20
  ) {
    dEvidence.push(`vitamin_d_25oh:${labs.vitamin_d_25oh_ng_per_ml}`);
  }
  if (symptoms.diet_lacks_fortified_dairy_or_fish)
    dEvidence.push("diet_lacks_fortified_dairy_or_fish");
  if (symptoms.minimal_sun_exposure) dEvidence.push("minimal_sun_exposure");
  if (dEvidence.length >= 2) {
    inferred.push({
      nutrient: "vitamin_d",
      confidence: "medium",
      evidence: dEvidence,
    });
  }

  return inferred;
}

export function planFromDeficiencies(
  profile: UserProfile,
  inferred: InferredDeficiency[],
): RecommendationReport {
  const meals: RecommendationMeal[] = [];
  const supplements: { name: string; dose: string; note?: string }[] = [];
  const grocery: string[] = [];

  const restrictions = new Set(
    (profile.dietary_restrictions || []).map((s) => s.toLowerCase()),
  );

  function allow(food: string): boolean {
    // Very naive hidden restriction filter
    if (
      restrictions.has("vegetarian") &&
      /(chicken|beef|pork|fish|salmon|tuna)/i.test(food)
    )
      return false;
    if (
      restrictions.has("vegan") &&
      /(milk|cheese|egg|yogurt|honey)/i.test(food)
    )
      return false;
    if ((profile.allergies || []).some((a) => new RegExp(a, "i").test(food)))
      return false;
    return true;
  }

  for (const d of inferred) {
    if (d.nutrient === "iron") {
      const salad = {
        name: "Spinach + chickpea salad",
        serving_size: "1 bowl",
        nutrient_contribution: { iron_mg: 6.5, vitamin_c_mg: 15 },
      };
      if (allow(salad.name)) meals.push(salad);
      supplements.push({
        name: "Oral iron (ferrous sulfate)",
        dose: "60 mg elemental iron/day",
        note: "consult physician before starting",
      });
      if (allow("spinach")) grocery.push("spinach 200g");
      if (allow("chickpeas")) grocery.push("chickpeas 400g (canned)");
      if (allow("citrus")) grocery.push("citrus fruit 2-3");
    }
    if (d.nutrient === "vitamin_d") {
      const bowl = {
        name: "Mushroom + fortified oat milk bowl",
        serving_size: "1 bowl",
        nutrient_contribution: { vitamin_d_iu: 120, calcium_mg: 150 },
      };
      if (allow(bowl.name)) meals.push(bowl);
      supplements.push({
        name: "Vitamin D3",
        dose: "800–1000 IU/day",
        note: "confirm with clinician if taking other meds",
      });
      if (allow("mushrooms")) grocery.push("mushrooms 250g");
      if (allow("fortified oat milk")) grocery.push("fortified oat milk 1L");
    }
  }

  const now = new Date();
  return {
    user_id: profile.user_id,
    date: now.toISOString().slice(0, 10),
    inferred_deficiencies: inferred,
    recommendations: { meals, supplements, grocery_list: grocery },
  };
}

export function exampleProfile(): UserProfile {
  return {
    user_id: "u123",
    age: 34,
    sex: "female",
    weight_kg: 62.5,
    height_cm: 165,
    activity_level: "moderate",
    medical_conditions: ["hypothyroidism"],
    allergies: ["peanut"],
    dietary_restrictions: ["vegetarian"],
  };
}

export function exampleLabs(): LabResults {
  return {
    serum_ferritin_ng_per_ml: 12,
    vitamin_b12_pg_per_ml: 180,
    hemoglobin_g_per_dl: 11.2,
  };
}

export function exampleSymptoms(): SymptomsInput {
  return {
    reported_fatigue: true,
    minimal_sun_exposure: false,
    diet_lacks_fortified_dairy_or_fish: true,
  };
}
