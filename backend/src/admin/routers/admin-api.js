const express = require("express");
const router = express.Router();
const categoryController = require("../controllers/categoryController");
const productController = require("../controllers/productController");

router.post("/admin/category/add", categoryController.createCategory);
router.get("/admin/category/list", categoryController.getCatList);
router.get("/admin/category/:id", categoryController.getCatById);
router.put("/admin/category/edit/:id", categoryController.editCat);
router.delete("/admin/category/delete/:id", categoryController.deleteCat);

router.post(
  "/admin/product/add",
  productController.upload,
  productController.createProduct
);
router.put(
  "/admin/product/edit/:id",
  productController.upload,
  productController.editProduct
);
router.get("/admin/product/list", productController.getListProduct);
router.get("/admin/product/:id", productController.getProductById);
router.delete("/admin/product/delete/:id", productController.deteleProduct);

module.exports = router;
