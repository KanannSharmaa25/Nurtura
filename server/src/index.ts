import 'dotenv/config'
import express from 'express'
import cors from 'cors'
import { connectDB } from './config/db.js'
import hospitalRoutes from './routes/hospitals.js'
import authRoutes from './routes/auth.js'
import userRoutes from './routes/users.js'
import bookingRoutes from './routes/bookings.js'
import chatbotRoutes from './routes/chatbot.js'

const app = express()
const PORT = process.env.PORT || 5000

app.use(cors())
app.use(express.json())

app.use('/api/hospitals', hospitalRoutes)
app.use('/api/auth', authRoutes)
app.use('/api/users', userRoutes)
app.use('/api/bookings', bookingRoutes)
app.use('/api/chatbot', chatbotRoutes)

app.get('/api/health', (_req, res) => {
  res.json({ status: 'ok', timestamp: new Date().toISOString() })
})

async function start() {
  await connectDB()
  app.listen(PORT, () => {
    console.log(`Nurtura server running on port ${PORT}`)
  })
}

start()
