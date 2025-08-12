# ♣️ Exportsoft

Welcome to **exportSoft**! This project is a web application for managing transations, invoces, and clients, with a Node.js/Express backend and MySQL database. It also includes Python scripts for data normalization and loading.

---

## 📦 Project Structure

```
tupuedescris/
├── csv/                  # CSV and Excel files for data loading and the script of sql
├── data.js               # JS script for data loading
├── db.js                 # MySQL database connection
├── index.html            # Main web interface
├── normalizacion.py      # Python script for data normalization
├── package.json          # Node.js dependencies
├── postman_collection    # colecctions http with postman
├── requirements.txt      # Commands that you need download 
├── server.js             # Express server (REST API)
├── style.css             # CSS styles
└── ...
```

---

## 🚀 Step-by-Step Installation 

### 1️⃣ Install Node.js and npm
- Download Node.js from [nodejs.org](https://nodejs.org/). The installer includes npm.
- Verify installation:
```bash
node -v
npm -v
```
If you see an error, check your PATH or reinstall Node.js.

### 2️⃣ Install Python and pip
- Download Python from [python.org](https://www.python.org/downloads/).
- Make sure to check "Add Python to PATH" during installation.
- Verify installation:
```bash
python --version  # or python3 --version
pip --version     # or pip3 --version
```
If pip is not installed, follow the [official guide](https://pip.pypa.io/en/stable/installation/).

### 3️⃣ Install MySQL Server
- Download and install MySQL from [dev.mysql.com](https://dev.mysql.com/downloads/installer/).
- During installation, note your username and password.
- Verify installation:
```bash
mysql --version
```
If you have issues, check MySQL services or consult the official documentation.

### 4️⃣ Clone the repository
```bash
git clone <REPO_URL>
cd crudsitoclinic
```
If git is not installed, download it from [git-scm.com](https://git-scm.com/).

### 5️⃣ Install Node.js dependencies
```bash
npm install
```
If you see permission errors, run with `sudo` (Linux/macOS) or as administrator (Windows).

### 6️⃣ Set up the MySQL database
- Create the database and tables:
```bash
mysql -u your_user -p < crudsitoclinic.sql
```
If you see an access error, check your username/password or privileges.
- Edit `db.js` and set your MySQL credentials:
```js
// db.js
module.exports = mysql.createConnection({
  host: 'localhost',
  user: 'YOUR_USER',
  password: 'YOUR_PASSWORD',
  database: 'crudsitoclinic'
});
```

### 7️⃣ Create and activate the Python virtual environment
```bash
python3 -m venv .venv
source .venv/bin/activate  # On Windows: .venv\Scripts\activate
```
If you see an error, make sure you have permissions and python is in your PATH.

### 8️⃣ Install Python dependencies
```bash
pip install -r requirements.txt
```
If you see compilation errors, upgrade pip: `pip install --upgrade pip`.

### 9️⃣ Run the normalization script (optional)
```bash
python normalizacion.py
```
If you get module errors, check requirements.txt or install manually with pip.

### 🔟 Start the Node.js server
```bash
npm start
# or
node server.js
```
If you see a port error, change the port in `server.js` and in the frontend.

### 1️⃣1️⃣ Open the app in your browser
```
http://localhost:3000
```
If it doesn't load, check that the server is running and there are no errors in the terminal.

---


## 🧪 API Testing with Postman

You can use [Postman](https://www.postman.com/) to test all API endpoints easily:

1. Download and install Postman.
2. Start your Node.js server (`npm start` or `node server.js`).
3. Create a new request in Postman and set the method (GET, POST, PUT, DELETE).
4. Use the following example endpoints:
   - `GET    http://localhost:3000/clients` (list clients)
   - `POST   http://localhost:3000/clients` (add clients, body: JSON)
   - `PUT    http://localhost:3000/clients/1` (update clients with id 1, body: JSON)
   - `DELETE http://localhost:3000/clients/1` (delete clients with id 1)
   - ...and similar for `/clients`, `/transactions`, `/invoces`, `/totalpaid` , `/invoicesoutstanding`, `transactionbyplataform`
5. For POST and PUT, set the body to `raw` and select `JSON` format.
  For example to your body: 
      {
    "id_client": 101,
    "id_invoce": 22,
    "plataform_used": "nequi",
    "date_time_transaction": "2024-06-02 10:00:00",
    "type_transaction": "pago de factura",
    "amount_transaction": 2323232,
    "status_transaction": 
    }

6. Click "Send" and see the response.

This is a great way to test your backend without using the web interface.

---

## 🖥️ Features
- CRUD for clients you can create a client!
- Complex appointment query with JOINs
- Data loading and normalization from CSV/Excel files using python and pandas
- Simple and centered web interface
- Model Entity-Relation
![er](image.png)
---

## 🐍 Python Scripts
- `normalizacion.py`: Normalizes and prepares data for the database.
- Run inside the activated virtual environment.

---

## 🛠️ Troubleshooting
- If you have MySQL connection issues, check credentials in `db.js`.
- If a Python package is missing, install it with `pip install package_name`.
- If a port is busy, change it in `server.js` and in the frontend URLs.



## 👨‍💻 Author
- Developed by Cristian, from lovelace, heycristian26@gmail.com

---

Thanks for using expertsoft!
