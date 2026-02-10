"use client"
import { useEffect,useState } from "react"
import Sidebar from "@/components/Sidebar"
import ProtectedRoute from "@/components/ProtectedRoute"

export default function History(){
  const [data,setData]=useState([])

  useEffect(()=>{
    fetch("/api/history").then(r=>r.json()).then(setData)
  },[])

  return(
    <ProtectedRoute>
      <div className="flex flex-row">
        <Sidebar/>
        <div className="p-6 flex flex-col gap-4">
          {data.map(d=>(
            <div key={d.id} className="bg-green-200 p-4">
              {d.summary}
            </div>
          ))}
        </div>
      </div>
    </ProtectedRoute>
  )
}
