const db = require('../config/db')



// -----------------  Product CRUDE START  ---------------------


// GET PRODUCT LIST

exports.getProducts  = (req, res) => {



    
    db.query('SELECT * from products', (err, result) => {
        if(err) {
            res.send('error in fetching data ❌')
        }else {
            res.json(result)
        }
    })
}




// ADD PRODUCT 


exports.addProduct = (req, res) => {
   const { name, type, quantity, price } = req.body;
   
     const sql = `
       INSERT INTO products (name, type, quantity, price)
       VALUE (?, ?, ?, ?)
     `;
   
     db.query(sql, [name, type, quantity, price], (err, result) => {
       if (err) {
         console.error(err);
         res.send('Error adding product ❌');
       } else {
         res.send('Product added ✅');
       }
     });
}


// Update Product

exports.updateProduct = (req, res) => {
    const { name, type, quantity, price } = req.body;
    const { id } = req.params;

    const sql = `
          UPDATE products
          SET name = ?, type = ?, quantity = ?, price = ?
          WHERE id = ?
       `;
    db.query(sql, [name, type, quantity, price, id], (err, result) => {
        if (err) {
            console.error(err);
            res.send('Error update product ❌');
        } else {
            res.send('Product Updated ✅');
        }
    })
}

// Delete Product

exports.deleteProduct = (req, res) => {
    const {id} = req.params;

    db.query('DELETE FROM products WHERE id = ?', [id], (err, result) => {
        if(err){
            console.error(err);
            res.send('ERROR DELETING ')
         }else {
            res.send('Product DELETE ')
        }
    })
}

// ------------------ Product CRUDE End  ---------------------

//------------------- Purchase API and Dispatch API --------------------------

exports.purchaseProduct = (req, res) => {
    const {product_id, quantity} = req.body;

    const sql = `UPDATE products SET quantity = quantity + ? WHERE id = ?`;

    db.query(sql, [quantity, product_id], (err) => {
        if (err) {
            return res.send('Purchase failed ')
        }


        db.query(`INSERT INTO transactions (product_id , type, quantity)  VALUES (? ,? , ?)`, [product_id, 'purchase', quantity], (err, result) => {
            if (err) {
                console.error(err);
                res.send('Transaction  Failed ')
            } else {
                res.send('Stocked Increase')
            }
        })
    })

}

exports.dispatchProduct = (req, res) => {
     const { product_id, quantity } = req.body;

    const sql = `UPDATE products SET quantity = quantity - ? WHERE id = ? `;

    db.query(`SELECT quantity FROM products where id = ?`, [product_id], (err, result) => {
         
        if(err) return res.send('Error')

        const current_stock = result[0].quantity;

        if (current_stock < quantity) {
            return res.send("Not Enough Stock ")
        }

        db.query(sql, [quantity, product_id], (err, result) => {
            if (err) {
                console.log(err);
                res.send("Dispatch Failed");
            } 

            db.query(`INSERT INTO transactions (product_id, type, quantity) VALUES (? , ? , ?)`, [product_id, 'dispatch', quantity],
                (err) =>{
                    if(err) return res.send('Transiction Failed ');

                    res.send("DISPATCH RECORDED SUCCESSFULLY")
                }
             )
        })

    })

}

// ------------------ GET All Transaction ------------------------


exports.getAllTransaction = (req, res) => {
     db.query("SELECT * FROM transactions ", (err, result) =>{
        if(err) {
            res.send('Error Fetching Transcation ❌')
        }else {
           res.json(result)
        }
    })
}

exports.getLowStoackProduct = (req, res) => {
    const sql = `SELECT *  FROM products WHERE quantity < 50`;
    db.query(sql, (err, result) => {
        if (err) {
            res.send('Error Fetching Product Quanity ❌')
        } else {
            res.json(result)
        }
    })
}


exports.getTotalProductValue = (req, res) => {
     const sql = `SELECT SUM(quantity * price) AS total_value FROM products`

    db.query(sql, (err, result) => {
        if(err) {
            res.send('Error ❌')
        }else{
            res.json(result)
        }
    })
}

exports.getProductsSummary = (req, res) => {
    const sql = `SELECT name, quantity, price, (quantity * price) AS total FROM products`;

    db.query(sql, (err, result) => {
        if(err) {
            res.send('ERROR ❌')
        }else {
            res.json(result)
        }
    })
}