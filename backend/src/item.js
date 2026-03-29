import prisma from "../db.js";

export const getItem = async (req, res) => {
  const { id } = req.params;

  const item = await prisma.product.findUnique({
    where: { id: Number(id) },
  });

  res.json(item);
};