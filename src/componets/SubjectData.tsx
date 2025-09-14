import type { SubjectDataType } from "../types/SubjectData"

interface Props {
  data: SubjectDataType
  onChange: (updated: SubjectDataType) => void
}
function SubjectData({ data, onChange }: Props) {
  function handleChange<K extends keyof SubjectDataType>(key: K, value: SubjectDataType[K]) {
    onChange({...data, [key]: value})
  }
  return (
    <div id="details" className="flex">
      <div id="patientDetails" className="flex flex-col">
        <input
          type="text"
          placeholder="Pat Name"
          onChange={e => handleChange('patientName', e.target.value)}
        />
        <input
          type="number"
          placeholder="age"
          onChange={e => handleChange('patientAge', Number(e.target.value))}
        />
        <textarea
          name="patientAddress"
          id="patientAddress"
          placeholder="patientAddress"
          onChange={e => handleChange('patientAddress', e.target.value)}
        ></textarea>
      </div>
      <div id="doctorDetails" className="flex flex-col">
        <input
          type="text"
          placeholder="Doc Name"
          onChange={e => handleChange('doctorName', e.target.value)}
        />
        <input
          type="tel"
          placeholder="Phone Number"
          onChange={e => handleChange('doctorNumber', e.target.value)}
        />
        <input
          type="text"
          placeholder="Register Number"
          onChange={e => handleChange('doctorRegisterNumber', e.target.value)}
        />
      </div>
      <textarea
        name="diagnosis"
        id="diagnosis"
        placeholder="diagnosis"
        onChange={e => handleChange('diagnosis', e.target.value)}
      ></textarea>
    </div>
  )
}

export default SubjectData
