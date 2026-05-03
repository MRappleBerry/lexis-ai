require('dotenv').config()
const express = require('express')
const cors = require('cors')
const OpenAI = require('openai')

const app = express()
const PORT = process.env.PORT || 5000

// ── Middleware ────────────────────────────────────────────────────────────────
app.use(express.json())

// Allow the deployed Vercel frontend + localhost dev
const allowedOrigins = [
  'http://localhost:5173',
  'http://localhost:3000',
  process.env.CLIENT_URL, // e.g. https://your-app.vercel.app
].filter(Boolean)

app.use(cors({
  origin: (origin, cb) => {
    // Allow requests with no origin (Postman, curl, same-origin)
    if (!origin || allowedOrigins.includes(origin)) return cb(null, true)
    cb(new Error(`CORS: origin ${origin} not allowed`))
  },
  methods: ['GET', 'POST'],
}))

// ── OpenAI client (initialised lazily so server starts without a key) ─────────
let openai = null
function getOpenAI() {
  if (!openai) {
    if (!process.env.OPENAI_API_KEY) return null
    openai = new OpenAI({ apiKey: process.env.OPENAI_API_KEY })
  }
  return openai
}

// ── System prompt ─────────────────────────────────────────────────────────────
const SYSTEM_PROMPT = `You are LexisAI, an expert legal education assistant for law students.
Your role is to:
- Explain complex legal concepts clearly and accurately
- Summarise landmark cases and their significance
- Help students understand legal doctrines and principles
- Provide exam tips and study guidance
- Answer questions about constitutional law, criminal law, torts, contracts, and civil rights

Always:
- Be clear, concise, and educational
- Use proper legal terminology with plain-language explanations
- Reference relevant cases and statutes where appropriate
- Remind students that your answers are for educational purposes only, not legal advice
- Format responses with bullet points or numbered lists where helpful`

// ── Fallback mock responses when no API key is set ───────────────────────────
const MOCK_RESPONSES = [
  "**Judicial Review** is the power of courts to examine legislation and executive actions to determine whether they are constitutional. It was firmly established by Chief Justice John Marshall in *Marbury v. Madison* (1803).",
  "The **Miranda Warning** requires law enforcement to inform suspects of: (1) the right to remain silent, (2) that anything said can be used against them, (3) the right to an attorney, and (4) that an attorney will be appointed if they cannot afford one.",
  "**Stare decisis** means 'to stand by things decided.' It is the doctrine requiring courts to follow legal precedents established by prior decisions. This promotes consistency and predictability in the law.",
  "**Negligence** requires proving four elements: (1) Duty of care owed to the plaintiff, (2) Breach of that duty, (3) Causation (both actual and proximate), and (4) Damages suffered as a result.",
  "A valid **contract** requires: Offer, Acceptance, Consideration (something of value exchanged), Mutual intent to be bound, Capacity of the parties, and Legality of the subject matter.",
]
let mockIdx = 0

// ── Routes ─────────────────────────────────────────────────────────────────────
app.get('/health', (_req, res) => {
  res.json({
    status: 'ok',
    timestamp: new Date().toISOString(),
    aiMode: process.env.OPENAI_API_KEY ? 'openai' : 'mock',
  })
})

app.post('/api/chat', async (req, res) => {
  const { message } = req.body

  if (!message || typeof message !== 'string' || message.trim().length === 0) {
    return res.status(400).json({ error: 'Message is required.' })
  }

  if (message.length > 2000) {
    return res.status(400).json({ error: 'Message too long (max 2000 characters).' })
  }

  const client = getOpenAI()

  // ── Mock mode ──────────────────────────────────────────────────────────────
  if (!client) {
    const reply = MOCK_RESPONSES[mockIdx % MOCK_RESPONSES.length]
    mockIdx++
    return res.json({
      reply: `${reply}\n\n*[Mock response — add your OPENAI_API_KEY to enable real AI responses]*`,
      mode: 'mock',
    })
  }

  // ── OpenAI mode ───────────────────────────────────────────────────────────
  try {
    const completion = await client.chat.completions.create({
      model: 'gpt-3.5-turbo',
      messages: [
        { role: 'system', content: SYSTEM_PROMPT },
        { role: 'user', content: message.trim() },
      ],
      max_tokens: 800,
      temperature: 0.7,
    })

    const reply = completion.choices[0]?.message?.content ?? 'No response generated.'
    res.json({ reply, mode: 'openai' })
  } catch (err) {
    console.error('OpenAI error:', err.message)

    // Surface a useful but safe error message
    const status = err.status ?? 500
    const message =
      status === 401 ? 'Invalid OpenAI API key.' :
      status === 429 ? 'Rate limit reached. Please try again in a moment.' :
      status === 503 ? 'OpenAI service is temporarily unavailable.' :
      'Failed to get AI response. Please try again.'

    res.status(status < 500 ? status : 500).json({ error: message })
  }
})

// ── 404 handler ───────────────────────────────────────────────────────────────
app.use((_req, res) => {
  res.status(404).json({ error: 'Route not found.' })
})

// ── Start ─────────────────────────────────────────────────────────────────────
app.listen(PORT, () => {
  console.log(`LexisAI server running on port ${PORT}`)
  console.log(`AI mode: ${process.env.OPENAI_API_KEY ? '✓ OpenAI' : '⚠ Mock (set OPENAI_API_KEY to enable real AI)'}`)
})
