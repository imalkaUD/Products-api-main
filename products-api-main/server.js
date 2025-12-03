var express = require("express")
var app = express()
var db = require("./database.js")
var cron = require('node-cron');
var bodyParser = require("body-parser");
const { request, response } = require("express");
app.use(bodyParser.urlencoded({ extended: false }));
app.use(bodyParser.json());

let HTTP_PORT = 8080
const cors = require('cors');
app.use(cors({ origin: '*' }));

// Start server
app.listen(HTTP_PORT, () => {
    console.log("Server running on port %PORT%".replace("%PORT%", HTTP_PORT))
});

// ------------------ CUSTOMERS ------------------ //

// GET all customers
app.get("/api/customers", (req, res, next) => {
    try {
        var sql = "SELECT * FROM customers"
        db.all(sql, [], (err, rows) => {
            if (err) {
                res.status(400).json({ "error": err.message });
                return;
            }
            res.json({ "message": "success", "data": rows })
        });
    } catch (E) {
        res.status(400).send(E);
    }
});

// GET customer by ID
app.get("/api/customers/:id", (req, res, next) => {
    try {
        var sql = "SELECT * FROM customers WHERE id = ?"
        var params = [req.params.id]
        db.get(sql, params, (err, row) => {
            if (err) {
                res.status(400).json({ "error": err.message });
                return;
            }
            res.json({ "message": "success", "data": row })
        });
    } catch (E) {
        res.status(400).send(E);
    }
});

// POST a new customer
app.post("/api/customers", (req, res, next) => {
    try {
        if (!req.body) return res.status(400).json({ "error": "Invalid input" });

        const {
            name, address, email, dateOfBirth, gender, age,
            cardHolderName, cardNumber, expiryDate, cvv, timeStamp
        } = req.body;

        var sql = `INSERT INTO customers 
        (name, address, email, dateOfBirth, gender, age, cardHolderName, cardNumber, expiryDate, cvv, timeStamp)
        VALUES (?,?,?,?,?,?,?,?,?,?,?)`;

        var params = [name, address, email, dateOfBirth, gender, age, cardHolderName, cardNumber, expiryDate, cvv, timeStamp];

        db.run(sql, params, function(err) {
            if (err) {
                res.status(400).json({ "error": err.message });
                return;
            }
            res.json({ "message": "success", "data": req.body, "id": this.lastID })
        });

    } catch (E) {
        res.status(400).send(E);
    }
});

// PUT update a customer
app.put("/api/customers", (req, res, next) => {
    const {
        id, name, address, email, dateOfBirth, gender, age,
        cardHolderName, cardNumber, expiryDate, cvv, timeStamp
    } = req.body;

    db.run(`UPDATE customers SET 
        name=?, address=?, email=?, dateOfBirth=?, gender=?, age=?, 
        cardHolderName=?, cardNumber=?, expiryDate=?, cvv=?, timeStamp=? 
        WHERE id=?`,
        [name, address, email, dateOfBirth, gender, age, cardHolderName, cardNumber, expiryDate, cvv, timeStamp, id],
        function(err) {
            if (err) {
                res.status(400).json({ "error": res.message })
                return;
            }
            res.status(200).json({ updated: this.changes });
        });
});

// DELETE customer by ID
app.delete("/api/customers/delete/:id", (req, res, next) => {
    try {
        db.run('DELETE FROM customers WHERE id = ?', req.params.id, function(err) {
            if (err) {
                res.status(400).json({ "error": res.message });
                return;
            }
            res.json({ "message": "deleted", rows: this.changes })
        });
    } catch (E) {
        res.status(400).send(E);
    }
});

// DELETE all customers with id > ?
app.delete("/api/customers/deleteAll/:id", (req, res, next) => {
    try {
        db.run('DELETE FROM customers WHERE id > ?', req.params.id, function(err) {
            if (err) {
                res.status(400).json({ "error": res.message });
                return;
            }
            res.json({ "message": "deleted", rows: this.changes })
        });
    } catch (E) {
        res.status(400).send(E);
    }
});

// ------------------ SUPPLIERS (unchanged) ------------------ //

app.get("/api/suppliers", (req, res, next) => {
    try {
        var sql = "SELECT * FROM suppliers"
        db.all(sql, [], (err, rows) => {
            if (err) return res.status(400).json({ "error": err.message });
            res.json({ "message": "success", "data": rows })
        });
    } catch (E) {
        res.status(400).send(E);
    }
});

app.post("/api/suppliers", (req, res, next) => {
    try {
        const { supplierName, address, joinedDate, mobileNo } = req.body;
        var sql = 'INSERT INTO suppliers (supplierName, address, joinedDate, mobileNo) VALUES (?,?,?,?)';
        db.run(sql, [supplierName, address, joinedDate, mobileNo], function(err) {
            if (err) return res.status(400).json({ "error": err.message });
            res.json({ "message": "success", "data": req.body, "id": this.lastID })
        });
    } catch (E) {
        res.status(400).send(E);
    }
});

app.delete("/api/suppliers/deleteAll/:id", (req, res, next) => {
    try {
        db.run('DELETE FROM suppliers WHERE id > ?', req.params.id, function(err) {
            if (err) return res.status(400).json({ "error": res.message });
            res.json({ "message": "deleted", rows: this.changes })
        });
    } catch (E) {
        res.status(400).send(E);
    }
});

// Root path
app.get("/", (req, res, next) => {
    res.json({ "message": "University of Moratuwa" })
});
