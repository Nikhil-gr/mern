import type { Request, Response } from 'express'
import * as authController from './service.ts'

export const signUp = async (req: Request, res: Response) => {
    const a = req.body
    const { email, password, name } = a

    const userResponse = await authController.signUpService(name, email, password)
    return res.status(userResponse.statusCode).json(userResponse)
}

export const login = async (req: Request, res: Response) => {
    const a = req.body
    const { email, password } = a

    const userResponse = await authController.login(email, password)
    return res.status(userResponse.statusCode).json(userResponse)
}
