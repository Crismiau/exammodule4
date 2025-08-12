const express = require('express');
const mysql = require('mysql2');
const bodyParser = require('body-parser');
const cors = require('cors');
const connection = require('./db');

const app = express();
app.use(cors())
app.use(bodyParser.json())


// CRUD clients
app.get('/clients', (req, res) => {
    connection.query('SELECT * FROM clients', (error, result) => {
        if (error){
            console.log("A error appere", error)
        };
        res.json(result);
    });
});

app.post('/clients', (req, res) => {
    const { client_name, email, identify_document, adress,   } = req.body;
    connection.query('INSERT INTO clients (client_name, email, identify_document, adress, phone_number) VALUES (?, ?, ?, ?, ?)', [client_name, email, identify_document, adress, phone_number], (error, result) => {
        if (error) throw error;
        res.json({ mensaje: "Client added correctly!", id_client: result.insertId });
    });
});


app.put('/clients/:id_client', (req, res) => {
    const { id_client } = req.params;
    const { client_name, email, identify_document, adress, phone_number} = req.body;
    connection.query('UPDATE clients SET client_name = ?, email = ?, identify_document = ?, adress = ?, phone_number = ? WHERE id_client = ?',  [client_name, email, identify_document, adress, phone_number, id_client], (error, result) => {        
        if (error) {
            console.log("ocurrio un erroooooor",error)
        }
        res.json({ mensaje: "client changed correctly!" });
        
    });
});

app.delete('/clients/:id_client', (req, res) => {
    const { id_client } = req.params;
    connection.query('DELETE FROM clients WHERE id_client = ?', [id_client], (error, result) => {
        if (error) throw error;
        res.json({ mensaje: "client deleted correctly" });
    });
});





// // CRUD TRANSACTIONS

app.get('/transactions', (req, res) => {
    connection.query('SELECT * FROM transactions', (error, result) => {
        if (error) throw error;
        res.json(result);
    });
});

app.post('/transactions', (req, res) => {
    const { id_client, id_invoce, plataform_used, date_time_transaction, type_transaction, amount_transaction, status_transaction} = req.body;
    connection.query('INSERT INTO transactions ( id_client, id_invoce, plataform_used, date_time_transaction, type_transaction, amount_transaction, status_transaction) VALUES (?, ?, ?, ?, ?, ?, ?)', [ id_client, id_invoce, plataform_used, date_time_transaction, type_transaction, amount_transaction, status_transaction], (error, result) => {
        if (error) throw error;
        res.json({ mensaje: "transation added correctly!", id: result.insertId });
    });
});

app.put('/transactions/:id_transaction', (req, res) => {
    const { id_transaction } = req.params;
    const { id_client, id_invoce, plataform_used, date_time_transaction, type_transaction, amount_transaction, status_transaction } = req.body;
    connection.query('UPDATE transactions SET id_client = ?, id_invoce = ?, plataform_used = ?, date_time_transaction = ?, type_transaction = ?, amount_transaction = ?, status_transaction = ?', [id_client, id_invoce, plataform_used, date_time_transaction, type_transaction, amount_transaction, status_transaction, id_transaction], (error, result) => {
        if (error) throw error;
        res.json({ mensaje: "transaction changed perfectly!" });
    });
});

app.delete('/transactions/:id_transaction', (req, res) => {
    const { id_transaction } = req.params;
    connection.query('DELETE FROM transactions WHERE id_transaction = ?', [id_transaction], (error, result) => {
        if (error) throw error;
        res.json({ mensaje: "transaction deleted correctly!!!" });
    });
});



// first query of the project:

// Total paid by each customer
// "As a system administrator, I need to know how much each customer has paid in total so I can track revenue and verify overall balances."

app.get('/totalpaid', (req, res) => {
    const sql = `
        SELECT
        c.client_name AS clientName,
        i.payed_amount AS totalPayed
        FROM clients c 
        JOIN invoces i ON c.id_client = i.id_invoce;
    `;
    connection.query(sql, (error, result) => {
        if (error) throw error;
        res.json(result);
    });
});



// second query of the project:

// Outstanding invoices with customer and associated transaction information
// "As a finance manager, I need to identify invoices that have not yet been fully paid, 
// along with the customer name and corresponding transaction, to manage collections or follow-up."

app.get('/invoicesoutstanding', (req, res) => {
    const sql = `
        SELECT 
t.status_transaction AS PendingInvoice,
c.client_name AS ClientName,
t.id_transaction,
t.plataform_used,
t.type_transaction,
t.amount_transaction
FROM transactions t
JOIN clients c ON t.id_client = c.id_client
WHERE status_transaction ="pendiente";
    `;
    connection.query(sql, (error, result) => {
        if (error) throw error;
        res.json(result);
    });
});



// three query of the project:
// List of transactions by plataform
//"As an analyst, I need to be able to see all transactions made from a specific platform 
//(such as Nequi or Daviplata), including which client they belong to and which invoice they are paying."



app.get('/transactionbyplataform', (req, res) => {
    const sql = `
        SELECT 
t.plataform_used,
c.client_name,
i.*
FROM transactions t
JOIN clients c ON t.id_client = c.id_client
JOIN invoces i ON t.id_invoce = i.id_invoce
WHERE plataform_used = "nequi";

    `;
    connection.query(sql, (error, result) => {
        if (error) throw error;
        res.json(result);
    });
});


// with this function we can open the server to interact



app.listen(3000, () => {
    console.log('Servididor corriendo en http://localhost:3000');

})