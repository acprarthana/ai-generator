"use client"
import { useState } from "react"

export default function UploadBox() {
  const [file, setFile] = useState(null)
  const [summary, setSummary] = useState("")

  const handleUpload = async () => {
    const form = new FormData()
    form.append("file", file)

    const res = await fetch("/api/summarize", {
      method: "POST",
      body: form
    })

    const data = await res.json()
    setSummary(data.summary)

    await fetch("/api/documents", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ summary: data.summary })
    })
  }

  return (
    <div className="flex flex-col gap-4">
      <div>
        <input type="file" onChange={(e)=>setFile(e.target.files[0])}/>
      </div>
      <div className="bg-teal-500 text-white p-2 cursor-pointer" onClick={handleUpload}>
        Upload
      </div>
      <div className="bg-sky-200 p-4">
        {summary}
      </div>
    </div>
  )
}
