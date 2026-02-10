// // // // // "use client"
// // // // // import { useState } from "react"
// // // // // import ProtectedRoute from "@/components/ProtectedRoute"
// // // // // import Sidebar from "@/components/Sidebar"

// // // // // export default function UploadPage(){
// // // // //   const [file,setFile]=useState(null)
// // // // //   const [summary,setSummary]=useState("")

// // // // //   const upload = async ()=>{
// // // // //     const form = new FormData()
// // // // //     form.append("file",file)

// // // // //     const res = await fetch("/api/summarize",{method:"POST",body:form})
// // // // //     const data = await res.json()

// // // // //     setSummary(data.summary)

// // // // //     await fetch("/api/documents",{
// // // // //       method:"POST",
// // // // //       headers:{'Content-Type':'application/json'},
// // // // //       body:JSON.stringify({summary:data.summary})
// // // // //     })
// // // // //   }

// // // // //   return(
// // // // //     <ProtectedRoute>
// // // // //       <div className="flex flex-row">
// // // // //         <Sidebar/>
// // // // //         <div className="p-6 flex flex-col gap-4">
// // // // //           <input type="file" onChange={(e)=>setFile(e.target.files[0])}/>
// // // // //           <div className="bg-teal-600 text-white p-2 cursor-pointer" onClick={upload}>
// // // // //             Upload PDF
// // // // //           </div>
// // // // //           <div className="bg-sky-200 p-4">{summary}</div>
// // // // //         </div>
// // // // //       </div>
// // // // //     </ProtectedRoute>
// // // // //   )
// // // // // }


// // // // "use client"
// // // // import { useState } from "react"
// // // // import ProtectedRoute from "@/components/ProtectedRoute"
// // // // import Sidebar from "@/components/Sidebar"

// // // // export default function UploadPage(){
// // // //   const [file,setFile] = useState(null)
// // // //   const [summary,setSummary] = useState("")
// // // //   const [loading,setLoading] = useState(false)

// // // //   const upload = async ()=>{
// // // //     if(!file){
// // // //       alert("Please choose a file first")
// // // //       return
// // // //     }

// // // //     setLoading(true)

// // // //     const form = new FormData()
// // // //     form.append("file",file)

// // // //     const res = await fetch("/api/summarize",{
// // // //       method:"POST",
// // // //       body:form
// // // //     })

// // // //     const data = await res.json()
// // // //     setSummary(data.summary)

// // // //     await fetch("/api/documents",{
// // // //       method:"POST",
// // // //       headers:{'Content-Type':'application/json'},
// // // //       body:JSON.stringify({summary:data.summary})
// // // //     })

// // // //     setLoading(false)
// // // //     alert("Upload successful")
// // // //   }

// // // //   return(
// // // //     <ProtectedRoute>
// // // //       <div className="flex flex-row min-h-screen bg-gray-100">
// // // //         <Sidebar/>

// // // //         <div className="p-6 flex flex-col gap-4 w-full">

// // // //           <div className="text-2xl text-teal-700">
// // // //             Upload PDF
// // // //           </div>

// // // //           <input
// // // //             type="file"
// // // //             className="border p-2 bg-white"
// // // //             onChange={(e)=>setFile(e.target.files[0])}
// // // //           />

// // // //           <div
// // // //             className="bg-teal-600 text-white p-3 w-[200px] text-center cursor-pointer"
// // // //             onClick={upload}
// // // //           >
// // // //             {loading ? "Uploading..." : "Upload PDF"}
// // // //           </div>

// // // //           <div className="bg-white p-4 min-h-[120px]">
// // // //             {summary}
// // // //           </div>

// // // //         </div>
// // // //       </div>
// // // //     </ProtectedRoute>
// // // //   )
// // // // }

// // // "use client"
// // // import { useState } from "react"
// // // import ProtectedRoute from "@/components/ProtectedRoute"
// // // import Sidebar from "@/components/Sidebar"

// // // export default function UploadPage(){
// // //   const [file,setFile] = useState(null)
// // //   const [summary,setSummary] = useState("")
// // //   const [loading,setLoading] = useState(false)

  

// // //   const summarize = async ()=>{
// // //     if(!file){
// // //       alert("Please choose a PDF first")
// // //       return
// // //     }

// // //     setLoading(true)

// // //     const form = new FormData()
// // //     form.append("file",file)

// // //     const res = await fetch("/api/summarize",{
// // //       method:"POST",
// // //       body:form
// // //     })

// // //     const data = await res.json()

// // //     setSummary(data.summary)

// // //     await fetch("/api/documents",{
// // //       method:"POST",
// // //       headers:{'Content-Type':'application/json'},
// // //       body:JSON.stringify({summary:data.summary})
// // //     })

