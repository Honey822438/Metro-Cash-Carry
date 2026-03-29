import prisma from "../db.js";

// Add Product
export const addProduct = async (req, res) => {
  const { name, price, category, image, stock, isActive } = req.body;

  const product = await prisma.product.create({
    data: { 
      name, 
      price: parseFloat(price), 
      category, 
      image,
      stock: parseInt(stock) || 0,
      isActive: isActive !== undefined ? isActive : true
    },
  });

  res.json(product);
};

export const updateProduct = async (req, res) => {
  const { id } = req.params;
  const { name, price, category, image, stock, isActive } = req.body;

  const product = await prisma.product.update({
    where: { id: parseInt(id) },
    data: { 
      name, 
      price: parseFloat(price), 
      category, 
      image,
      stock: parseInt(stock) || 0,
      isActive: isActive !== undefined ? isActive : true
    },
  });

  res.json(product);
};

export const deleteProduct = async (req, res) => {
  const { id } = req.params;

  // We use soft delete (isActive: false) to maintain order history integrity
  const product = await prisma.product.update({
    where: { id: parseInt(id) },
    data: { isActive: false }
  });

  res.json({ message: "Product marked as inactive", product });
};

// Get Products
export const getProducts = async (req, res) => {
  try {
    const { all } = req.query; // Admin can pass ?all=true to see inactive items
    
    const products = await prisma.product.findMany({
      where: all === 'true' ? {} : { isActive: true },
      orderBy: { id: 'asc' }
    });
    
    res.json(products);
  } catch (error) {
    console.error("Prisma Error in getProducts:", error);
    res.status(500).json({ message: "Database connection error", error: error.message });
  }
};