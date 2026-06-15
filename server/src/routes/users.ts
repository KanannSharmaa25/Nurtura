import { Router, Response } from 'express'
import { User } from '../models/User.js'
import { authenticate, AuthRequest } from '../middleware/auth.js'

const router = Router()

router.get('/profile', authenticate, async (req: AuthRequest, res: Response) => {
  try {
    const user = await User.findById(req.userId).select('-password').lean()
    if (!user) {
      res.status(404).json({ message: 'User not found' })
      return
    }
    res.json({ user })
  } catch (error) {
    res.status(500).json({ message: 'Error fetching profile', error })
  }
})

router.put('/profile', authenticate, async (req: AuthRequest, res: Response) => {
  try {
    const allowedFields = [
      'name', 'phone', 'age', 'bloodGroup', 'medicalConditions',
      'medications', 'allergies', 'address', 'lat', 'lng',
      'insuranceProvider', 'insuranceNumber', 'insuranceExpiry',
      'emergencyContact', 'emergencyPhone', 'bookingFor',
    ]
    const updates: Record<string, unknown> = {}
    for (const field of allowedFields) {
      if (req.body[field] !== undefined) {
        updates[field] = req.body[field]
      }
    }
    const user = await User.findByIdAndUpdate(
      req.userId,
      { $set: updates },
      { new: true, runValidators: true },
    ).select('-password')
    if (!user) {
      res.status(404).json({ message: 'User not found' })
      return
    }
    res.json({ user })
  } catch (error) {
    res.status(500).json({ message: 'Error updating profile', error })
  }
})

export default router
