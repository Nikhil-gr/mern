import type { NextFunction, Request, Response } from 'express'
import jwt from 'jsonwebtoken'
import { JWT_KEY } from '../../environmentValidation.ts'

export const authenticate = (
    req: Request,
    res: Response,
    next: NextFunction
) => {
    try {
        const authHeader = req.headers.authorization

        if (!authHeader) {
            return res.status(401).json({
                message: 'Unauthorized',
            })
        }

        const token = authHeader.replace('Bearer ', '')

        const decoded = jwt.verify(token, JWT_KEY!) as {
            userId: string
        }
        console.log(decoded)
        // req.user = decoded

        next()
    } catch (error) {
        return res.status(401).json({
            message: 'Invalid token',
        })
    }
}
