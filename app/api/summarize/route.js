// // // // // // // // // import { NextResponse } from "next/server"
// // // // // // // // // import pdf from "pdf-parse"
// // // // // // // // // import { GoogleGenerativeAI } from "@google/generative-ai"

// // // // // // // // // export async function POST(req) {
// // // // // // // // //   try {
// // // // // // // // //     const formData = await req.formData()
// // // // // // // // //     const file = formData.get("file")

// // // // // // // // //     const bytes = await file.arrayBuffer()
// // // // // // // // //     const buffer = Buffer.from(bytes)

// // // // // // // // //     const parsed = await pdf(buffer)

// // // // // // // // //     const genAI = new GoogleGenerativeAI(process.env.GEMINI_API_KEY)
// // // // // // // // //     const model = genAI.getGenerativeModel({ model: "gemini-pro" })

// // // // // // // // //     const result = await model.generateContent(
// // // // // // // // //       `Summarize this academic text clearly:\n${parsed.text}`
// // // // // // // // //     )

// // // // // // // // //     const summary = result.response.text()

// // // // // // // // //     return NextResponse.json({ summary })

// // // // // // // // //   } catch (err) {
// // // // // // // // //     return NextResponse.json({ error: err.message }, { status: 500 })
// // // // // // // // //   }
// // // // // // // // // }

// // // // // // // // import { NextResponse } from "next/server"
// // // // // // // // import { GoogleGenerativeAI } from "@google/generative-ai"

// // // // // // // // export async function POST(req) {
// // // // // // // //   try {
// // // // // // // //     const pdf = (await import("pdf-parse")).default

// // // // // // // //     const formData = await req.formData()
// // // // // // // //     const file = formData.get("file")

// // // // // // // //     const bytes = await file.arrayBuffer()
// // // // // // // //     const buffer = Buffer.from(bytes)

// // // // // // // //     const parsed = await pdf(buffer)

// // // // // // // //     const genAI = new GoogleGenerativeAI(process.env.GEMINI_API_KEY)
// // // // // // // //     const model = genAI.getGenerativeModel({ model: "gemini-pro" })

// // // // // // // //     const result = await model.generateContent(
// // // // // // // //       `Summarize this academic text clearly:\n${parsed.text}`
// // // // // // // //     )

// // // // // // // //     const summary = result.response.text()

// // // // // // // //     return NextResponse.json({ summary })

// // // // // // // //   } catch (err) {
// // // // // // // //     return NextResponse.json({ error: err.message }, { status: 500 })
// // // // // // // //   }
// // // // // // // // }


// // // // // // // import { NextResponse } from "next/server"
// // // // // // // import { GoogleGenerativeAI } from "@google/generative-ai"

// // // // // // // export async function POST(req) {
// // // // // // //   try {
// // // // // // //     const pdf = (await import("pdf-parse")).default

// // // // // // //     const formData = await req.formData()
// // // // // // //     const file = formData.get("file")

// // // // // // //     const bytes = await file.arrayBuffer()
// // // // // // //     const buffer = Buffer.from(bytes)

// // // // // // //     const parsed = await pdf(buffer)

// // // // // // //     const genAI = new GoogleGenerativeAI(process.env.GEMINI_API_KEY)

// // // // // // //     const model = genAI.getGenerativeModel({
// // // // // // //       model: "gemini-1.5-flash"
// // // // // // //     })

// // // // // // //     const result = await model.generateContent(
// // // // // // //       `Summarize this academic text clearly:\n${parsed.text}`
// // // // // // //     )

// // // // // // //     const summary = result.response.text()

// // // // // // //     return NextResponse.json({ summary })

// // // // // // //   } catch (err) {
// // // // // // //     console.log(err)
// // // // // // //     return NextResponse.json({ error: err.message }, { status: 500 })
// // // // // // //   }
// // // // // // // }
// // // // // // export const runtime = "nodejs";

// // // // // // import { NextResponse } from "next/server"
// // // // // // import { GoogleGenerativeAI } from "@google/generative-ai"

// // // // // // export async function POST(req) {
// // // // // //   try {

// // // // // //     const pdfParse = await import("pdf-parse")
// // // // // //     const pdf = pdfParse.default || pdfParse

// // // // // //     const formData = await req.formData()
// // // // // //     const file = formData.get("file")

// // // // // //     const bytes = await file.arrayBuffer()
// // // // // //     const buffer = Buffer.from(bytes)

// // // // // //     const parsed = await pdf(buffer)

// // // // // //     const genAI = new GoogleGenerativeAI(process.env.GEMINI_API_KEY)

