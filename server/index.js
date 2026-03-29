import 'dotenv/config'
import express from 'express'
import cors from 'cors'
import { MongoClient } from 'mongodb'
import authRouter from './auth.js'

const app = express()
const PORT = process.env.PORT || 5000
const MONGODB_URI = process.env.MONGODB_URI || 'mongodb+srv://kitfluencer-admin:<db_password>@kitfluencer.obeoxrh.mongodb.net/?appName=Kitfluencer'

app.use(cors())
app.use(express.json())

// ── MongoDB connection ───────────────────────────────────────────────────────
async function connectDB() {
  const client = new MongoClient(MONGODB_URI)
  await client.connect()
  const db = client.db()
  app.locals.db = db
  console.log(`Connected to MongoDB: ${db.databaseName}`)
}

// ── Routes ───────────────────────────────────────────────────────────────────
app.use('/api/auth', authRouter)

app.get('/api/health', (_req, res) => {
  res.json({ status: 'ok', db: app.locals.db ? 'connected' : 'disconnected' })
})

app.get('/api/creators', async (_req, res) => {
  try {
    const creators = await app.locals.db.collection('creators').find().toArray()
    res.json(creators)
  } catch (err) {
    res.status(500).json({ error: err.message })
  }
})

app.post('/api/creators', async (req, res) => {
  try {
    const result = await app.locals.db.collection('creators').insertOne(req.body)
    res.status(201).json(result)
  } catch (err) {
    res.status(500).json({ error: err.message })
  }
})

// ── Start server ─────────────────────────────────────────────────────────────
connectDB()
  .then(() => {
    app.listen(PORT, () => console.log(`API server running on http://localhost:${PORT}`))
  })
  .catch((err) => {
    console.error('Failed to connect to MongoDB:', err.message)
    process.exit(1)
  })
