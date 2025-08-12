const mysql = require('mysql2');

const connection = mysql.createConnection({
    host: "localhost",
    user: "root",
    password: "Tequierocleo123*",
    database: "crudclinic"
});

connection.connect((error) => {
    if(error) throw error;
    console.log("Database conectada");
});

module.exports = connection;
