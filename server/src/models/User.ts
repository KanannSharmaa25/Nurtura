import mongoose, { Schema, Document } from 'mongoose'

export interface IUser extends Document {
  name: string
  email: string
  password: string
  phone?: string
  age?: number
  bloodGroup?: string
  medicalConditions?: string
  medications?: string
  allergies?: string
  address?: string
  lat?: number
  lng?: number
  insuranceProvider?: string
  insuranceNumber?: string
  insuranceExpiry?: string
  emergencyContact?: string
  emergencyPhone?: string
  bookingFor?: string
  createdAt: Date
}

const UserSchema = new Schema<IUser>({
  name: { type: String, required: true },
  email: { type: String, required: true, unique: true, lowercase: true },
  password: { type: String, required: true },
  phone: String,
  age: Number,
  bloodGroup: String,
  medicalConditions: String,
  medications: String,
  allergies: String,
  address: String,
  lat: Number,
  lng: Number,
  insuranceProvider: String,
  insuranceNumber: String,
  insuranceExpiry: String,
  emergencyContact: String,
  emergencyPhone: String,
  bookingFor: String,
  createdAt: { type: Date, default: Date.now },
})

export const User = mongoose.model<IUser>('User', UserSchema)
