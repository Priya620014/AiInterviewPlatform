/* global process */
import dotenv from 'dotenv'
import cors from 'cors'
import express from 'express'
import { PrismaClient } from '@prisma/client'
import { createClerkClient, verifyToken } from '@clerk/backend'

dotenv.config({ override: true })

const app = express()
const prisma = new PrismaClient()
const PORT = process.env.PORT || 8080
const clerkClient = createClerkClient({ secretKey: process.env.CLERK_SECRET_KEY })

app.use(
  cors({
    origin: (origin, callback) => {
      // Allow local development from any localhost port (5173, 5174, 5175, etc.)
      if (!origin || /^http:\/\/(localhost|127\.0\.0\.1):\d+$/.test(origin)) {
        return callback(null, true)
      }
      return callback(new Error('Not allowed by CORS'))
    },
  }),
)
app.use(express.json())

const requireClerkAuth = async (req, res, next) => {
  try {
    const authHeader = req.headers.authorization || ''
    const token = authHeader.startsWith('Bearer ') ? authHeader.slice(7) : null

    if (!token) {
      return res.status(401).json({ error: 'Missing auth token' })
    }

    const payload = await verifyToken(token, {
      secretKey: process.env.CLERK_SECRET_KEY,
    })

    req.auth = { userId: payload.sub }
    return next()
  } catch {
    return res.status(401).json({ error: 'Invalid or expired auth token' })
  }
}

app.get('/api/health', (_req, res) => {
  res.json({ ok: true })
})

app.post('/api/admin/login', (req, res) => {
  const { email, password } = req.body || {}
  const adminEmail = (process.env.ADMIN_EMAIL || 'admin@example.com').trim().toLowerCase()
  const adminPassword = String(process.env.ADMIN_PASSWORD || 'admin@123').trim()
  const inputEmail = String(email || '').trim().toLowerCase()
  const inputPassword = String(password || '').trim()

  if (inputEmail === adminEmail && inputPassword === adminPassword) {
    return res.json({ ok: true, role: 'admin' })
  }

  return res.status(401).json({ error: 'Invalid admin credentials' })
})

app.post('/api/users/profile', requireClerkAuth, async (req, res) => {
  try {
    const { clerkId, name, email, phone, age, studyLevel, nativeLanguage, targetLanguage, accessibilityNeeds } = req.body

    if (!clerkId || !name) {
      return res.status(400).json({ error: 'clerkId and name are required' })
    }

    if (req.auth.userId !== clerkId) {
      return res.status(403).json({ error: 'User mismatch for profile update' })
    }

    const clerkUser = await clerkClient.users.getUser(clerkId)
    const hasVerifiedEmail = clerkUser.emailAddresses.some(
      (entry) => entry.verification?.status === 'verified',
    )
    const hasVerifiedPhone = clerkUser.phoneNumbers.some(
      (entry) => entry.verification?.status === 'verified',
    )

    if (!hasVerifiedEmail && !hasVerifiedPhone) {
      return res.status(403).json({
        error: 'Complete OTP/email verification in Clerk before continuing',
      })
    }

    const user = await prisma.userProfile.upsert({
      where: { clerkId },
      update: {
        name,
        email: email || null,
        phone: phone || null,
        age: age ? Number(age) : null,
        studyLevel: studyLevel || null,
        nativeLanguage: nativeLanguage || null,
        targetLanguage: targetLanguage || null,
        accessibilityNeeds: accessibilityNeeds || null,
      },
      create: {
        clerkId,
        name,
        email: email || null,
        phone: phone || null,
        age: age ? Number(age) : null,
        studyLevel: studyLevel || null,
        nativeLanguage: nativeLanguage || null,
        targetLanguage: targetLanguage || null,
        accessibilityNeeds: accessibilityNeeds || null,
      },
    })

    return res.json(user)
  } catch (error) {
    return res.status(500).json({ error: 'Failed to save profile', details: error.message })
  }
})

app.listen(PORT, () => {
  console.log(`LinguaLearn backend running on http://localhost:${PORT}`)
})
