const request = require('supertest')
const server = require('../index')
const jwt = require('jsonwebtoken')
const { secretKey } = require('../utils')

describe('FutScript API', () => {

    // Test 1: GET /equipos devuelve array y status 200
    it('GET /equipos devuelve un array con status 200', async () => {
        const response = await request(server).get('/equipos')
        expect(response.status).toBe(200)
        expect(Array.isArray(response.body)).toBe(true)
    })

    // Test 2: POST /login con credenciales correctas devuelve un objeto
    it('POST /login con credenciales correctas devuelve un object', async () => {
        const response = await request(server)
            .post('/login')
            .send({ username: 'admin', password: '1234' })
        expect(response.status).toBe(200)
        expect(typeof response.body).toBe('object')
        expect(response.body).toHaveProperty('token')
    })

    // Test 3: POST /login con credenciales incorrectas devuelve 400
    it('POST /login con credenciales incorrectas devuelve status 400', async () => {
        const response = await request(server)
            .post('/login')
            .send({ username: 'wrong', password: 'wrong' })
        expect(response.status).toBe(400)
    })

    // Test 4: POST /equipos/:teamID/jugadores con token válido devuelve 201
    it('POST /equipos/:teamID/jugadores con token válido devuelve status 201', async () => {
        const token = jwt.sign({ username: 'admin' }, secretKey)
        const response = await request(server)
            .post('/equipos/1/jugadores')
            .set('Authorization', `Bearer ${token}`)
            .send({ name: 'Lionel Messi', position: 1 })
        expect(response.status).toBe(201)
    })

})