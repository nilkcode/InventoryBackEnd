const express = require('express');
const router  = express.Router();

const {getProducts, addProduct, updateProduct, deleteProduct, purchaseProduct, dispatchProduct, getAllTransaction, getLowStoackProduct, getTotalProductValue, getProductsSummary}  = require('../controllers/productController')



// -----------------  Product CRUDE START Routes ---------------------

// Get Product List

router.get('/products' ,getProducts);

// Add Product

router.post('/products', addProduct)

// Update Product

router.put('/products/:id', updateProduct)

// Delete Prodict

router.delete('/products/:id', deleteProduct)


// ------------------ Product CRUDE End Routes ---------------------


// ------------------ Purchase / Dispatch  Routes ---------------------

router.post('/purchase', purchaseProduct)


router.post('/dispatch', dispatchProduct)


// ------------getAllTransation /   getLowStoackProduct /  getTotalProductValue /  getProductsSummary--------------------------------

router.get('/transactions', getAllTransaction)

router.get('/low-stock', getLowStoackProduct)

router.get('/stock-value', getTotalProductValue)

router.get('/product-summary', getProductsSummary)


module.exports = router;

