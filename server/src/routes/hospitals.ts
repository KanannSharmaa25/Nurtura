import { Router, Request, Response } from 'express'
import { Hospital } from '../models/Hospital.js'

const router = Router()

const CITIES = [
  'All Cities', 'Mumbai', 'Delhi', 'Bengaluru', 'Chennai', 'Hyderabad',
  'Kolkata', 'Pune', 'Ahmedabad', 'Jaipur', 'Lucknow',
]

const BUDGET_RANGES = [
  'Any Budget', 'Under ₹25,000', '₹25,000 - ₹50,000',
  '₹50,000 - ₹80,000', '₹80,000 - ₹1,20,000', 'Above ₹1,20,000',
]

function parseBudgetRange(range: string): { min?: number; max?: number } | null {
  switch (range) {
    case 'Any Budget': return null
    case 'Under ₹25,000': return { max: 25000 }
    case '₹25,000 - ₹50,000': return { min: 25000, max: 50000 }
    case '₹50,000 - ₹80,000': return { min: 50000, max: 80000 }
    case '₹80,000 - ₹1,20,000': return { min: 80000, max: 120000 }
    case 'Above ₹1,20,000': return { min: 120000 }
    default: return null
  }
}

router.get('/', async (req: Request, res: Response) => {
  try {
    const { city, budget, search } = req.query
    const filter: Record<string, unknown> = {}

    if (city && city !== 'All Cities') {
      filter.city = city as string
    }

    if (search) {
      const s = search as string
      filter.$or = [
        { name: { $regex: s, $options: 'i' } },
        { address: { $regex: s, $options: 'i' } },
        { city: { $regex: s, $options: 'i' } },
      ]
    }

    let hospitals = await Hospital.find(filter).lean()

    if (budget && budget !== 'Any Budget') {
      const range = parseBudgetRange(budget as string)
      if (range) {
        hospitals = hospitals.filter(h => {
          const hBudget = parseInt((h.budget as string).replace(/[₹,]/g, ''))
          if (range.min !== undefined && hBudget < range.min) return false
          if (range.max !== undefined && hBudget > range.max) return false
          return true
        })
      }
    }

    res.json({ hospitals, cities: CITIES, budgetRanges: BUDGET_RANGES })
  } catch (error) {
    res.status(500).json({ message: 'Error fetching hospitals', error })
  }
})

router.get('/cities', (_req: Request, res: Response) => {
  res.json({ cities: CITIES })
})

router.get('/budget-ranges', (_req: Request, res: Response) => {
  res.json({ budgetRanges: BUDGET_RANGES })
})

router.get('/:id', async (req: Request, res: Response) => {
  try {
    const hospital = await Hospital.findOne({ id: req.params.id }).lean()
    if (!hospital) {
      res.status(404).json({ message: 'Hospital not found' })
      return
    }
    res.json({ hospital })
  } catch (error) {
    res.status(500).json({ message: 'Error fetching hospital', error })
  }
})

export default router
