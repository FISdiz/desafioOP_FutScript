const { Pool } = require('pg')

const pool = new Pool({
    host: 'localhost',
    user: 'postgres',
    password: 'postgres',
    database: 'futscript',
    allowExitOnIdle: true
})

const getTeams = async () => {
    const { rows } = await pool.query('SELECT id, name FROM equipos')
    return rows
}

const getPlayers = async (teamID) => {
    const consulta = `
        SELECT j.name, p.name AS posicion
        FROM jugadores j
        INNER JOIN posiciones p ON j.position = p.id
        WHERE j.id_equipo = $1`
    const { rows } = await pool.query(consulta, [teamID])
    return rows
}

const addTeam = async (equipo) => {
    await pool.query('INSERT INTO equipos VALUES (DEFAULT, $1)', [equipo.name])
}

const addPlayer = async ({ jugador, teamID }) => {
    await pool.query(
        'INSERT INTO jugadores VALUES (DEFAULT, $1, $2, $3)',
        [teamID, jugador.name, jugador.position]
    )
}

module.exports = { getTeams, addTeam, getPlayers, addPlayer }