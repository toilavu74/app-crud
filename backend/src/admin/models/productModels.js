const { PrismaClient } = require("../../generated/client");
const prisma = new PrismaClient();

const createProduct = async (data) => {
  return await prisma.product.create({ data });
};

const getProductById = async (id) => {
  return await prisma.product.findFirst({ where: { id: id } });
};

const getProductList = async () => {
  return await prisma.product.findMany({ orderBy: { createdAt: "desc" } });
};

const editProduct = async (id, data) => {
  return await prisma.product.update({ where: { id: id }, data: data });
};

const deleteProduct = async (id) => {
  return await prisma.product.delete({ where: { id: id } });
};

module.exports = {
  createProduct,
  getProductById,
  getProductList,
  editProduct,
  deleteProduct,
};
