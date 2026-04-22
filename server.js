const express = require("express");
const cors = require('cors');
const db = require('./config/db')

const productRoutes = require('./routes/productRoutes')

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



// app.get('/products',(req, res) => {
//     db.query('SELECT * from products', (err, result) => {
//         if(err) {
//             res.send('error in fetching data')
//         }else {
//             res.json(result)
//         }
//     })
// })



// app.post('/products', (req, res) => {
//   const { name, type, quantity, price } = req.body;

//   const sql = `
//     INSERT INTO products (name, type, quantity, price)
//     VALUE (?, ?, ?, ?)
//   `;

//   db.query(sql, [name, type, quantity, price], (err, result) => {
//     if (err) {
//       console.error(err);
//       res.send('Error adding product ❌');
//     } else {
//       res.send('Product added ✅');
//     }
//   });
// });


// app.put('/products/:id', (req, res) => {
//        const { name, type, quantity, price } = req.body;
//        const {id} = req.params;

//        const sql = `
//           UPDATE products
//           SET name = ?, type = ?, quantity = ?, price = ?
//           WHERE id = ?
//        `;
//     db.query(sql, [name, type, quantity, price,id], (err, result) => {
//         if (err) {
//             console.error(err);
//             res.send('Error update product ❌');
//         } else {
//             res.send('Product Updated ✅');
//         }
//     })


// })

// app.delete('/products/:id', (req, res) => {
//     const {id} = req.params;

//     db.query('DELETE FROM products WHERE id = ?', [id], (err, result) => {
//         if(err){
//             console.error(err);
//             res.send('ERROR DELETING ')
//          }else {
//             res.send('Product DELETE ')
//         }
//     })
// })

////---------------------- Create Purchase API --------------------------

// app.post('/purchase', (req, res) => {
//     const {product_id, quantity} = req.body;

//     const sql = `UPDATE products SET quantity = quantity + ? WHERE id = ?`;

//     db.query(sql, [quantity, product_id], (err) => {
//         if (err) {
//             return res.send('Purchase failed ')
//         }


//         db.query(`INSERT INTO transactions (product_id , type, quantity)  VALUES (? ,? , ?)`, [product_id, 'purchase', quantity], (err, result) => {
//             if (err) {
//                 console.error(err);
//                 res.send('Transaction  Failed ')
//             } else {
//                 res.send('Stocked Increase')
//             }
//         })
//     })


   

// })


// app.post('/dispatch', (req, res) => {
//     const { product_id, quantity } = req.body;

//     const sql = `UPDATE products SET quantity = quantity - ? WHERE id = ? `;

//     db.query(`SELECT quantity FROM products where id = ?`, [product_id], (err, result) => {
         
//         if(err) return res.send('Error')

//         const current_stock = result[0].quantity;

//         if (current_stock < quantity) {
//             return res.send("Not Enough Stock ")
//         }

//         db.query(sql, [quantity, product_id], (err, result) => {
//             if (err) {
//                 console.log(err);
//                 res.send("Dispatch Failed");
//             } 

//             db.query(`INSERT INTO transactions (product_id, type, quantity) VALUES (? , ? , ?)`, [product_id, 'dispatch', quantity],
//                 (err) =>{
//                     if(err) return res.send('Transiction Failed ');

//                     res.send("DISPATCH RECORDED SUCCESSFULLY")
//                 }
//              )
//         })

//     })


// })

//  Api to Get transictions
// app.get('/transactions', (req, res) => {
//     db.query("SELECT * FROM transactions ", (err, result) =>{
//         if(err) {
//             res.send('Error Fetching Transcation ❌')
//         }else {
//            res.json(result)
//         }
//     })
// })


// API to Get low Stock A

// app.get('/low-stock',(req, res) => {
//      const sql = `SELECT *  FROM products WHERE quantity < 50`;
//     db.query(sql, (err,result) => {
//         if(err) {
//            res.send('Error Fetching Product Quanity ❌')
//         }else {
//             res.json(result)
//         }
//     })
// })

// API to Get TOTAL STOCK VALUE

// app.get('/stock-value',(req, res) => {
//     const sql = `SELECT SUM(quantity * price) AS total_value FROM products`

//     db.query(sql, (err, result) => {
//         if(err) {
//             res.send('Error ❌')
//         }else{
//             res.json(result)
//         }
//     })
// })


// app.get('/product-summary', (req, res) => {
//     const sql = `SELECT name, quantity, price, (quantity * price) AS total FROM products`;

//     db.query(sql, (err, result) => {
//         if(err) {
//             res.send('ERROR ❌')
//         }else {
//             res.json(result)
//         }
//     })
// })


// Use Routes
app.use('/', productRoutes) 


// Server start
app.listen(5000, () => {
    console.log("Server running on port 5000")
})