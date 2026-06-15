import mongoose, { Schema, Document } from 'mongoose'

interface IDoctor {
  id: string; name: string; specialization: string; experience: string
  education: string; fee: number; available: string[]
}

interface IReview {
  id: string; user: string; rating: number; text: string; date: string
}

export interface IHospital extends Document {
  id: string; name: string; address: string; city: string; state: string
  lat: number; lng: number
  rating: number; reviewCount: number; distance: string; budget: string
  facilities: string[]; image: string; phone: string; email: string
  about: string; established: string; beds: number; doctorCount: number
  ambulance: { available: boolean; responseTime: string; phone: string }
  bloodBank: { available: boolean; name: string; units: number }
  emergencyProtocol: string; technology: string; medicines: string; staffInfo: string
  rooms: string; deliveryRooms: string
  roomPrices: {
    private: { perDay: number; amenities: string }
    shared: { perDay: number; amenities: string }
    deluxe: { perDay: number; amenities: string }
  }
  cSectionDetails: { cost: string; stayRequired: string; description: string }
  operationCost: string
  doctors: IDoctor[]
  roomsAvailable: {
    private: { total: number; booked: number }
    shared: { total: number; booked: number }
    deluxe: { total: number; booked: number }
  }
  emergencyScenarios: Record<string, string>
  reviews: IReview[]
}

const DoctorSchema = new Schema<IDoctor>({
  id: { type: String, required: true },
  name: { type: String, required: true },
  specialization: { type: String, required: true },
  experience: { type: String, required: true },
  education: { type: String, required: true },
  fee: { type: Number, required: true },
  available: { type: [String], required: true },
}, { _id: false })

const ReviewSchema = new Schema<IReview>({
  id: { type: String, required: true },
  user: { type: String, required: true },
  rating: { type: Number, required: true },
  text: { type: String, required: true },
  date: { type: String, required: true },
}, { _id: false })

const HospitalSchema = new Schema<IHospital>({
  id: { type: String, required: true, unique: true },
  name: { type: String, required: true },
  address: { type: String, required: true },
  city: { type: String, required: true },
  state: { type: String, required: true },
  lat: { type: Number, required: true },
  lng: { type: Number, required: true },
  rating: { type: Number, required: true },
  reviewCount: { type: Number, required: true },
  distance: { type: String, required: true },
  budget: { type: String, required: true },
  facilities: { type: [String], required: true },
  image: { type: String, required: true },
  phone: { type: String, required: true },
  email: { type: String, required: true },
  about: { type: String, required: true },
  established: { type: String, required: true },
  beds: { type: Number, required: true },
  doctorCount: { type: Number, required: true },
  ambulance: {
    available: Boolean, responseTime: String, phone: String,
  },
  bloodBank: {
    available: Boolean, name: String, units: Number,
  },
  emergencyProtocol: { type: String, required: true },
  technology: { type: String, required: true },
  medicines: { type: String, required: true },
  staffInfo: { type: String, required: true },
  rooms: { type: String, required: true },
  deliveryRooms: { type: String, required: true },
  roomPrices: {
    private: { perDay: Number, amenities: String },
    shared: { perDay: Number, amenities: String },
    deluxe: { perDay: Number, amenities: String },
  },
  cSectionDetails: {
    cost: String, stayRequired: String, description: String,
  },
  operationCost: { type: String, required: true },
  doctors: { type: [DoctorSchema], required: true },
  roomsAvailable: {
    private: { total: Number, booked: Number },
    shared: { total: Number, booked: Number },
    deluxe: { total: Number, booked: Number },
  },
  emergencyScenarios: { type: Schema.Types.Mixed, required: true },
  reviews: { type: [ReviewSchema], required: true },
})

export const Hospital = mongoose.model<IHospital>('Hospital', HospitalSchema)
