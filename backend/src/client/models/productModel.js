const { PrismaClient } = require("../../generated/client");
const prisma = new PrismaClient();

const getProductById = async (id) => {
  return await prisma.product.findFirst({ where: { id: id } });
};

const getProductList = async () => {
  return await prisma.product.findMany({ orderBy: { createdAt: "desc" } });
};

const searchProduct = async (keyword) => {
  return await prisma.product.findMany({
    where: { name: { contains: keyword } },
    take: 9,
  });
};

module.exports = {
  getProductById,
  getProductList,
  searchProduct,
};
