// "use client"
// import { useState } from "react"
// import { auth } from "@/lib/firebase"
// import { createUserWithEmailAndPassword } from "firebase/auth"
// import { useRouter } from "next/navigation"

// export default function Signup(){
//   const [email,setEmail]=useState("")
//   const [password,setPassword]=useState("")
//   const router = useRouter()

//   const handleSignup = async ()=>{
//     await createUserWithEmailAndPassword(auth,email,password)
//     router.push("/dashboard")
//   }

//   return(
//     <div className="flex flex-col items-center justify-center min-h-screen gap-4 bg-gray-100">
//       <div className="text-2xl">Signup</div>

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
//         onClick={handleSignup}>
//         Create Account
//       </div>
//     </div>
//   )
// }

"use client"
import { useState } from "react"
import { auth } from "@/lib/firebase"
import { createUserWithEmailAndPassword } from "firebase/auth"
import { useRouter } from "next/navigation"

export default function Signup(){
  const [email,setEmail]=useState("")
  const [password,setPassword]=useState("")
  const router = useRouter()

  const handleSignup = async ()=>{
    try{
      await createUserWithEmailAndPassword(auth,email,password)
      router.push("/dashboard")
    }catch(err){
      alert("Account already exists. Please login.")
    }
  }

  return(
    <div className="bg-gray-100 min-h-screen flex flex-col items-center justify-center">

      <div className="bg-white p-8 shadow-md flex flex-col gap-4 w-[320px]">

        <div className="text-2xl text-teal-700 text-center">
          Create Account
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
          className="bg-green-600 text-white p-2 text-center cursor-pointer"
          onClick={handleSignup}
        >
          Signup
        </div>

        <div
          className="text-blue-600 text-center cursor-pointer"
          onClick={()=>router.push("/login")}
        >
          Already have an account? Login
        </div>

      </div>
    </div>
  )
}
