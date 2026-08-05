///routes handlers
import { Router } from 'express'
import { createUser, getUser } from './controller.ts'
import { authenticate } from '../middleware/middleware.ts'

const userRoutes = Router()

userRoutes.post('/createUser', authenticate, createUser)
userRoutes.get('/getUser/:id', getUser)

export default userRoutes
