import express from 'express'
import cors from 'cors'
import dotenv from 'dotenv'
dotenv.config()
const app = express()
const PORT = process.env.PORT || 3000

app.use(cors())
app.use(express.json())
console.log(process.env.GROQ_API_KEY)

app.get('/', (req, res) => {
    res.send('PRism backend running')
})
app.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`)
}) 