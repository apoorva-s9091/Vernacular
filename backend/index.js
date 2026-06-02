// 4
const express = require('express')
const cors = require('cors')
require('dotenv').config()
const { clerkMiddleware } = require('@clerk/express')

const confessionsRoute = require('./routes/confessions')

const app = express()
const PORT = process.env.PORT || 3000

app.use(cors())
app.use(express.json())
app.use(clerkMiddleware())

app.get('/', (req, res) => {
  res.send('Vernacular backend is running')
})

app.use('/confessions', confessionsRoute)

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`)
})

// 3
// const express = require('express')
// const cors = require('cors')
// require('dotenv').config()

// const confessionsRoute = require('./routes/confessions')

// const app = express()
// const PORT = process.env.PORT || 3000

// app.use(cors())
// app.use(express.json())

// app.get('/', (req, res) => {
//   res.send('Vernacular backend is running')
// })

// app.use('/confessions', confessionsRoute)

// app.listen(PORT, () => {
//   console.log(`Server running on port ${PORT}`)
// })


// 2
// const express = require('express')
// const cors = require('cors')
// require('dotenv').config()

// const app = express()
// const PORT = process.env.PORT || 3000

// app.use(cors())
// app.use(express.json())

// app.get('/', (req, res) => {
//   res.send('Vernacular backend is running')
// })

// app.listen(PORT, () => {
//   console.log(`Server running on port ${PORT}`)
// })



// 1
// const express = require('express')
// const cors = require('cors')

// const app = express()
// const PORT = 3000

// app.use(cors())
// app.use(express.json())

// app.get('/', (req, res) => {
//   res.send('Vernacular backend is running')
// })

// app.listen(PORT, () => {
//   console.log(`Server running on port ${PORT}`)
// })

