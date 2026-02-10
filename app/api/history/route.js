import { NextResponse } from "next/server"
import { db } from "@/lib/firebase"
import { collection, getDocs } from "firebase/firestore"

export async function GET() {
  const snapshot = await getDocs(collection(db, "documents"))
  const data = snapshot.docs.map(d => ({ id: d.id, ...d.data() }))
  return NextResponse.json(data)
}
