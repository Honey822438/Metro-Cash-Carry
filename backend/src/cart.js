import prisma from "../db.js";

export const addToCart = async (req, res) => {
  try {
    const { productId, quantity } = req.body;
    const userId = req.user.id;

    // Check product stock
    const product = await prisma.product.findUnique({
      where: { id: productId },
    });

    if (!product) return res.status(404).json({ message: "Product not found" });
    if (product.stock <= 0) return res.status(400).json({ message: "Product is out of stock" });

    // find or create cart
    let cart = await prisma.cart.findUnique({
      where: { userId },
    });

    if (!cart) {
      cart = await prisma.cart.create({
        data: { userId },
      });
    }

    // Check if item already exists in cart
    const existingItem = await prisma.cartItem.findFirst({
      where: {
        cartId: cart.id,
        productId,
      },
    });

    if (existingItem) {
      const updatedItem = await prisma.cartItem.update({
        where: { id: existingItem.id },
        data: { quantity: existingItem.quantity + (quantity || 1) },
      });
      return res.json(updatedItem);
    }

    const item = await prisma.cartItem.create({
      data: {
        cartId: cart.id,
        productId,
        quantity: quantity || 1,
      },
    });

    res.json(item);
  } catch (error) {
    console.error("Prisma Error in addToCart:", error);
    res.status(500).json({ message: "Database connection error", error: error.message });
  }
};

export const updateCartItem = async (req, res) => {
  try {
    const { cartItemId, quantity } = req.body;

    if (quantity <= 0) {
      await prisma.cartItem.delete({
        where: { id: cartItemId },
      });
      return res.json({ message: "Item removed" });
    }

    const updatedItem = await prisma.cartItem.update({
      where: { id: cartItemId },
      data: { quantity },
    });

    res.json(updatedItem);
  } catch (error) {
    console.error("Prisma Error in updateCartItem:", error);
    res.status(500).json({ message: "Database connection error", error: error.message });
  }
};

export const removeFromCart = async (req, res) => {
  try {
    const { cartItemId } = req.params;

    await prisma.cartItem.delete({
      where: { id: parseInt(cartItemId) },
    });

    res.json({ message: "Item removed from cart" });
  } catch (error) {
    console.error("Prisma Error in removeFromCart:", error);
    res.status(500).json({ message: "Database connection error", error: error.message });
  }
};

export const getCart = async (req, res) => {
  try {
    const userId = req.user.id;

    const cart = await prisma.cart.findUnique({
      where: { userId },
      include: {
        items: {
          include: {
            product: true,
          },
        },
      },
    });

    res.json(cart || { items: [] });
  } catch (error) {
    console.error("Prisma Error in getCart:", error);
    res.status(500).json({ message: "Database connection error", error: error.message });
  }
};