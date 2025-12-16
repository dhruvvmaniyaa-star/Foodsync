import { NextResponse } from "next/server"
import { GoogleGenerativeAI } from "@google/generative-ai"

export const runtime = "nodejs"

const isModelNotFoundError = (msg: string) => {
  // Different environments / SDK versions format this differently.
  return (
    /\b404\b/.test(msg) ||
    /not\s*found/i.test(msg) ||
    /model.*not\s*found/i.test(msg) ||
    /models\/.+?:generateContent/i.test(msg)
  )
}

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

    // Model selection:
    // - You can override via GEMINI_MODEL in .env.local.
    // - If the requested model isn't available, we retry once with a fallback model.
    // IMPORTANT: There is no "free API key" vs "paid model" at request-time.
    // Cost is determined by your account tier/quotas. These defaults are models that have a Free Tier listed.
    const requestedModel = (process.env.GEMINI_MODEL || "gemini-2.0-flash-lite").trim()
    const fallbackModel = (process.env.GEMINI_FALLBACK_MODEL || "gemini-2.5-flash-lite").trim()

    const history = messages.slice(0, -1).map((m) => ({
      role: m.role,
      parts: [{ text: m.content }],
    }))

    const sendWithModel = async (modelName: string) => {
      const model = genAI.getGenerativeModel({
        model: modelName,
        systemInstruction: SYSTEM_INSTRUCTION,
      })

      const chat = model.startChat({ history })
      const result = await chat.sendMessage(last.content)
      return result.response.text()
    }

    let reply: string
    try {
      reply = await sendWithModel(requestedModel)
    } catch (e) {
      const msg = e instanceof Error ? e.message : String(e)
      if (fallbackModel && fallbackModel !== requestedModel && isModelNotFoundError(msg)) {
        reply = await sendWithModel(fallbackModel)
      } else {
        throw e
      }
    }

    return NextResponse.json({ reply })
  } catch (err) {
    const raw = err instanceof Error ? err.message : "Unknown error"

    // If Google flags a key as leaked, it will return 403 for *all* models.
    // Provide a clearer action item.
    const message = /reported as leaked/i.test(raw)
      ? "Your Gemini API key has been blocked (reported as leaked). Create a new key in Google AI Studio, update .env.local, then restart `npm run dev`."
      : raw

    const status = /\[403 Forbidden\]/i.test(raw) ? 401 : 500
    return NextResponse.json({ error: message }, { status })
  }
}
