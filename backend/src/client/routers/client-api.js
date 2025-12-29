const express = require("express");
const router = express.Router();
const productController = require("../controllers/productController");

router.get("/client/product/list", productController.getListProduct);
router.get("/client/product/:id", productController.getProductById);
router.get("/client/product/search/", productController.productSearch);
module.exports = router;
