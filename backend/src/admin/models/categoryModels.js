const { PrismaClient } = require("../../generated/client");
const prisma = new PrismaClient();

const createCategory = async (data) => {
  return await prisma.category.create({ data });
};

const getCatById = async (id) => {
  return await prisma.category.findFirst({ where: { id: id } });
};

const getCatList = async () => {
  return await prisma.category.findMany({ orderBy: { createdAt: "desc" } });
};

const editCat = async (id, data) => {
  return await prisma.category.update({ where: { id: id }, data: data });
};

const deleteCat = async (id) => {
  return await prisma.category.delete({ where: { id: id } });
};

module.exports = {
  createCategory,
  getCatById,
  getCatList,
  editCat,
  deleteCat,
};