// // // // // //     const model = genAI.getGenerativeModel({
// // // // // //       model: "gemini-1.5-flash"
// // // // // //     })

// // // // // //     const result = await model.generateContent(
// // // // // //       `Summarize this academic text clearly:\n${parsed.text}`
// // // // // //     )

// // // // // //     const summary = result.response.text()

// // // // // //     return NextResponse.json({ summary })

// // // // // //   } catch (err) {
// // // // // //     console.log(err)
// // // // // //     return NextResponse.json({ error: err.message }, { status: 500 })
// // // // // //   }
// // // // // // }


// // // // // export const runtime = "nodejs";

// // // // // import { NextResponse } from "next/server"
// // // // // import pdf from "pdf-parse"
// // // // // import { GoogleGenerativeAI } from "@google/generative-ai"

// // // // // export async function POST(req) {
// // // // //   try {

// // // // //     const formData = await req.formData()
// // // // //     const file = formData.get("file")

// // // // //     const bytes = await file.arrayBuffer()
// // // // //     const buffer = Buffer.from(bytes)

// // // // //     const data = await pdf(buffer)

// // // // //     const genAI = new GoogleGenerativeAI(process.env.GEMINI_API_KEY)

// // // // //     const model = genAI.getGenerativeModel({
// // // // //       model: "gemini-1.5-flash"
// // // // //     })

// // // // //     const result = await model.generateContent(
// // // // //       `Summarize this academic text clearly:\n${data.text}`
// // // // //     )

// // // // //     return NextResponse.json({ summary: result.response.text() })

// // // // //   } catch (err) {
// // // // //     console.log(err)
// // // // //     return NextResponse.json({ error: err.message }, { status: 500 })
// // // // //   }
// // // // // }

// // // // export const runtime = "nodejs";

// // // // import { NextResponse } from "next/server"
// // // // import { GoogleGenerativeAI } from "@google/generative-ai"

// // // // export async function POST(req) {
// // // //   try {

// // // //     const pdf = require("pdf-parse")   // IMPORTANT FIX

// // // //     const formData = await req.formData()
// // // //     const file = formData.get("file")

// // // //     const bytes = await file.arrayBuffer()
// // // //     const buffer = Buffer.from(bytes)

// // // //     const data = await pdf(buffer)

// // // //     const genAI = new GoogleGenerativeAI(process.env.GEMINI_API_KEY)

// // // //     const model = genAI.getGenerativeModel({
// // // //       model: "gemini-1.5-flash"
// // // //     })

// // // //     const result = await model.generateContent(
// // // //       `Summarize this academic text clearly:\n${data.text}`
// // // //     )

// // // //     return NextResponse.json({ summary: result.response.text() })

// // // //   } catch (err) {
// // // //     console.log(err)
// // // //     return NextResponse.json({ error: err.message }, { status: 500 })
// // // //   }
// // // // }
// // // // export const runtime = "nodejs";

// // // // import { NextResponse } from "next/server"
// // // // import { GoogleGenerativeAI } from "@google/generative-ai"
// // // // import * as pdfjsLib from "pdfjs-dist/build/pdf.mjs"

// // // // export async function POST(req) {
// // // //   try {

// // // //     const formData = await req.formData()
// // // //     const file = formData.get("file")

// // // //     const bytes = await file.arrayBuffer()

// // // //     const loadingTask = pdfjsLib.getDocument({ data: bytes })
// // // //     const pdf = await loadingTask.promise

// // // //     let text = ""

// // // //     for (let i = 1; i <= pdf.numPages; i++) {
// // // //       const page = await pdf.getPage(i)
// // // //       const content = await page.getTextContent()
// // // //       text += content.items.map(item => item.str).join(" ")
// // // //     }

// // // //     const genAI = new GoogleGenerativeAI(process.env.GEMINI_API_KEY)

// // // //     const model = genAI.getGenerativeModel({
// // // //       model: "gemini-1.5-flash"
// // // //     })

// // // //     const result = await model.generateContent(
// // // //       `Summarize this academic text clearly:\n${text}`
// // // //     )

// // // //     return NextResponse.json({ summary: result.response.text() })

// // // //   } catch (err) {
// // // //     console.log(err)
// // // //     return NextResponse.json({ error: err.message }, { status: 500 })
// // // //   }
// // // // }


// // // // import { NextResponse } from "next/server"
// // // // import { GoogleGenerativeAI } from "@google/generative-ai"

// // // // export async function POST(req){
// // // //   try{

// // // //     const { text } = await req.json()

// // // //     const genAI = new GoogleGenerativeAI(process.env.GEMINI_API_KEY)

