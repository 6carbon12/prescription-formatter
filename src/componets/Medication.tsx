import { useEffect, useState } from "react"
import type { MedicationInfo } from "../types/Medication"
import ms from "ms"

type MedicationProps = {
  id: string
  data: MedicationInfo
  onChange: (meds: MedicationInfo) => void
  onRemove: (id: number) => void
}

function Medication({ id, data, onChange, onRemove }: MedicationProps) {
  async function handleChange<K extends keyof MedicationInfo>(
    key: K,
    value: MedicationInfo[K],
  ) 
  {
    let remarks = data.remarks
    if(key === 'frequency' ) {
      console.log('frequency called ', value)
      switch(value) {
        case 'OD':
          remarks = '8am'
          break
        case 'BD':
          remarks = '8am-8pm'
          break
        case 'TID':
          remarks = '8am-1pm-8pm'
          break
        case 'QID':
          remarks = '8am-1pm-5pm-9pm'
          break
        default:
          remarks = ''
      }
    }
    onChange({ ...data, 'remarks': remarks, [key]: value, })
  }
  const [isPRN, setIsPRN] = useState(data.frequency === "PRN")
  const [isOD, setIsOD] = useState(data.frequency === "OD")

  function durationSet(value: React.ChangeEvent<HTMLInputElement>) {
    try {
      let duration: string = ms(ms(value.target.value), { long: true })
      const num = Number(duration.split(" ")[0])
      const unit = duration.split(" ")[1]
      const isMin = unit === "minutes"
      const isMs = unit === "ms"
      if (isMin) {
        duration = num + " months"
      } else if (isMs) {
        duration = num + " days"
      } else if (num % 7 === 0) {
        duration = num / 7 + " weeks"
      } else if (num % 365.25 === 0 || num % 365 === 0) {
        duration = Math.ceil(num / 365.25) + " years"
      }
      handleChange('duration', duration)
    } catch (e: unknown) {
      console.error(e)
    }
  }
  useEffect(() => {
    setIsPRN(data.frequency === "PRN")
    setIsOD(data.frequency === "OD")
  }, [data.frequency])

  return (
    <div className="flex flex-col">
      <div className="flex">
        <select
          name="typeOfMed"
          id="typeOfMed"
          onChange={(e) => handleChange("typeOfMed", e.target.value)}
        >
          <option value="notSelected">--Select-type--</option>
          <option value="Cap.">Cap</option>
          <option value="Tab.">Tab</option>
          <option value="Syr.">Syr</option>
          <option value="Loz.">Loz</option>
          <option value="Pulv.">Pulv</option>
          <option value="Inj.">Inj</option>
          <option value="Amp.">Amp</option>
          <option value="Oint.">Oint</option>
          <option value="Cre.">Cre</option>
          <option value="Inh.">Inh</option>
        </select>
        <input
          type="text"
          placeholder="Medicine Name"
          onChange={(e) => handleChange("medName", e.target.value)}
        />
        <input
          type="text"
          placeholder="Dosage"
          onChange={(e) => handleChange("dosage", Number(e.target.value))}
        />
        <select
          name="unit"
          id="unit"
          onChange={(e) => handleChange("unit", e.target.value)}
        >
          <option value="">--Select-Unit--</option>
          <option value="mcg">mcg</option>
          <option value="mg">mg</option>
          <option value="mL">mL</option>
          <option value="">ratio</option>
        </select>
        <select
          name="frequency"
          id="frequency"
          onChange={(e) => handleChange("frequency", e.target.value)}
        >
          <option value="notSelected">--Select-Frequency--</option>
          <option value="OD">OD - Once Daily</option>
          <option value="BD">BD - Twice Daily</option>
          <option value="TID">TID - Three times a day</option>
          <option value="QID">QID - Four times a day</option>
          <option value="QHS">QHS - Before Bedtime</option>
          <option value="Q4D">Q4H - Every four hours</option>
          <option value="STAT">STAT - Immediately</option>
          <option value="PRN">PRN - As needed</option>
        </select>
        {isOD && (
          <select
            name="remarks"
            id="remarks"
            onChange={(e) => handleChange("remarks", e.target.value)}
          >
            <option value="8am">Morining - 8am</option>
            <option value="1pm">Afternoon - 1pm</option>
            <option value="8pm">Night - 8pm</option>
          </select>
        )}
        {isPRN && (
          <input
            type="number"
            placeholder="Quantity"
            onChange={(e) => handleChange("quantity", Number(e.target.value))}
          />
        )}
        <div className="flex flex-col">
          <div>
            <input
              id={`after${id}`}
              type="radio"
              defaultChecked={true}
              name={`cibalStatus${id}`}
              onChange={(e) =>
                e.target.checked ? handleChange('cibal', 'ac') : handleChange('cibal', 'pc')
              }
            />
            <label htmlFor={`after${id}`}>After Meals</label>
          </div>
          <div>
            <input
              id={`before${id}`}
              type="radio"
              name={`cibalStatus${id}`}
              onChange={(e) =>
                e.target.checked ? handleChange('cibal', 'ac') : handleChange('cibal', 'pc')
              }
            />
            <label htmlFor={`before${id}`}>Before Meals</label>
          </div>
        </div>
        <input
          id="duration"
          type="text"
          placeholder="duration"
          onBlur={(e) => (e.target.value = data.duration!)}
          onChange={(e) => durationSet(e)}
        />
        <select
          name="route"
          id="route"
          onChange={(e) => handleChange('route', e.target.value)}
        >
          <option value="notSelected">--Select-Route--</option>
          <option value="PO">PO - Per Oral</option>
          <option value="SL">SL - Sub Lingual</option>
          <option value="IV">IV - Intravenus</option>
          <option value="IM">IM - Intramuscular</option>
          <option value="ID">ID - Intradermal</option>
          <option value="subQ">subQ - subcutaneous</option>
          <option value="TD">TD - Transdermal</option>
          <option value="INH">INH - Inhaled</option>
          <option value="NAS">NAS - Nasal</option>
          <option value="PV">PV - Per Vaginal</option>
          <option value="PR">PR - Per Rectal</option>
        </select>
        <button className="bg-red-400" onClick={() => onRemove(id)}>
          Delete
        </button>
      </div>
    </div>
  )
}

export default Medication
