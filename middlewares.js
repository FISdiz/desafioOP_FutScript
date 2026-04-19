const jwt = require('jsonwebtoken')
const { secretKey } = require('./utils')

const verificarToken = (req, res, next) => {
    const authHeader = req.headers.authorization
    if (!authHeader) {
        return res.status(401).json({ message: 'Token no proporcionado' })
    }
    const token = authHeader.split(' ')[1]
    try {
        jwt.verify(token, secretKey)
        next()
    } catch (error) {
        res.status(401).json({ message: 'Token inválido' })
    }
}

module.exports = { verificarToken }