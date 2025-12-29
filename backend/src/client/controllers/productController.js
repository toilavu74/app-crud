const productModels = require("../models/productModel");

const getListProduct = async (req, res) => {
  const product = await productModels.getProductList();
  return res.json(product);
};

const getProductById = async (req, res) => {
  const id = parseInt(req.params.id);
  const product = await productModels.getProductById(id);
  return res.json(product);
};

const productSearch = async (req, res) => {
  const q = req.query.q;
  const keyword = q ? String(q).trim().replace(/\s+/g, " ") : "";
  const product = await productModels.searchProduct(keyword);
  return res.json(product);
};

module.exports = {
  getListProduct,
  getProductById,
  productSearch,
};
