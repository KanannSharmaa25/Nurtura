import mongoose from 'mongoose'
import { Hospital } from '../models/Hospital.js'
import allHospitalData from './data.js'

async function seed() {
  const uri = process.env.MONGODB_URI || 'mongodb://localhost:27017/nurtura'
  await mongoose.connect(uri)
  console.log('Connected to MongoDB')

  await Hospital.deleteMany({})
  console.log('Cleared existing hospitals')

  const result = await Hospital.insertMany(allHospitalData)
  console.log(`Seeded ${result.length} hospitals`)

  await mongoose.disconnect()
  console.log('Done')
}

seed().catch(err => {
  console.error('Seed failed:', err)
  process.exit(1)
})
