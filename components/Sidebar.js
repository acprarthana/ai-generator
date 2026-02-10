"use client"
import { useRouter } from "next/navigation"

export default function Sidebar(){
  const router = useRouter()

  return(
    <div className="bg-teal-500 text-white p-4 flex flex-col gap-4 min-h-screen">
      <div className="cursor-pointer" onClick={()=>router.push("/dashboard")}>
        Dashboard
      </div>

      <div className="cursor-pointer" onClick={()=>router.push("/upload")}>
        Upload
      </div>

      <div className="cursor-pointer" onClick={()=>router.push("/history")}>
        History
      </div>
    </div>
  )
}
