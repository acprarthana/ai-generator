// "use client"
// import { useState } from "react"
// import { auth } from "@/lib/firebase"
// import { signInWithEmailAndPassword } from "firebase/auth"
// import { useRouter } from "next/navigation"

// export default function Login(){
//   const [email,setEmail]=useState("")
//   const [password,setPassword]=useState("")
//   const router = useRouter()

//   const handleLogin = async ()=>{
//     await signInWithEmailAndPassword(auth,email,password)
//     router.push("/dashboard")
//   }

//   return(
//     <div className="flex flex-col items-center justify-center min-h-screen gap-4 bg-gray-100">
//       <div className="text-2xl">Login</div>

//       <input className="border p-2"
//         placeholder="Email"
//         onChange={(e)=>setEmail(e.target.value)}
//       />

//       <input className="border p-2"
//         type="password"
//         placeholder="Password"
//         onChange={(e)=>setPassword(e.target.value)}
//       />

//       <div className="bg-teal-600 text-white p-2 cursor-pointer"
//         onClick={handleLogin}>
//         Login
//       </div>
//     </div>
//   )
// }

"use client"
import { useState } from "react"
import { auth } from "@/lib/firebase"
import { signInWithEmailAndPassword } from "firebase/auth"
import { useRouter } from "next/navigation"

export default function Login(){
  const [email,setEmail]=useState("")
  const [password,setPassword]=useState("")
  const router = useRouter()

  const handleLogin = async ()=>{
    try{
      await signInWithEmailAndPassword(auth,email,password)
      router.push("/dashboard")
    }catch(err){
      alert("Account does not exist. Please create an account.")
    }
  }

  return(
    <div className="bg-gray-100 min-h-screen flex flex-col items-center justify-center">

      <div className="bg-white p-8 shadow-md flex flex-col gap-4 w-[320px]">

        <div className="text-2xl text-teal-700 text-center">
          Login
        </div>

        <input
          className="border p-2"
          placeholder="Email"
          onChange={(e)=>setEmail(e.target.value)}
        />

        <input
          className="border p-2"
          type="password"
          placeholder="Password"
          onChange={(e)=>setPassword(e.target.value)}
        />

        <div
          className="bg-teal-600 text-white p-2 text-center cursor-pointer"
          onClick={handleLogin}
        >
          Login
        </div>

        <div
          className="text-blue-600 text-center cursor-pointer"
          onClick={()=>router.push("/signup")}
        >
          Create new account
        </div>

      </div>
    </div>
  )
}
