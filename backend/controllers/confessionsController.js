// 3
const pool = require('../db')

const getConfessions = async (req, res) => {
  try {
    const result = await pool.query('SELECT * FROM confessions ORDER BY created_at DESC')
    res.json(result.rows)
  } catch (error) {
    res.status(500).json({ error: error.message })
  }
}

const createConfession = async (req, res) => {
  try {
    const { text } = req.body
    const userId = req.auth.userId
    const result = await pool.query(
      'INSERT INTO confessions (text, user_id) VALUES ($1, $2) RETURNING *',
      [text, userId]
    )
    res.json(result.rows[0])
  } catch (error) {
    res.status(500).json({ error: error.message })
  }
}

module.exports = { getConfessions, createConfession }





// 2
// const pool = require('../db')

// const getConfessions = async (req, res) => {
//   try {
//     const result = await pool.query('SELECT * FROM confessions ORDER BY created_at DESC')
//     res.json(result.rows)
//   } catch (error) {
//     res.status(500).json({ error: error.message })
//   }
// }

// const createConfession = async (req, res) => {
//   try {
//     const { text } = req.body
//     const result = await pool.query(
//       'INSERT INTO confessions (text) VALUES ($1) RETURNING *',
//       [text]
//     )
//     res.json(result.rows[0])
//   } catch (error) {
//     res.status(500).json({ error: error.message })
//   }
// }

// module.exports = { getConfessions, createConfession }


// 1
// const getConfessions = (req, res) => {
//   res.json({ message: 'Confessions route is working' })
// }

// const createConfession = (req, res) => {
//   const { text } = req.body
//   res.json({ message: 'Confession received', confession: text })
// }

// module.exports = { getConfessions, createConfession }