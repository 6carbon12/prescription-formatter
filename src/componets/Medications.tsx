import Medication from "./Medication"
import type { MedicationInfo } from "../types/Medication"

function Medications({meds, setMeds}: {meds: MedicationInfo[], setMeds: React.Dispatch<React.SetStateAction<MedicationInfo[]>>}) {

  function updateMeds(medInfo: MedicationInfo, index: number) {
    const newMeds = [...meds]
    newMeds[index] = medInfo
    setMeds(newMeds)
  }

  function removeMeds(index: number) {
    setMeds(meds.filter((_, i) => i !== index))
  }

  return (
    <>
      {meds.map((med, i) => (
        <Medication id={med.id} key={med.id} onRemove={removeMeds} data={med} onChange={m => updateMeds(m ,i)}/>
      ))}
      <button
        onClick={() => setMeds((pMeds) => [...pMeds, {id: crypto.randomUUID()}])}
      >
        More
      </button>
    </>
  )
}

export default Medications
