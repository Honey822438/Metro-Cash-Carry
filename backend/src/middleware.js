import jwt from "jsonwebtoken";
import prisma from "../db.js";

export const authMiddleware = (req, res, next) => {
  const token = req.headers.authorization;

  if (!token) return res.status(401).json({ message: "No token provided" });

  try {
    const decoded = jwt.verify(token, process.env.JWT_SECRET);
    req.user = decoded;
    next();
  } catch (err) {
    res.status(401).json({ message: "Invalid token" });
  }
};

export const adminMiddleware = async (req, res, next) => {
  if (!req.user) return res.status(401).json({ message: "Not authenticated" });

  try {
    const user = await prisma.user.findUnique({
      where: { id: req.user.id }
    });

    if (user && user.role === "ADMIN") {
      next();
    } else {
      res.status(403).json({ message: "Access denied: Admin only" });
    }
  } catch (error) {
    console.error("Prisma Error in adminMiddleware:", error);
    res.status(500).json({ message: "Database connection error", error: error.message });
  }
};
