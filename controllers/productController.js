const db = require('../config/db');

// ----------------- COMMON RESPONSE HELPERS -----------------

const successResponse = (res, data = null, message = 'Success') => {
  return res.status(200).json({
    success: true,
    message,
    data,
  });
};

const errorResponse = (res, message = 'Server Error') => {
  return res.status(500).json({
    success: false,
    message,
  });
};

// ----------------- PRODUCT CRUD -----------------

// GET PRODUCTS
exports.getProducts = (req, res) => {
  db.query('SELECT * FROM products', (err, result) => {
    if (err) return errorResponse(res, 'Error fetching products');
    return successResponse(res, result);
  });
};

// ADD PRODUCT
exports.addProduct = (req, res) => {
  const { name, type, quantity, price } = req.body;

  if (!name || !type || quantity == null || price == null) {
    return res.status(400).json({
      success: false,
      message: 'All fields are required',
    });
  }

  const sql = `
    INSERT INTO products (name, type, quantity, price)
    VALUES (?, ?, ?, ?)
  `;

  db.query(sql, [name, type, quantity, price], (err) => {
    if (err) return errorResponse(res, 'Error adding product');
    return successResponse(res, null, 'Product added successfully');
  });
};

// UPDATE PRODUCT
exports.updateProduct = (req, res) => {
  const { name, type, quantity, price } = req.body;
  const { id } = req.params;

  const sql = `
    UPDATE products
    SET name = ?, type = ?, quantity = ?, price = ?
    WHERE id = ?
  `;

  db.query(sql, [name, type, quantity, price, id], (err, result) => {
    if (err) return errorResponse(res, 'Error updating product');

    if (result.affectedRows === 0) {
      return res.status(404).json({
        success: false,
        message: 'Product not found',
      });
    }

    return successResponse(res, null, 'Product updated');
  });
};

// DELETE PRODUCT
exports.deleteProduct = (req, res) => {
  const { id } = req.params;

  db.query('DELETE FROM products WHERE id = ?', [id], (err, result) => {
    if (err) return errorResponse(res, 'Error deleting product');

    if (result.affectedRows === 0) {
      return res.status(404).json({
        success: false,
        message: 'Product not found',
      });
    }

    return successResponse(res, null, 'Product deleted');
  });
};

// ---------------- PURCHASE -----------------

exports.purchaseProduct = (req, res) => {
  const { product_id, quantity } = req.body;

  if (!product_id || !quantity) {
    return res.status(400).json({
      success: false,
      message: 'product_id and quantity required',
    });
  }

  db.query(
    'UPDATE products SET quantity = quantity + ? WHERE id = ?',
    [quantity, product_id],
    (err, result) => {
      if (err) return errorResponse(res, 'Purchase failed');

      db.query(
        'INSERT INTO transactions (product_id, type, quantity) VALUES (?, ?, ?)',
        [product_id, 'purchase', quantity],
        (err) => {
          if (err) return errorResponse(res, 'Transaction failed');

          return successResponse(res, null, 'Stock increased');
        }
      );
    }
  );
};

// ---------------- DISPATCH -----------------

exports.dispatchProduct = (req, res) => {
  const { product_id, quantity } = req.body;

  db.query(
    'SELECT quantity FROM products WHERE id = ?',
    [product_id],
    (err, result) => {
      if (err) return errorResponse(res, 'Error fetching product');

      if (result.length === 0) {
        return res.status(404).json({
          success: false,
          message: 'Product not found',
        });
      }

      const current_stock = result[0].quantity;

      if (current_stock < quantity) {
        return res.status(400).json({
          success: false,
          message: 'Not enough stock',
        });
      }

      db.query(
        'UPDATE products SET quantity = quantity - ? WHERE id = ?',
        [quantity, product_id],
        (err) => {
          if (err) return errorResponse(res, 'Dispatch failed');

          db.query(
            'INSERT INTO transactions (product_id, type, quantity) VALUES (?, ?, ?)',
            [product_id, 'dispatch', quantity],
            (err) => {
              if (err) return errorResponse(res, 'Transaction failed');

              return successResponse(res, null, 'Dispatch successful');
            }
          );
        }
      );
    }
  );
};

// ---------------- TRANSACTIONS -----------------

exports.getAllTransaction = (req, res) => {
  db.query('SELECT * FROM transactions', (err, result) => {
    if (err) return errorResponse(res, 'Error fetching transactions');
    return successResponse(res, result);
  });
};

// ---------------- REPORTS -----------------

exports.getLowStockProduct = (req, res) => {
  db.query(
    'SELECT * FROM products WHERE quantity < 50',
    (err, result) => {
      if (err) return errorResponse(res, 'Error fetching low stock');
      return successResponse(res, result);
    }
  );
};

exports.getTotalProductValue = (req, res) => {
  db.query(
    'SELECT SUM(quantity * price) AS total_value FROM products',
    (err, result) => {
      if (err) return errorResponse(res);

      return successResponse(res, result[0]);
    }
  );
};

exports.getProductsSummary = (req, res) => {
  db.query(
    'SELECT name, quantity, price, (quantity * price) AS total FROM products',
    (err, result) => {
      if (err) return errorResponse(res);
      return successResponse(res, result);
    }
  );
};