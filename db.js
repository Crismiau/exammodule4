const mysql = require('mysql2');

const connection = mysql.createConnection({
    host: "localhost",
    user: "root",
    password: "Qwe.123*",
    database: "expertsoft"
});

connection.connect((error) => {
        if(error) throw error;
    console.log("Database conectada");
});

module.exports = connection;
