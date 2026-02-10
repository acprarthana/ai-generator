"use client"
import { useRouter } from "next/navigation"

export default function Home() {
  const router = useRouter()

  return (
    <div className="bg-gray-100 min-h-screen flex flex-col items-center justify-center gap-6">

      <div className="text-4xl text-teal-700">
        AI Study Summarizer
      </div>

      <div className="text-lg text-gray-600">
        Upload PDFs and get instant AI summaries
      </div>

      <div className="flex flex-row gap-4">
        <div
          className="bg-teal-600 text-white p-3 cursor-pointer"
          onClick={()=>router.push("/login")}
        >
          Login
        </div>

        <div
          className="bg-green-500 text-white p-3 cursor-pointer"
          onClick={()=>router.push("/signup")}
        >
          Signup
        </div>
      </div>

    </div>
  )
}
