import { useEffect, useRef, useState } from "react"
import SubjectData from "./componets/SubjectData"
import Medications from "./componets/Medications"
import type { MedicationInfo } from "./types/Medication"
import { useReactToPrint } from "react-to-print"
import type { SubjectDataType } from "./types/SubjectData"

const routes = {
  PO: "PO - Per Oral",
  SL: "SL - Sub Lingual",
  IV: "IV - Intravenus",
  IM: "IM - Intramuscular",
  ID: "ID - Intradermal",
  subQ: "subQ - subcutaneous",
  TD: "TD - Transdermal",
  INH: "INH - Inhaled",
  NAS: "NAS - Nasal",
  PV: "PV - Per Vaginal",
  PR: "PR - Per Rectal",
}

const frequencies = {
  notSelected: "",
  OD: "OD - Once Daily",
  BD: "BD - Twice Daily",
  TID: "TID - Three times a day",
  QID: "QID - Four times a day",
  QHS: "QHS - Before Bedtime",
  Q4D: "Q4H - Every four hours",
  STAT: "STAT - Immediately",
  PRN: "PRN - As needed",
}

const freqOrder = {
  OD: 1,
  BD: 2,
  TID: 3,
  QID: 4,
  QHS: 1,
  Q4D: 6,
  STAT: 1,
}

function App() {
  const [meds, setMeds] = useState<MedicationInfo[]>([
    { id: crypto.randomUUID() },
  ])
  const [subjectData, setSubjectData] = useState<SubjectDataType>()
  const preview = useRef(null)
  const handlePrint = useReactToPrint({
    contentRef: preview,
    ignoreGlobalStyles: true,
  })
  const [content, setContent] = useState("")
  const template = useRef("")

  function formatDate(date) {
    const dd = String(date.getDate()).padStart(2, "0")
    const mm = String(date.getMonth() + 1).padStart(2, "0")
    const yyyy = date.getFullYear()

    let hours = date.getHours()
    const minutes = String(date.getMinutes()).padStart(2, "0")
    const ampm = hours >= 12 ? "PM" : "AM"
    hours = hours % 12 || 12 // convert 0 → 12

    return `${dd}-${mm}-${yyyy} ${hours.toString().padStart(2, "0")}:${minutes} ${ampm}`
  }
  function print() {
    handlePrint()
    console.table(meds)
  }

  useEffect(() => {
    async function getTemplate() {
      const res = await fetch("/template.html")
      const htmlFile = await res.text()
      console.log("fetched")
      template.current = htmlFile
    }
    getTemplate()
  }, [])

  useEffect(() => {
    let tableString = ``
    const tdClass =
      '"border: 1px solid black; border-collapse: collapse; padding: 1rem; width: initial; word-wrap: normal; overflow-wrap: anywhere; font-size: 1.15rem"'
    console.log(tdClass)
    meds.map((med, i) => {
      let quantity = 0
      if (med.frequency === "PRN") {
        quantity = med.quantity!
      } else {
        quantity =
          freqOrder[med.frequency] * Number(med.duration?.split(" ")[0]) || 0
      }

      const unit = med.duration?.split(" ")[1]
      if (unit === "months") {
        quantity = quantity * 30
      } else if (unit === "weeks") {
        quantity = quantity * 7
      }

      const cibalNeeded =
        med.frequency === "OD" ||
        med.frequency === "BD" ||
        med.frequency === "TID" ||
        med.frequency === "QID"

      let cibal
      if (cibalNeeded) {
        cibal = med.cibal === "ac" ? "Before Meal" : "After Meal"
      }
      else {
        cibal = ''
      }
      const typeOfMed   = med.typeOfMed   ? med.typeOfMed   : ""
      const medName     = med.medName     ? med.medName     : ""
      const dosage      = med.dosage      ? med.dosage      : ""
      const medUnit     = med.unit        ? med.unit        : ""
      const duration    = med.duration    ? med.duration    : ""
      const remarks     = med.remarks     ? med.remarks     : "-"
      const quantityStr = quantity        ? `${quantity} No(s)` : ""

      tableString =
        tableString +
        ` 
        <tr>
        <td style=${tdClass}>${i + 1}</td>
        <td style=${tdClass}>${typeOfMed} ${medName}</td>
        <td style=${tdClass}>${dosage} ${medUnit}</td>
        <td style=${tdClass}>${frequencies[med.frequency] || "-"}</td>
        <td style=${tdClass}>${duration}</td>
        <td style=${tdClass}>${quantityStr}</td>
        <td style=${tdClass}>${routes[med.route] || "-"}</td>
        <td style=${tdClass}>${remarks} <br/> ${cibal}</td>
        </tr>
        `
    })

    let newContent = template.current.replace("{{table}}", tableString)
    newContent = newContent
      .replace("{{patientName}}", subjectData?.patientName ?? "")
      .replace("{{patientAge}}", String(subjectData?.patientAge ?? ""))
      .replace("{{patientAddress}}", subjectData?.patientAddress ?? "")
      .replace("{{doctorName}}", subjectData?.doctorName ?? "")
      .replace("{{doctorAddress}}", subjectData?.doctorAddress ?? "")
      .replace("{{doctorNumber}}", subjectData?.doctorNumber ?? "")
      .replace(
        "{{doctorRegisterNumber}}",
        subjectData?.doctorRegisterNumber ?? "",
      )
      .replace("{{diagnosis}}", subjectData?.diagnosis ?? "")

    newContent = newContent.replace("{{date}}", formatDate(new Date()))

    setContent(newContent)
  }, [meds, subjectData])
  return (
    <>
      <div className="flex flex-col">
        <SubjectData data={subjectData} onChange={setSubjectData} />
        <Medications setMeds={setMeds} meds={meds} />
        <button
          onClick={print}
          className="ml-1 h-max w-max self-center rounded-md bg-neutral-400 px-2 py-1 transition-all hover:bg-neutral-500"
        >
          Print
        </button>
        <div
          style={{ width: "1.00rem", height: "1.414213rem", padding: "4rem" }}
          ref={preview}
          dangerouslySetInnerHTML={{ __html: content }}
        ></div>
      </div>
    </>
  )
}

export default App
