const mysql =  require('mysql2');

const db = mysql.createConnection({
    host:'localhost',
    user:'root',
    password:'',
    database:'packflow_db'
})


db.connect((err) => {
    if(err) {
        console.error('Coonect Failed:', err)
    }
    console.log("MySql Connected")
})

module.exports = db;