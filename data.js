const fs = require('fs');
const csv = require('csv-parser');

// i create this function to don't have problems with the columns that have the type of data  "enum", so, in that way I can send all the
// data and its will be working, because the data is the same than the type of data.
function minusculas(valor){
    if(!valor) return null;
    return valor.toString().trim().toLowerCase();
}

const connection = require('./db')

// clients
// // At this point we use the library fs to insert data to our database, it's really cool and usseful to use this library

fs.createReadStream('./csv/clients.csv')
.pipe(csv()) // here we call the const csv, where the csv have the library csv-parser, this make that understan the file of our carpets
.on('data', (row) => {
    const {client_name, email, identify_document, adress, phone_number} = row
    connection.query('INSERT INTO clients (client_name, email, identify_document, adress, phone_number) VALUES (?,?,?,?,?)', [client_name, email, identify_document, adress, phone_number], (error, resul) => { //  here we create a query to insert the data to the database
        if(error) throw error;
    }) // if for some reason we have a error, we need create a condicional to know what happen
})
.on('end', () => {
    console.log("Each data of clients it's working fine");
    connection.query('SELECT * FROM clients LIMIT 5', (error, result) => {
        if(error) throw error; // if the connection and the query is correct, we finally create a consult if the query "insert" it is really working on 
        console.log("Look the query of five clients", result)
    })
})

// // invoces

fs.createReadStream('./csv/invoces.csv')
.pipe(csv())
.on('data', (row) => {

    const {number_invoce, billing_period, invoced_amount, payed_amount} = row

    connection.query('INSERT INTO invoces (number_invoce, billing_period, invoced_amount, payed_amount) VALUES (?,?,?,?)', [number_invoce, billing_period, invoced_amount, payed_amount], (error)=> {
        if(error) throw error;
    })
})
.on('end', ()=> {
    console.log("Each data of invoces it's working satisfactory!");
    connection.query('SELECT * FROM invoces  LIMIT 5', (error, result)=> {
        if(error) throw error;
        console.log("Query of invoces with a limit of five is correct! ", result)
    })
})

// transactions

fs.createReadStream('./csv/transactions.csv')
.pipe(csv())
.on('data', (row)=> {
    const {id_client, id_invoce, date_time_transaction, amount_transaction} = row
    
    const plataform_used = minusculas(row.plataform_used) // Here I call the function to put the data in lowercase to coincide for the enums at the database
    const type_transaction = minusculas(row.type_transaction)
    const status_transaction = minusculas(row.status_transaction)

    connection.query('INSERT INTO transactions (id_client, id_invoce, plataform_used, date_time_transaction, type_transaction, amount_transaction, status_transaction) VALUES (?,?,?,?,?,?,?)', [id_client,id_invoce,plataform_used,date_time_transaction,type_transaction,amount_transaction,status_transaction], (error) => {
        if(error) throw error;
    }) 
})
.on('end', () => {
    console.log("Data of transactions it's finally complete!!! you did a good job!")
    connection.query('SELECT * FROM transactions LIMIT 5', (error, result) => {
        if(error) throw error;
        console.log("All is fine, your query of transaccions it's working perfectly!", result)
    })
})