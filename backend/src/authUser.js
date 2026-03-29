import prisma from "../db.js";
import bcrypt from "bcryptjs";
import jwt from "jsonwebtoken";

// SIGNUP
export const signup = async (req, res) => {
  const { email, password, adminSecret } = req.body;

  const hashedPassword = await bcrypt.hash(password, 10);
  let role = "USER";
  
  // Professional way to handle admin creation via secret
  if (adminSecret === "METRO_ADMIN_2025") {
    role = "ADMIN";
  }

  try {
    const user = await prisma.user.create({
      data: { 
        email, 
        password: hashedPassword,
        role: role
      },
    });
    res.json({ message: "User created", user });
  } catch (err) {
    res.status(400).json({ message: "Email already exists" });
  }
};

// LOGIN
export const login = async (req, res) => {
  try {
    const { email, password } = req.body;

    const user = await prisma.user.findUnique({
      where: { email },
    });

    if (!user) return res.json({ message: "User not found" });

    const isMatch = await bcrypt.compare(password, user.password);

    if (!isMatch) return res.json({ message: "Wrong password" });

    const token = jwt.sign({ id: user.id }, process.env.JWT_SECRET);

    res.json({ message: "Login success", token, user: { email: user.email, role: user.role } });
  } catch (error) {
    console.error("Prisma Error in login:", error);
    res.status(500).json({ message: "Database connection error", error: error.message });
  }
};