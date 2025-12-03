var sqlite3 = require('sqlite3').verbose()
var md5 = require('md5')

const DBSOURCE = "db.sqlite"

let db = new sqlite3.Database(DBSOURCE, (err) => {
    if (err) {
        // Cannot open database
        console.error(err.message)
        throw err
    } else {
        console.log('Connected to the SQlite database.')

        // Create Customers Table
        db.run(`CREATE TABLE customers (
            id INTEGER PRIMARY KEY AUTOINCREMENT,
            name TEXT,
            address TEXT,
            email TEXT,
            dateOfBirth TEXT,
            gender TEXT,
            age INTEGER,
            cardHolderName TEXT,
            cardNumber TEXT,
            expiryDate TEXT,
            cvv TEXT,
            timeStamp TEXT
        )`, (err) => {
            if (err) {
                // Table already created
            } else {
                // Table just created, inserting your details
                var insert = `INSERT INTO customers 
                (name, address, email, dateOfBirth, gender, age, cardHolderName, cardNumber, expiryDate, cvv, timeStamp) 
                VALUES (?,?,?,?,?,?,?,?,?,?,?)`
                
                db.run(insert, [
                    "Imalka Udawaththa",
                    "No 324/A Ra De Mel Road, Colombo",
                    "imalkakawi2002@gmail.com",
                    "1991.02.25",
                    "female",
                    28,
                    "A.D.L.Darmasiri",
                    "102445217895",
                    "12/2022",
                    "246",
                    "2022-12-31 23:59:59"
                ], function(err) {
                    if(err){
                        console.log(err.message);
                    } else {
                        console.log(`Inserted customer with rowid ${this.lastID}`);
                    }
                })
            }
        })

        // Keep your existing suppliers table
        db.run(`CREATE TABLE suppliers (
            id INTEGER PRIMARY KEY AUTOINCREMENT,
            supplierName text, 
            address text,
            joinedDate text,
            mobileNo text
        )`, (err) => {
            if (err) {
                // Table already created
            } else {
                // Table just created, creating some rows
                var insert = 'INSERT INTO suppliers (supplierName, address, joinedDate, mobileNo) VALUES (?,?,?,?)'
                db.run(insert, ["D.J.Ishara", "345A ,R.A De Mel Road, Colombo 3", "16/3/2022", "0776600933"])
            }
        })
    }
})

module.exports = db
