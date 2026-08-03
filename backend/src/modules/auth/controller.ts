import type { Request, Response } from 'express'
import { signUpService } from './service.ts'

export const signUp = async (req: Request, res: Response) => {
    const a = req.body
    const { email, password, name } = a

    const userResponse = await signUpService(name, email, password)
    res.status(userResponse.statusCode).json(userResponse)
}
