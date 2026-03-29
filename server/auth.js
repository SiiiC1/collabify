import { Router } from 'express'
import bcrypt from 'bcryptjs'
import jwt from 'jsonwebtoken'

const router = Router()
const JWT_SECRET = process.env.JWT_SECRET || 'mongodb+srv://kitfluencer-admin:<db_password>@kitfluencer.obeoxrh.mongodb.net/?appName=Kitfluencer'

function signToken(user) {
  return jwt.sign(
    { id: user._id, username: user.username, role: user.role },
    JWT_SECRET,
    { expiresIn: '7d' }
  )
}

// ── Creator Signup ───────────────────────────────────────────────────────────
router.post('/signup/creator', async (req, res) => {
  try {
    const { fullName, username, password } = req.body
    if (!fullName || !username || !password) {
      return res.status(400).json({ error: 'All fields are required' })
    }

    const db = req.app.locals.db
    const existing = await db.collection('users').findOne({ username })
    if (existing) {
      return res.status(409).json({ error: 'Username already taken' })
    }

    const hash = await bcrypt.hash(password, 10)
    const user = {
      fullName,
      username,
      password: hash,
      role: 'creator',
      createdAt: new Date(),
    }

    const result = await db.collection('users').insertOne(user)
    user._id = result.insertedId

    const token = signToken(user)
    res.status(201).json({
      token,
      user: { id: user._id, fullName, username, role: 'creator' },
    })
  } catch (err) {
    res.status(500).json({ error: err.message })
  }
})

// ── Brand Signup ─────────────────────────────────────────────────────────────
router.post('/signup/brand', async (req, res) => {
  try {
    const { brandName, username, password } = req.body
    if (!brandName || !username || !password) {
      return res.status(400).json({ error: 'All fields are required' })
    }

    const db = req.app.locals.db
    const existing = await db.collection('users').findOne({ username })
    if (existing) {
      return res.status(409).json({ error: 'Username already taken' })
    }

    const hash = await bcrypt.hash(password, 10)
    const user = {
      brandName,
      username,
      password: hash,
      role: 'brand',
      createdAt: new Date(),
    }

    const result = await db.collection('users').insertOne(user)
    user._id = result.insertedId

    const token = signToken(user)
    res.status(201).json({
      token,
      user: { id: user._id, brandName, username, role: 'brand' },
    })
  } catch (err) {
    res.status(500).json({ error: err.message })
  }
})

// ── Login (both roles) ──────────────────────────────────────────────────────
router.post('/login', async (req, res) => {
  try {
    const { username, password } = req.body
    if (!username || !password) {
      return res.status(400).json({ error: 'Username and password are required' })
    }

    const db = req.app.locals.db
    const user = await db.collection('users').findOne({ username })
    if (!user) {
      return res.status(401).json({ error: 'Invalid username or password' })
    }

    const valid = await bcrypt.compare(password, user.password)
    if (!valid) {
      return res.status(401).json({ error: 'Invalid username or password' })
    }

    const token = signToken(user)
    const { password: _, ...safeUser } = user
    res.json({ token, user: safeUser })
  } catch (err) {
    res.status(500).json({ error: err.message })
  }
})

// ── Get current user (verify token) ─────────────────────────────────────────
router.get('/me', async (req, res) => {
  try {
    const header = req.headers.authorization
    if (!header?.startsWith('Bearer ')) {
      return res.status(401).json({ error: 'No token provided' })
    }

    const decoded = jwt.verify(header.split(' ')[1], JWT_SECRET)
    const db = req.app.locals.db
    const user = await db.collection('users').findOne(
      { _id: decoded.id },
      { projection: { password: 0 } }
    )

    if (!user) return res.status(404).json({ error: 'User not found' })
    res.json({ user })
  } catch (err) {
    res.status(401).json({ error: 'Invalid token' })
  }
})

export default router
