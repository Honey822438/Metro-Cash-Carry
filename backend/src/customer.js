import prisma from "../db.js";

export const getProfile = async (req, res) => {
  const userId = req.user.id;

  const user = await prisma.user.findUnique({
    where: { id: userId },
  });

  res.json(user);
};