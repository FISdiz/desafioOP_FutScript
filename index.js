const express = require('express')
const jwt = require('jsonwebtoken')
const app = express()

app.use(express.json())

const { secretKey } = require('./utils')
const { verificarToken } = require('./middlewares')
const { obtenerJugadores, registrarJugador } = require('./controllers/jugadores')
const { obtenerEquipos, agregarEquipo } = require('./controllers/equipos')

// POST /login
app.post('/login', (req, res) => {
    const { username, password } = req.body
    if (username === 'admin' && password === '1234') {
        const token = jwt.sign({ username }, secretKey, { expiresIn: '1h' })
        res.json({ token })
    } else {
        res.status(400).json({ message: 'Credenciales incorrectas' })
    }
})

app.get('/equipos', obtenerEquipos)
app.post('/equipos', verificarToken, agregarEquipo)

app.get('/equipos/:teamID/jugadores', obtenerJugadores)
app.post('/equipos/:teamID/jugadores', verificarToken, registrarJugador)

app.listen(3000, console.log('SERVER ON'))

module.exports = app