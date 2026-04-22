const express = require("express");
const cors = require('cors');
const db = require('./config/db')
require('dotenv').config();


const productRoutes = require('./routes/productRoutes')
const authRoutes = require("./routes/authRoutes")

const app =  express();




// Middleware

app.use(cors());
app.use(express.json());


// Test routes
app.get('/', (req, res) => {
    res.send(`Packflow Backend is Running ..`)
})


// Test DB API
app.get('/db-test', (req, res) => {
    db.query('SELECT 1' ,(err, result) => {
        if(err) {
            res.send("DB ERROR ")
        }else{
            res.send("DB Coonected ")
        }
    })
})





// Use Routes
app.use('/', productRoutes) 
app.use('/api/auth', authRoutes);


// Server start
app.listen(5000, () => {
    console.log("Server running on port 5000")
})