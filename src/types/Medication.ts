import type { Unit } from "./Unit"

export interface MedicationInfo {
  id: string,
  typeOfMed?: string,
  medName?: string,
  dosage?: number,
  unit?: Unit,
  frequency?: string,
  cibal?: 'ac'|'pc',
  duration?: string,
  route?: string,
  quantity?: number,
  remarks?: string
}
