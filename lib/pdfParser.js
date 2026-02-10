import pdf from "pdf-parse"

export async function parsePdf(buffer){
  const data = await pdf(buffer)
  return data.text
}
