const mysql = require("mysql2");

const db = mysql.createConnection({
     host: 'localhost',
     user:  'root',
     passaword: 'C@tolic@',
     database: 'userdb'
});

//estabelecer conexao
db.conenect(err =>{
    if (err) throw err;
    console.log ("conectado ao banco de dados");
})

module.exports = db;