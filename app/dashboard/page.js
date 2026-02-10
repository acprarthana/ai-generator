"use client"
import { useRouter } from "next/navigation"
import ProtectedRoute from "@/components/ProtectedRoute"
import Sidebar from "@/components/Sidebar"

export default function Dashboard(){
  const router = useRouter()

  return(
    <ProtectedRoute>
      <div className="flex flex-row">
        <Sidebar/>

        <div className="p-6 flex flex-col gap-4">

          <div className="text-2xl text-teal-700">
            Dashboard
          </div>

          <div
            className="bg-teal-600 text-white p-3 w-[200px] text-center cursor-pointer"
            onClick={()=>router.push("/upload")}
          >
            Upload PDF
          </div>

          <div
            className="bg-green-600 text-white p-3 w-[200px] text-center cursor-pointer"
            onClick={()=>router.push("/history")}
          >
            View History
          </div>

        </div>
      </div>
    </ProtectedRoute>
  )
}
