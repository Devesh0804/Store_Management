import express from 'express'
import helmet from 'helmet'
import cors from 'cors'
import cookieParser from 'cookie-parser'
import healthRoutes from './modules/health/health.routes'
import errMiddleware from './middleware/error.middleware'
import loggerMiddleware from './middleware/logger.middleware'


const app = express()

app.use(loggerMiddleware)


// Security middleware
app.use(helmet());


// CORS configuration
app.use(
    cors({
        origin:"http://localhost:5173",
        credentials:true
    })
    
)

// Middlewares
app.use(express.json())
app.use(express.urlencoded({extended:true}))



// Cookie Parser
app.use(cookieParser())


// API routes
app.use('/api/v1/health',healthRoutes)

app.use(errMiddleware)

export default app


