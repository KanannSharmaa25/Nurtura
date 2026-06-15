import { Router, Response } from 'express'
import { Booking } from '../models/Booking.js'
import { Hospital } from '../models/Hospital.js'
import { authenticate, AuthRequest } from '../middleware/auth.js'

const router = Router()

router.get('/', authenticate, async (req: AuthRequest, res: Response) => {
  try {
    const bookings = await Booking.find({ userId: req.userId })
      .sort({ createdAt: -1 })
      .lean()
    res.json({ bookings })
  } catch (error) {
    res.status(500).json({ message: 'Error fetching bookings', error })
  }
})

router.post('/', authenticate, async (req: AuthRequest, res: Response) => {
  try {
    const {
      hospitalId, roomType, patientName, patientAge, bloodGroup,
      medications, medicalConditions, insuranceProvider, insuranceNumber,
      checkIn, doctorId, doctorName,
    } = req.body

    if (!hospitalId || !roomType || !patientName || !patientAge || !bloodGroup || !checkIn) {
      res.status(400).json({ message: 'Missing required fields' })
      return
    }

    const hospital = await Hospital.findOne({ id: hospitalId }).lean()
    if (!hospital) {
      res.status(404).json({ message: 'Hospital not found' })
      return
    }

    const roomKey = roomType as 'private' | 'shared' | 'deluxe'
    const roomInfo = hospital.roomsAvailable[roomKey]
    if (!roomInfo) {
      res.status(400).json({ message: 'Invalid room type' })
      return
    }

    const available = roomInfo.total - roomInfo.booked
    if (available <= 0) {
      res.status(400).json({ message: 'No rooms available for selected type' })
      return
    }

    const booking = new Booking({
      userId: req.userId,
      hospitalId,
      hospitalName: hospital.name,
      roomType: roomKey,
      patientName,
      patientAge,
      bloodGroup,
      medications,
      medicalConditions,
      insuranceProvider,
      insuranceNumber,
      checkIn,
      doctorId,
      doctorName,
    })
    await booking.save()

    await Hospital.updateOne(
      { id: hospitalId },
      { $inc: { [`roomsAvailable.${roomKey}.booked`]: 1 } },
    )

    res.status(201).json({ booking })
  } catch (error) {
    res.status(500).json({ message: 'Error creating booking', error })
  }
})

router.post('/visit', authenticate, async (req: AuthRequest, res: Response) => {
  try {
    const { hospitalId, doctorId, doctorName, visitDate, visitTime, notes } = req.body
    if (!hospitalId || !visitDate || !visitTime) {
      res.status(400).json({ message: 'Missing required fields' })
      return
    }
    const hospital = await Hospital.findOne({ id: hospitalId }).lean()
    if (!hospital) {
      res.status(404).json({ message: 'Hospital not found' })
      return
    }
    const booking = new Booking({
      userId: req.userId,
      hospitalId,
      hospitalName: hospital.name,
      roomType: 'private',
      type: 'visit',
      checkIn: visitDate,
      doctorId,
      doctorName,
      visitDate,
      visitTime,
      notes,
    })
    await booking.save()
    res.status(201).json({ booking })
  } catch (error) {
    res.status(500).json({ message: 'Error booking visit', error })
  }
})

router.put('/:id/cancel', authenticate, async (req: AuthRequest, res: Response) => {
  try {
    const booking = await Booking.findOne({ _id: req.params.id, userId: req.userId })
    if (!booking) {
      res.status(404).json({ message: 'Booking not found' })
      return
    }
    if (booking.status !== 'pending' && booking.status !== 'confirmed') {
      res.status(400).json({ message: 'Booking cannot be cancelled' })
      return
    }
    booking.status = 'cancelled'
    await booking.save()

    if (booking.type === 'booking') {
      await Hospital.updateOne(
        { id: booking.hospitalId },
        { $inc: { [`roomsAvailable.${booking.roomType}.booked`]: -1 } },
      )
    }
    res.json({ booking })
  } catch (error) {
    res.status(500).json({ message: 'Error cancelling booking', error })
  }
})

export default router
