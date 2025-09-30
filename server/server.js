import express from 'express'
import cors from 'cors'
import 'dotenv/config'
import { clerkMiddleware } from '@clerk/express'
import aiRouter from './routes/aiRoutes.js'
import userRouter from './routes/userRoutes.js'
import connectCloudinary from './configs/cloudinary.js'

const app = express()

// Connect Cloudinary
await connectCloudinary()

// Middlewares
app.use(cors())
app.use(express.json())
app.use(clerkMiddleware())

// Test route
app.get('/', (req, res) => res.send('Server is Live!'))

// Routes
app.use('/api/ai', aiRouter)         // AI routes
app.use('/api/user', userRouter)     // User routes

const PORT = process.env.PORT || 3000
app.listen(PORT, () => {
  console.log('Server running on Port', PORT)
})
