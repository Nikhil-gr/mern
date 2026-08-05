import { createUserService } from '../user/service.ts'
import jwt from 'jsonwebtoken'
import { formatUserResponse } from '../user/utils.ts'
import * as userRepository from '../user/repository.ts'
import { JWT_KEY } from '../../environmentValidation.ts'
export const signUpService = async (
    name: string,
    email: string,
    password: string
) => {
    const result = await createUserService(name, email, password)

    if (!result.success) {
        return result
    }

    const jwtToken = jwt.sign({ userId: result.data.user._id }, JWT_KEY!)
    return { ...result, jwtToken }
}

export const login = async (email: string, password: string) => {
    const user = await userRepository.findUserByEmail(email)

    console.log('user', user)
    if (!user) {
        return {
            statusCode: 401,
            success: false,
            error: 'user not found',
        }
    }

    if (user.password !== password) {
        return {
            statusCode: 401,
            success: false,
            error: 'Invalid password',
        }
    }

    const jwtToken = jwt.sign({ userId: user._id.toString() }, JWT_KEY!)

    return {
        statusCode: 200,
        success: true,
        jwtToken,
        data: {
            user: formatUserResponse(user),
        },
    }
}
