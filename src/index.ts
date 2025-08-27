import express, { json } from 'express'
import cors from 'cors'
import dotenv from 'dotenv'

dotenv.config()

const app = express()
app.use(cors())
app.use(json())

const PORT = Number(process.env.PORT ?? 3000)

app.get('/ping', (_, res) => {
  res.send('pong')
})

app.listen(PORT, () => {
  console.log(`Servidor escuchando en http://localhost:${PORT}`)
})
