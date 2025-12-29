const categoryModel = require("../models/categoryModels");
const categoryValidate = require("../validations/categoryValidate");

const createCategory = async (req, res) => {
  const data = req.body;
  const err = categoryValidate(data);
  if (Object.keys(err).length > 0) {
    return res.status(400).json(err);
  }
  const cat = await categoryModel.createCategory(data);
  return res.json(cat);
};

const getCatById = async (req, res) => {
  const id = parseInt(req.params.id);
  const cat = await categoryModel.getCatById(id);
  return res.json(cat);
};

const getCatList = async (req, res) => {
  const cat = await categoryModel.getCatList();
  return res.json(cat);
};

const editCat = async (req, res) => {
  const id = parseInt(req.params.id);
  const data = req.body;
  const cat = await categoryModel.editCat(id, data);
  return res.json(cat);
};

const deleteCat = async (req, res) => {
  const id = parseInt(req.params.id);
  const cat = await categoryModel.deleteCat(id);
  return res.json(cat);
};

module.exports = {
  createCategory,
  getCatById,
  getCatList,
  editCat,
  deleteCat,
};
