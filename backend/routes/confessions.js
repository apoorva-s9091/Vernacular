// 3
const express = require('express')
const router = express.Router()
const { requireAuth } = require('@clerk/express')
const { getConfessions, createConfession } = require('../controllers/confessionsController')

router.get('/', getConfessions)
router.post('/', requireAuth(), createConfession)

module.exports = router



// 2
// const express = require('express')
// const router = express.Router()
// const { getConfessions, createConfession } = require('../controllers/confessionsController')

// router.get('/', getConfessions)
// router.post('/', createConfession)

// module.exports = router





// 1
// const express = require('express')
// const router = express.Router()

// router.get('/', (req, res) => {
//   res.json({ message: 'Confessions route is working' })
// })

// module.exports = router