// // //     setLoading(false)
// // //   }

// // //   return(
// // //     <ProtectedRoute>
// // //       <div className="flex flex-row min-h-screen bg-gray-100">
// // //         <Sidebar/>

// // //         <div className="p-6 flex flex-col gap-4 w-full">

// // //           <div className="text-2xl text-teal-700">
// // //             AI PDF Summarizer
// // //           </div>

// // //           <input
// // //             type="file"
// // //             className="border p-2 bg-white"
// // //             onChange={(e)=>setFile(e.target.files[0])}
// // //           />

// // //           <div
// // //             className="bg-teal-600 text-white p-3 w-[220px] text-center cursor-pointer"
// // //             onClick={summarize}
// // //           >
// // //             {loading ? "Generating Summary..." : "Summarize PDF"}
// // //           </div>

// // //           <div className="bg-white p-4 min-h-[150px]">
// // //             {summary ? summary : "Summary will appear here"}
// // //           </div>

// // //         </div>
// // //       </div>
// // //     </ProtectedRoute>
// // //   )
// // // }


// // "use client"
// // import { useState } from "react"
// // import ProtectedRoute from "@/components/ProtectedRoute"
// // import Sidebar from "@/components/Sidebar"

// // export default function UploadPage(){

// //   const [file,setFile] = useState(null)
// //   const [summary,setSummary] = useState("")
// //   const [loading,setLoading] = useState(false)

// //   const summarize = async ()=>{
// //     if(!file){
// //       alert("Please choose a PDF first")
// //       return
// //     }

// //     try{
// //       setLoading(true)

// //       const form = new FormData()
// //       form.append("file",file)

// //       const res = await fetch("/api/summarize",{
// //         method:"POST",
// //         body:form
// //       })

// //       const data = await res.json()

// //       if(data.error){
// //         alert(data.error)
// //         setLoading(false)
// //         return
// //       }

// //       setSummary(data.summary)

// //       await fetch("/api/documents",{
// //         method:"POST",
// //         headers:{ "Content-Type":"application/json" },
// //         body:JSON.stringify({
// //           summary:data.summary,
// //           createdAt:Date.now()
// //         })
// //       })

// //       setLoading(false)

// //     }catch(err){
// //       alert("Something went wrong")
// //       setLoading(false)
// //     }
// //   }

// //   return(
// //     <ProtectedRoute>
// //       <div className="flex flex-row min-h-screen bg-gray-100">

// //         <Sidebar/>

// //         <div className="p-6 flex flex-col gap-4 w-full">

// //           <div className="text-2xl text-teal-700">
// //             AI PDF Summarizer
// //           </div>

// //           <input
// //             type="file"
// //             className="border p-2 bg-white"
// //             onChange={(e)=>setFile(e.target.files[0])}
// //           />

// //           <div
// //             className="bg-teal-600 text-white p-3 w-[220px] text-center cursor-pointer"
// //             onClick={summarize}
// //           >
// //             {loading ? "Generating Summary..." : "Summarize PDF"}
// //           </div>

// //           <div className="bg-white p-4 min-h-[160px]">
// //             {summary ? summary : "Summary will appear here"}
// //           </div>

// //         </div>
// //       </div>
// //     </ProtectedRoute>
// //   )
// // }


// "use client"
// import { useState } from "react"
// import ProtectedRoute from "@/components/ProtectedRoute"
// import Sidebar from "@/components/Sidebar"
// import * as pdfjsLib from "pdfjs-dist/build/pdf"

// export default function UploadPage(){

//   const [file,setFile] = useState(null)
//   const [summary,setSummary] = useState("")
//   const [loading,setLoading] = useState(false)

//   const summarize = async ()=>{
//     if(!file){
//       alert("Choose a PDF first")
//       return
//     }

//     try{
//       setLoading(true)

//       const arrayBuffer = await file.arrayBuffer()
//       const pdf = await pdfjsLib.getDocument({data:arrayBuffer}).promise

//       let text = ""

//       for(let i=1;i<=pdf.numPages;i++){
//         const page = await pdf.getPage(i)
//         const content = await page.getTextContent()
//         text += content.items.map(i=>i.str).join(" ")
//       }

//       const res = await fetch("/api/summarize",{
//         method:"POST",
//         headers:{"Content-Type":"application/json"},
//         body:JSON.stringify({text})
//       })

//       const data = await res.json()

//       if(data.error){
//         alert(data.error)
//         setLoading(false)
//         return
//       }

//       setSummary(data.summary)
//       setLoading(false)

//     }catch(e){
//       alert("Something went wrong")
//       setLoading(false)
//     }
//   }

//   return(
//     <ProtectedRoute>
//       <div className="flex flex-row min-h-screen bg-gray-100">
//         <Sidebar/>

