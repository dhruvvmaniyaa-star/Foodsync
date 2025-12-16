import { NextResponse } from "next/server"
import { GoogleGenerativeAI } from "@google/generative-ai"

export const runtime = "nodejs"

type ApiMessage = {
  role: "user" | "model"
  content: string
}

const SYSTEM_INSTRUCTION =
  "You are Smart Food Assistant for the Smart Food Finder app. Help users discover restaurants and food. Ask brief clarifying questions when needed (city, cuisine, budget, dietary restrictions). Keep answers concise and actionable."

export async function POST(req: Request) {
  try {
    const apiKey = (process.env.GEMINI_API_KEY || process.env.GOOGLE_API_KEY || "").trim()
    if (!apiKey) {
      return NextResponse.json(
        {
          error:
            "Missing API key. Set GEMINI_API_KEY (or GOOGLE_API_KEY) in .env.local, then restart `npm run dev`.",
        },
        { status: 500 },
      )
    }

    const body = (await req.json().catch(() => null)) as { messages?: ApiMessage[] } | null
    if (!body || !Array.isArray(body.messages)) {
      return NextResponse.json(
        { error: "Invalid request body. Expected: { messages: { role: 'user'|'model', content: string }[] }" },
        { status: 400 },
      )
    }

    const messages: ApiMessage[] = body.messages
      .map((m) => ({ role: m?.role, content: typeof m?.content === "string" ? m.content : "" }))
      .filter((m): m is ApiMessage => (m.role === "user" || m.role === "model") && m.content.trim().length > 0)

    if (messages.length === 0) {
      return NextResponse.json({ error: "No messages provided" }, { status: 400 })
    }

    const last = messages[messages.length - 1]
    if (last.role !== "user") {
      return NextResponse.json({ error: "Last message must have role 'user'" }, { status: 400 })
    }

    const genAI = new GoogleGenerativeAI(apiKey)

    // NOTE: Some older models (e.g. gemini-1.5-flash) may return 404 for new projects.
    // gemini-2.0-flash is a commonly available default.
    const modelName = (process.env.GEMINI_MODEL || "gemini-2.0-flash").trim()

    const model = genAI.getGenerativeModel({
      model: modelName,
      systemInstruction: SYSTEM_INSTRUCTION,
    })

    const history = messages.slice(0, -1).map((m) => ({
      role: m.role,
      parts: [{ text: m.content }],
    }))

    const chat = model.startChat({ history })
    const result = await chat.sendMessage(last.content)
    const reply = result.response.text()

    return NextResponse.json({ reply })
  } catch (err) {
    const message = err instanceof Error ? err.message : "Unknown error"
    return NextResponse.json({ error: message }, { status: 500 })
  }
}