// // // //     const model = genAI.getGenerativeModel({ model:"gemini-1.5-flash" })

// // // //     const result = await model.generateContent(
// // // //       `Summarize this academic text clearly:\n${text}`
// // // //     )

// // // //     return NextResponse.json({ summary: result.response.text() })

// // // //   }catch(err){
// // // //     return NextResponse.json({ error: err.message },{status:500})
// // // //   }
// // // // }

// // // import { NextResponse } from "next/server"
// // // import { GoogleGenerativeAI } from "@google/generative-ai"

// // // export async function POST(req){
// // //   try{

// // //     const { text } = await req.json()

// // //     const genAI = new GoogleGenerativeAI(process.env.GEMINI_API_KEY)
// // //     const model = genAI.getGenerativeModel({ model:"gemini-1.5-flash" })

// // //     const result = await model.generateContent(
// // //       `Summarize this academic text clearly:\n${text}`
// // //     )

// // //     return NextResponse.json({ summary: result.response.text() })

// // //   }catch(err){
// // //     return NextResponse.json({ error: err.message },{status:500})
// // //   }
// // // }
// // import { NextResponse } from "next/server"
// // import { GoogleGenerativeAI } from "@google/generative-ai"

// // export async function POST(req) {
// //   try {

// //     // receive extracted PDF text from frontend
// //     const { text } = await req.json()

// //     if (!text || text.length === 0) {
// //       return NextResponse.json(
// //         { error: "No text provided for summarization" },
// //         { status: 400 }
// //       )
// //     }

// //     // initialize Gemini
// //     const genAI = new GoogleGenerativeAI(process.env.GEMINI_API_KEY)

// //     const model = genAI.getGenerativeModel({
// //       model: "gemini-1.5-flash"
// //     })

// //     // generate summary
// //     const result = await model.generateContent(
// //       `Summarize the following academic content clearly and concisely:\n\n${text}`
// //     )

// //     const summary = result.response.text()

// //     return NextResponse.json({ summary })

// //   } catch (err) {
// //     console.error("Summarize API error:", err)
// //     return NextResponse.json(
// //       { error: "Summarization failed" },
// //       { status: 500 }
// //     )
// //   }
// // }

// import { NextResponse } from "next/server";
// import pdfParse from "pdf-parse";
// import { GoogleGenerativeAI } from "@google/generative-ai";

// export const runtime = "nodejs"; // VERY IMPORTANT

// export async function POST(req) {
//   try {
//     const formData = await req.formData();
//     const file = formData.get("file");

//     if (!file) {
//       return NextResponse.json({ error: "No file uploaded" }, { status: 400 });
//     }

//     const buffer = Buffer.from(await file.arrayBuffer());

//     // extract text from PDF
//     const pdfData = await pdfParse(buffer);
//     const text = pdfData.text;

//     // Gemini setup
//     const genAI = new GoogleGenerativeAI(process.env.GEMINI_API_KEY);
//     const model = genAI.getGenerativeModel({ model: "gemini-1.5-flash" });

//     const result = await model.generateContent(
//       `Summarize the following document:\n\n${text.substring(0, 12000)}`
//     );

//     const response = await result.response;
//     const summary = response.text();

//     return NextResponse.json({ summary });
//   } catch (err) {
//   console.error("API ERROR:", err);
//   return NextResponse.json(
//     { error: err.message },
//     { status: 500 }
//   );
// }

// }
import { NextResponse } from "next/server";
import pdfParse from "pdf-parse/lib/pdf-parse.js";

import { GoogleGenerativeAI } from "@google/generative-ai";

export const runtime = "nodejs";

export async function POST(req) {
  try {
    const formData = await req.formData();
    const file = formData.get("file");

    if (!file) {
      return NextResponse.json({ error: "No file uploaded" }, { status: 400 });
    }

    const bytes = await file.arrayBuffer();
    const buffer = Buffer.from(bytes);

    const pdfData = await pdfParse(buffer);
    const text = pdfData.text;

    if (!text || text.length === 0) {
      return NextResponse.json({ error: "PDF text extraction failed" }, { status: 500 });
    }

    const genAI = new GoogleGenerativeAI(process.env.GEMINI_API_KEY);
    const model = genAI.getGenerativeModel({ model: "gemini-2.0-flash" });


    const result = await model.generateContent(
      `Summarize this study material:\n\n${text.substring(0, 12000)}`
    );

    const response = await result.response;
    const summary = response.text();

    return NextResponse.json({ summary });

  } catch (err) {
    console.error("SUMMARIZE ERROR:", err);
    return NextResponse.json({ error: err.message }, { status: 500 });
  }
}
