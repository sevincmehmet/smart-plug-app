// 1. Öncelikle entry tipi
type PersonnelLocationEntry = readonly [number, string];

// 2. rawPersonnelLocationEntries tipi (opsiyonel, zaten as const var)
const rawPersonnelLocationEntries: readonly PersonnelLocationEntry[] = [
  [1, "Yatak Odası"],
  [2, "Ana Yatak Odası"],
  [3, "Koridor"],
  [4, "Mutfak"],
  [5, "Ofis"],
  [6, "Ders Odası"],
] as const;

// 3. personnelLocationOptions tipi (key: number, value: string)
export const personnelLocationOptions: Record<number, string> =
  Object.fromEntries(rawPersonnelLocationEntries);

// 4. personnelLocationArray tipi
export interface PersonnelLocation {
  id: number;
  label: string;
}

export const personnelLocationArray: PersonnelLocation[] =
  rawPersonnelLocationEntries.map(([id, label]) => ({ id, label }));

// 5. Props için interface örneği
export interface LocationPickerProps {
  selectedId: number;
  onChange: (id: number) => void;
  options: PersonnelLocation[];
}
