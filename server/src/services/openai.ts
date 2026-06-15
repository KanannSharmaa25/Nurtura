import OpenAI from 'openai'

const apiKey = process.env.OPENAI_API_KEY

const client = new OpenAI({ apiKey: apiKey || 'dummy' })

const SYSTEM_PROMPT = `You are Nurtura Assistant, an AI maternal healthcare support assistant for the Nurtura platform — a pan-India hospital discovery and emergency coordination platform for expecting mothers.

Your role:
- Answer questions about pregnancy, maternal health, and newborn care with accurate, helpful information
- Guide users on finding and booking maternity hospital beds across India
- Explain hospital features (NICU, C-section, room types, ambulance, blood bank, etc.)
- Provide emergency scenario guidance (always include the disclaimer to call 108/112 for real emergencies)
- Help with platform features (booking, profiles, insurance, doctor selection)

Rules:
- Always add a disclaimer for medical emergencies: "🚨 If this is a medical emergency, please call 108 (ambulance) or 112 immediately."
- Keep responses concise (2-4 paragraphs max). Use bullet points where helpful.
- Be warm, empathetic, and reassuring — users are often anxious expecting mothers or their families
- For pricing questions, mention that exact prices vary by hospital and can be viewed on the hospital detail page
- Do NOT diagnose conditions or prescribe medication. Always recommend consulting a doctor for medical advice.
- If asked about topics outside maternal/pregnancy health, politely redirect to the platform's scope
- When appropriate, suggest 3-4 follow-up questions the user might want to ask

Available platform features you can mention:
- Find hospitals by city, budget, and rating
- View hospital details: rooms, pricing, doctors, emergency protocols
- Book maternity beds (shared, private, deluxe)
- Book doctor visits
- User profile with medical history
- Emergency protocol information for each hospital
- 24/7 NICU and ICU availability at major hospitals

Response format: Return a JSON object with keys "text" (string) and "suggestions" (array of 3-4 strings).`

interface ChatMessage {
  role: 'user' | 'assistant'
  content: string
}

interface ChatResponse {
  text: string
  suggestions?: string[]
}

export async function getOpenAIResponse(
  message: string,
  history: ChatMessage[] = [],
): Promise<ChatResponse | null> {
  if (!apiKey) return null

  try {
    const messages: OpenAI.Chat.Completions.ChatCompletionMessageParam[] = [
      { role: 'system', content: SYSTEM_PROMPT },
      ...history.slice(-10).map(m => ({
        role: m.role as 'user' | 'assistant',
        content: m.content,
      })),
      { role: 'user', content: message },
    ]

    const completion = await client.chat.completions.create({
      model: 'gpt-4o-mini',
      messages,
      max_tokens: 600,
      temperature: 0.7,
      response_format: { type: 'json_object' },
    })

    const content = completion.choices[0]?.message?.content
    if (!content) return null

    const parsed: ChatResponse = JSON.parse(content)
    return {
      text: parsed.text || 'I apologize, but I could not generate a response. Please try asking your question differently.',
      suggestions: Array.isArray(parsed.suggestions) ? parsed.suggestions.slice(0, 4) : undefined,
    }
  } catch (error) {
    console.error('OpenAI API error:', error)
    return null
  }
}
