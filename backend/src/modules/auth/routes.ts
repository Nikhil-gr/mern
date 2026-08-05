import { Router } from 'express'
import { login, signUp } from './controller.ts'
import { authenticate } from '../middleware/middleware.ts'

const authRoutes = Router()

authRoutes.post('/signUp', signUp)
authRoutes.post('/login', login)

export default authRoutes
