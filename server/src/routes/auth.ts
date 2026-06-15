import { Router, Request, Response } from 'express'
import bcrypt from 'bcryptjs'
import jwt from 'jsonwebtoken'
import { User } from '../models/User.js'

const router = Router()

router.post('/register', async (req: Request, res: Response) => {
  try {
    const { name, email, password } = req.body
    if (!name || !email || !password) {
      res.status(400).json({ message: 'Name, email, and password are required' })
      return
    }
    const existing = await User.findOne({ email: email.toLowerCase() })
    if (existing) {
      res.status(400).json({ message: 'Email already registered' })
      return
    }
    const hashedPassword = await bcrypt.hash(password, 10)
    const user = new User({ name, email: email.toLowerCase(), password: hashedPassword })
    await user.save()
    const secret = process.env.JWT_SECRET || 'nurtura_jwt_secret_change_in_production'
    const token = jwt.sign({ userId: user._id }, secret, { expiresIn: '7d' })
    res.status(201).json({
      token,
      user: { id: user._id, name: user.name, email: user.email },
    })
  } catch (error) {
    res.status(500).json({ message: 'Registration failed', error })
  }
})

router.post('/login', async (req: Request, res: Response) => {
  try {
    const { email, password } = req.body
    if (!email || !password) {
      res.status(400).json({ message: 'Email and password are required' })
      return
    }
    const user = await User.findOne({ email: email.toLowerCase() })
    if (!user) {
      res.status(401).json({ message: 'Invalid email or password' })
      return
    }
    const valid = await bcrypt.compare(password, user.password)
    if (!valid) {
      res.status(401).json({ message: 'Invalid email or password' })
      return
    }
    const secret = process.env.JWT_SECRET || 'nurtura_jwt_secret_change_in_production'
    const token = jwt.sign({ userId: user._id }, secret, { expiresIn: '7d' })
    res.json({
      token,
      user: { id: user._id, name: user.name, email: user.email },
    })
  } catch (error) {
    res.status(500).json({ message: 'Login failed', error })
  }
})

export default router
