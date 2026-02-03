import express from 'express'

const app = express()

app.get('/', (req, res) => {
  res.send("hello, world")
})

app.get("/oi", (req, res) => {
  res.send ("ola mundo!")
})

app.listen(3000, () => {
  console.log('Server is running on http://localhost:3000')
})
