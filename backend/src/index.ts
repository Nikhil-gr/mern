import 'dotenv/config'
import express from 'express'
import type { Express, Request, Response } from 'express'
import connectDB from './modules/config/db.ts'
import userRoutes from './modules/user/routes.ts'
import dns from 'dns'
import cors from 'cors'
import authRoutes from './modules/auth/routes.ts'

dns.setServers(['8.8.8.8'])
const app: Express = express()
app.use((req, res, next) => {
    console.log(req.method, req.url)
    next()
})

app.use(
    cors({
        origin: 'http://localhost:3000',
        credentials: true,
    })
)
app.use(express.json())
const port = 4000
// app.use('/', (req: Request, res: Response) => {
//     res.send('Hello World!')
// })
app.use(
    '/user',

    userRoutes
)

app.use('/auth', authRoutes)

app.use('/', (req: Request, res: Response) => {
    res.send('Hello World!')
})

const server = async () => {
    await connectDB()
    app.listen(port, () => {
        console.log(`example app is lisgtening on port ${port}`)
    })
}

void server()
