import { GoogleGenerativeAI } from "@google/generative-ai"

const genAI = new GoogleGenerativeAI(process.env.GEMINI_API_KEY)

export async function generateSummary(text) {
  const model = genAI.getGenerativeModel({ model: "gemini-pro" })

  const result = await model.generateContent(
    `Summarize this academic text clearly:\n${text}`
  )

  return result.response.text()
}
