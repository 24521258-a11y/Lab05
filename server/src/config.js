export const mongoUri = process.env.MONGODB_URI ?? 'mongodb://127.0.0.1:27017/lab05_demo'
export const clientOrigin = process.env.CLIENT_ORIGIN ?? 'http://localhost:5173'
export const port = Number(process.env.PORT ?? 4000)
