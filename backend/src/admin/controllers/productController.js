const productModels = require("../models/productModels");
const productValidate = require("../validations/productValidate");
const multer = require("multer");
const path = require("path");
const fs = require("fs");
const storage = multer.memoryStorage();
const upload = multer({
  storage,
  limits: { fileSize: 1024 * 1024 },
}).array("image", 1);

const createProduct = async (req, res) => {
  const data = req.body;
  const imageFile = req.files;
  const err = productValidate(data, imageFile);
  if (Object.keys(err).length > 0) {
    return res.status(400).json(err);
  }

  if (imageFile.length > 0) {
    const file = imageFile[0];

    const fileName = `${Date.now()}-${Math.round(
      Math.random() * 1e9
    )}${path.extname(file.originalname)}`;

    const filePath = `public/upload/product/${fileName}`;
    fs.writeFileSync(filePath, file.buffer);

    data.image = fileName;
  } else {
    data.image = null;
  }

  data.idCat = parseInt(data.idCat, 10);
  data.price = parseFloat(data.price, 10);
  const product = await productModels.createProduct(data);
  return res.json(product);
};

const getListProduct = async (req, res) => {
  const product = await productModels.getProductList();
  return res.json(product);
};

const deteleProduct = async (req, res) => {
  const id = parseInt(req.params.id);
  const product = await productModels.deleteProduct(id);
  return res.json(product);
};

const getProductById = async (req, res) => {
  const id = parseInt(req.params.id);
  const product = await productModels.getProductById(id);
  return res.json(product);
};

const editProduct = async (req, res) => {
  const id = parseInt(req.params.id);
  const data = req.body;
  const imageFile = req.files;
  const err = productValidate(data, imageFile);
  if (Object.keys(err).length > 0) {
    return res.status(400).json(err);
  }

  if (imageFile.length > 0) {
    const file = imageFile[0];

    const fileName = `${Date.now()}-${Math.round(
      Math.random() * 1e9
    )}${path.extname(file.originalname)}`;

    const filePath = `public/upload/product/${fileName}`;
    fs.writeFileSync(filePath, file.buffer);

    data.image = fileName;
  } else {
    const oldImage = await productModels.getProductById(id);
    data.image = oldImage.image;
  }

  data.idCat = parseInt(data.idCat, 10);
  data.price = parseFloat(data.price, 10);
  const product = await productModels.editProduct(id, data);
  return res.json(product);
};

module.exports = {
  upload,
  createProduct,
  getListProduct,
  getProductById,
  deteleProduct,
  editProduct,
};
