export const MEASUREMENT_LABELS: Record<string, string> = {
  Output_Shape: "Body Shape",
  Natural_waist_Full: "Natural Waist (Full)",
  Hips_Full: "Hips (Full)",
  Abdomen_Full: "Abdomen (Full)",
  Thigh_Left: "Thigh Left",
  Thigh_Right: "Thigh Right",
  Knee_Left: "Knee Left",
  Knee_Right: "Knee Right",
  Calf_Left: "Calf Left",
  Calf_Right: "Calf Right",
  Ankle_Girth_Left: "Ankle Girth Left",
  Ankle_Girth_Right: "Ankle Girth Right",
  Outseam_Left: "Outseam Left",
  Outseam_Right: "Outseam Right",
  Inseam_Left: "Inseam Left",
  Inseam_Right: "Inseam Right",
  Neck_Full: "Neck (Full)",
  Left_Biceps: "Left Biceps",
  Left_Elbow: "Left Elbow",
  Left_Forearm: "Left Forearm",
  Left_Wrist: "Left Wrist",
  Right_Biceps: "Right Biceps",
  Right_Elbow: "Right Elbow",
  Right_Forearm: "Right Forearm",
  Right_Wrist: "Right Wrist",
  Chest_Full: "Chest (Full)",
  Bust_Full: "Bust (Full)",
  scanID: "Scan ID",
};

export type MeasurementCategory =
  | "bodyShape"
  | "torso"
  | "legs"
  | "arms"
  | "scanInfo"
  | "other";

const CATEGORY_KEYS: Record<MeasurementCategory, string[]> = {
  bodyShape: ["Output_Shape"],
  torso: [
    "Natural_waist_Full",
    "Hips_Full",
    "Abdomen_Full",
    "Chest_Full",
    "Bust_Full",
    "Neck_Full",
  ],
  legs: [
    "Thigh_Left",
    "Thigh_Right",
    "Knee_Left",
    "Knee_Right",
    "Calf_Left",
    "Calf_Right",
    "Ankle_Girth_Left",
    "Ankle_Girth_Right",
    "Outseam_Left",
    "Outseam_Right",
    "Inseam_Left",
    "Inseam_Right",
  ],
  arms: [
    "Left_Biceps",
    "Left_Elbow",
    "Left_Forearm",
    "Left_Wrist",
    "Right_Biceps",
    "Right_Elbow",
    "Right_Forearm",
    "Right_Wrist",
  ],
  scanInfo: ["scanID"],
  other: [],
};

const CATEGORY_TITLES: Record<MeasurementCategory, string> = {
  bodyShape: "Body Shape",
  torso: "Torso Measurements",
  legs: "Leg Measurements",
  arms: "Arm Measurements",
  scanInfo: "Scan Information",
  other: "Other Measurements",
};

export function getMeasurementLabel(key: string): string {
  return MEASUREMENT_LABELS[key] ?? key.replace(/_/g, " ");
}

const PAIRED_KEYS: Record<string, [string, string]> = {
  Thigh: ["Thigh_Left", "Thigh_Right"],
  Knee: ["Knee_Left", "Knee_Right"],
  Calf: ["Calf_Left", "Calf_Right"],
  "Ankle Girth": ["Ankle_Girth_Left", "Ankle_Girth_Right"],
  Outseam: ["Outseam_Left", "Outseam_Right"],
  Inseam: ["Inseam_Left", "Inseam_Right"],
  Biceps: ["Left_Biceps", "Right_Biceps"],
  Elbow: ["Left_Elbow", "Right_Elbow"],
  Forearm: ["Left_Forearm", "Right_Forearm"],
  Wrist: ["Left_Wrist", "Right_Wrist"],
};

export function isNumericMeasurement(key: string): boolean {
  return key !== "scanID" && key !== "Output_Shape";
}

export function formatMeasurementValue(key: string, value: string): string {
  if (!isNumericMeasurement(key)) return value;
  const num = parseFloat(value);
  return Number.isNaN(num) ? value : `${value} cm`;
}

export type MeasurementRow =
  | { type: "single"; key: string; value: string }
  | { type: "paired"; label: string; left: string; right: string };

export function getMeasurementRows(entries: [string, string][]): MeasurementRow[] {
  const map = Object.fromEntries(entries);
  const used = new Set<string>();
  const rows: MeasurementRow[] = [];

  for (const [pairLabel, [leftKey, rightKey]] of Object.entries(PAIRED_KEYS)) {
    const leftVal = map[leftKey];
    const rightVal = map[rightKey];
    if (leftVal != null || rightVal != null) {
      rows.push({
        type: "paired",
        label: pairLabel,
        left: leftVal ?? "—",
        right: rightVal ?? "—",
      });
      used.add(leftKey);
      used.add(rightKey);
    }
  }

  for (const [key, value] of entries) {
    if (!used.has(key)) {
      rows.push({ type: "single", key, value });
    }
  }

  return rows;
}

export function getGroupedMeasurements(
  results: Record<string, string>
): { category: MeasurementCategory; title: string; entries: [string, string][] }[] {
  const knownKeys = new Set(
    (Object.keys(CATEGORY_KEYS) as MeasurementCategory[]).flatMap(
      (c) => CATEGORY_KEYS[c]
    )
  );
  const otherEntries: [string, string][] = Object.entries(results).filter(
    ([k]) => !knownKeys.has(k)
  ) as [string, string][];

  const groups = (Object.keys(CATEGORY_KEYS) as MeasurementCategory[]).map(
    (category) => {
      const keys = CATEGORY_KEYS[category];
      const entries = keys
        .filter((k) => k in results)
        .map((k) => [k, results[k]] as [string, string]);
      return {
        category,
        title: CATEGORY_TITLES[category],
        entries,
      };
    }
  ).filter((g) => g.entries.length > 0);

  if (otherEntries.length > 0) {
    groups.push({
      category: "other",
      title: "Other Measurements",
      entries: otherEntries,
    });
  }
  return groups;
}
