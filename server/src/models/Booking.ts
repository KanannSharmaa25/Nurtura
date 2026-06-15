import mongoose, { Schema, Document } from 'mongoose'

export interface IBooking extends Document {
  userId: mongoose.Types.ObjectId
  hospitalId: string
  hospitalName: string
  roomType: 'private' | 'shared' | 'deluxe'
  doctorId?: string
  doctorName?: string
  patientName: string
  patientAge: number
  bloodGroup: string
  medications?: string
  medicalConditions?: string
  insuranceProvider?: string
  insuranceNumber?: string
  checkIn: string
  checkOut?: string
  status: 'pending' | 'confirmed' | 'cancelled' | 'completed'
  type: 'booking' | 'visit'
  visitDate?: string
  visitTime?: string
  notes?: string
  createdAt: Date
}

const BookingSchema = new Schema<IBooking>({
  userId: { type: Schema.Types.ObjectId, ref: 'User', required: true },
  hospitalId: { type: String, required: true },
  hospitalName: { type: String, required: true },
  roomType: { type: String, enum: ['private', 'shared', 'deluxe'], required: true },
  doctorId: String,
  doctorName: String,
  patientName: { type: String, default: '' },
  patientAge: { type: Number, default: 0 },
  bloodGroup: { type: String, default: '' },
  medications: String,
  medicalConditions: String,
  insuranceProvider: String,
  insuranceNumber: String,
  checkIn: { type: String, required: true },
  checkOut: String,
  status: {
    type: String,
    enum: ['pending', 'confirmed', 'cancelled', 'completed'],
    default: 'pending',
  },
  type: { type: String, enum: ['booking', 'visit'], default: 'booking' },
  visitDate: String,
  visitTime: String,
  notes: String,
  createdAt: { type: Date, default: Date.now },
})

export const Booking = mongoose.model<IBooking>('Booking', BookingSchema)