//         <div className="p-6 flex flex-col gap-4 w-full">

//           <div className="text-2xl text-teal-700">
//             AI PDF Summarizer
//           </div>

//           <input type="file" onChange={(e)=>setFile(e.target.files[0])}
//             className="border p-2 bg-white"/>

//           <div
//             className="bg-teal-600 text-white p-3 w-[220px] text-center cursor-pointer"
//             onClick={summarize}
//           >
//             {loading ? "Generating Summary..." : "Summarize PDF"}
//           </div>

//           <div className="bg-white p-4 min-h-[160px]">
//             {summary}
//           </div>

//         </div>
//       </div>
//     </ProtectedRoute>
//   )
// }

// "use client"
// import { useState } from "react"
// import ProtectedRoute from "@/components/ProtectedRoute"
// import Sidebar from "@/components/Sidebar"

// // import * as pdfjsLib from "pdfjs-dist/legacy/build/pdf"

// // // REQUIRED worker configuration
// // // import worker from "pdfjs-dist/build/pdf.worker.mjs"

// // pdfjsLib.GlobalWorkerOptions.workerSrc =
// //   "/pdf.worker.min.js"

// import * as pdfjsLib from "pdfjs-dist/build/pdf"

// pdfjsLib.GlobalWorkerOptions.workerSrc = "/pdf.worker.min.mjs?v=1"

// export default function UploadPage(){

//   const [file,setFile] = useState(null)
//   const [summary,setSummary] = useState("")
//   const [loading,setLoading] = useState(false)

//   const summarize = async ()=>{
//     if(!file){
//       alert("Choose a PDF first")
//       return
//     }

//     try{
//       setLoading(true)

//       // read PDF
//       const arrayBuffer = await file.arrayBuffer()
//       const loadingTask = pdfjsLib.getDocument({data:arrayBuffer})
//       const pdf = await loadingTask.promise

//       let text = ""

//       for(let i=1;i<=pdf.numPages;i++){
//         const page = await pdf.getPage(i)
//         const content = await page.getTextContent()
//         text += content.items.map(item=>item.str).join(" ")
//       }

//       // send extracted text to backend
//       const res = await fetch("/api/summarize",{
//         method:"POST",
//         headers:{ "Content-Type":"application/json" },
//         body: JSON.stringify({ text })
//       })

//       const data = await res.json()

//       if(data.error){
//         alert(data.error)
//         setLoading(false)
//         return
//       }

//       setSummary(data.summary)
//       setLoading(false)
//     }catch(err){
//   console.error(err)
//   alert(err.message)
// }

//   }

//   return(
//     <ProtectedRoute>
//       <div className="flex flex-row min-h-screen bg-gray-100">
//         <Sidebar/>

//         <div className="p-6 flex flex-col gap-4 w-full">

//           <div className="text-2xl text-teal-700">
//             AI PDF Summarizer
//           </div>

//           <input
//             type="file"
//             className="border p-2 bg-white"
//             onChange={(e)=>setFile(e.target.files[0])}
//           />

//           <div
//             className="bg-teal-600 text-white p-3 w-[220px] text-center cursor-pointer"
//             onClick={summarize}
//           >
//             {loading ? "Generating Summary..." : "Summarize PDF"}
//           </div>

//           <div className="bg-white p-4 min-h-[160px]">
//             {summary}
//           </div>

//         </div>
//       </div>
//     </ProtectedRoute>
//   )
// }

"use client";

import { useState } from "react";

export default function UploadPage() {
  const [file, setFile] = useState(null);
  const [summary, setSummary] = useState("");
  const [loading, setLoading] = useState(false);

  const handleUpload = async () => {
    if (!file) return alert("Select a PDF");

    setLoading(true);

    const formData = new FormData();
    formData.append("file", file);

    try {
      const res = await fetch("/api/summarize", {
        method: "POST",
        body: formData,
      });

      const data = await res.json();

      if (!res.ok) {
        alert(data.error || "Something went wrong");
        return;
      }

      setSummary(data.summary);
     }catch(err){
  console.error(err)
  alert(err.message)
}

    setLoading(false);
  };

  return (
    <div className="p-8">
      <h1 className="text-2xl mb-4">AI PDF Summarizer</h1>

      <input
        type="file"
        accept="application/pdf"
        onChange={(e) => setFile(e.target.files[0])}
      />

      <button
        onClick={handleUpload}
        className="bg-teal-600 text-white px-4 py-2 mt-4"
      >
        {loading ? "Generating..." : "Generate Summary"}
      </button>

      <div className="mt-6 p-4 border">
        {summary || "Summary will appear here"}
      </div>
    </div>
  );
}
