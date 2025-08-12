CREATE DATABASE expertsoft;
USE expertsoft;

CREATE TABLE clients (
	id_client INT AUTO_INCREMENT PRIMARY KEY,
    client_name VARCHAR(50) UNIQUE,
    email VARCHAR(100)NOT NULL UNIQUE,
    identify_document BIGINT,
    adress VARCHAR(120),
    phone_number VARCHAR(50)
);

CREATE TABLE invoces (
	id_invoce INT AUTO_INCREMENT PRIMARY KEY,
    number_invoce VARCHAR(10)NOT NULL UNIQUE,
	billing_period VARCHAR(10),
    invoced_amount FLOAT,
	payed_amount FLOAT

 );
 
CREATE TABLE transactions (	
	id_transaction INT AUTO_INCREMENT PRIMARY KEY,
	id_client INT,
    id_invoce INT,
	plataform_used ENUM('nequi', 'daviplata'),
    date_time_transaction VARCHAR(20),
    type_transaction ENUM('pago de factura', 'cobro de factura'),
    amount_transaction FLOAT,
    status_transaction ENUM('pendiente', 'fallida', 'completada'),
    FOREIGN KEY (id_client) REFERENCES clients(id_client) ON DELETE SET NULL,
    FOREIGN KEY (id_invoce) REFERENCES invoces(id_invoce) ON DELETE SET NULL
);

SELECT * FROM clients;
SELECT * FROM invoces;
SELECT * FROM transactions;

-- Total pagado por cada cliente
-- "Como administrador del sistema, necesito saber cuánto ha pagado cada cliente en
-- total, para poder llevar un control de los ingresos y verificar los saldos generales."

SELECT * FROM transactions;

SELECT
 c.client_name AS clientName,
 i.payed_amount AS totalPayed
 FROM clients c 
JOIN invoces i ON c.id_client = i.id_invoce;


-- 2. Facturas pendientes con información de cliente y transacción asociada
-- "Como responsable financiero, necesito identificar las facturas que aún no han sido
-- pagadas completamente, junto con el nombre del cliente y la transacción
-- correspondiente, para gestionar el cobro o seguimiento."

SELECT * FROM transactions;

SELECT 
t.status_transaction AS PendingInvoice,
c.client_name AS ClientName,
t.id_transaction,
t.plataform_used,
t.type_transaction,
t.amount_transaction
FROM transactions t
JOIN clients c ON t.id_client = c.id_client
WHERE status_transaction ="pendiente" ;


-- 3. Listado de transacciones por plataforma
-- "Como analista, necesito poder ver todas las transacciones hechas desde una
-- plataforma específica (como Nequi o Daviplata), incluyendo a qué cliente
-- pertenecen y qué factura están pagando."


SELECT 
t.plataform_used,
c.client_name,
i.*
FROM transactions t
JOIN clients c ON t.id_client = c.id_client
JOIN invoces i ON t.id_invoce = i.id_invoce
WHERE plataform_used = "nequi";














	


