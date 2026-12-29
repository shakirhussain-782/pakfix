export interface KarachiAreaGroup {
  zone: string;
  areas: readonly string[];
}

export const KARACHI_AREA_GROUPS: readonly KarachiAreaGroup[] = [
  {
    zone: "South",
    areas: [
      "Clifton",
      "DHA (Phases 1–8)",
      "Saddar",
      "Bath Island",
      "Civil Lines",
      "Garden",
    ],
  },
  {
    zone: "East",
    areas: [
      "Gulshan-e-Iqbal",
      "Gulistan-e-Jauhar",
      "PECHS",
      "Bahadurabad",
      "KDA Scheme 1",
      "Tariq Road",
      "Askari 4",
    ],
  },
  {
    zone: "Central",
    areas: [
      "North Nazimabad",
      "Nazimabad",
      "Federal B Area",
      "North Karachi",
      "Buffer Zone",
      "Liaquatabad",
    ],
  },
  {
    zone: "West & Keamari",
    areas: ["SITE", "Orangi Town", "Baldia Town", "Mauripur", "Keamari"],
  },
  {
    zone: "Malir & Korangi",
    areas: [
      "Malir Cantt",
      "Model Colony",
      "Shah Faisal Colony",
      "Korangi",
      "Landhi",
    ],
  },
] as const;

export const ALL_KARACHI_AREAS: readonly string[] = KARACHI_AREA_GROUPS.flatMap(
  (group) => group.areas
);

export const KARACHI_FOOTER_HUBS: readonly {
  label: string;
  areaParam: string;
}[] = [
  { label: "Clifton & DHA", areaParam: "Clifton" },
  { label: "PECHS & Bahadurabad", areaParam: "PECHS" },
  { label: "Gulshan & Jauhar", areaParam: "Gulshan-e-Iqbal" },
  { label: "North Nazimabad & F.B. Area", areaParam: "North Nazimabad" },
  { label: "Malir & Shah Faisal", areaParam: "Malir Cantt" },
  { label: "Saddar & Garden", areaParam: "Saddar" },
  { label: "Korangi & Landhi", areaParam: "Korangi" },
  { label: "North Karachi & Buffer Zone", areaParam: "North Karachi" },
];

function normalizeArea(value: string): string {
  const lowered = value.trim().toLowerCase();
  if (lowered === "dha" || lowered.startsWith("dha (")) {
    return "dha";
  }
  return lowered;
}

/**
 * Matches a provider's base area or covered areas against a user-selected Karachi locality.
 */
export function matchesKarachiArea(
  providerArea: string,
  areasCovered: readonly string[],
  selectedArea: string
): boolean {
  const target = normalizeArea(selectedArea);
  if (!target) return true;

  if (normalizeArea(providerArea) === target) {
    return true;
  }

  return areasCovered.some((area) => normalizeArea(area) === target);
}
