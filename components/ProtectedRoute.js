"use client"
import { useEffect } from "react"
import { useRouter } from "next/navigation"
import { auth } from "@/lib/firebase"
import { onAuthStateChanged } from "firebase/auth"

export default function ProtectedRoute({children}){
  const router = useRouter()

  useEffect(()=>{
    const unsub = onAuthStateChanged(auth,(user)=>{
      if(!user) router.push("/login")
    })
    return ()=>unsub()
  },[])

  return <div>{children}</div>
}
