require("dotenv").config();
console.log(`{
        host: ${process.env.DB_HOST_PF},
        port: ${process.env.DB_PORT_PF},
        user: ${process.env.DB_USER_PF},
        database: ${process.env.DB_NAME_PF},
        password: ${process.env.DB_PASSWORD_PF},
    }`);

const config = {
    DB_HOST: process.env.DB_HOST_PF,
    DB_PORT:process.env.DB_PORT_PF,
    DB_USER: process.env.DB_USER_PF,
    DB_NAME: process.env.DB_NAME_PF,
    DB_PASSWORD: process.env.DB_PASSWORD_PF
}

const pg = require('knex')({
    client: 'pg',
    connection: {
        // connectionString: config.DATABASE_URL,
        host: config['DB_HOST'],
        port: config['DB_PORT'],
        user: config['DB_USER'],
        database: config['DB_NAME'],
        password: config['DB_PASSWORD'],
        // ssl: config['DB_SSL'] ? { rejectUnauthorized: false } : false,
    },
});



module.exports = pg;