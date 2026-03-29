import prisma from "../db.js";

export const placeOrder = async (req, res) => {
  const userId = req.user.id;
  const { total, paymentMethod, phoneNumber, cardNumber } = req.body;

  const cart = await prisma.cart.findUnique({
    where: { userId },
    include: { 
      items: {
        include: { product: true }
      } 
    },
  });

  if (!cart || cart.items.length === 0) return res.status(400).json({ message: "Cart is empty" });

  // Create the order and its items in a transaction
  try {
    const order = await prisma.$transaction(async (tx) => {
      // Check stock for all items
      for (const item of cart.items) {
        const product = await tx.product.findUnique({
          where: { id: item.productId }
        });

        if (!product || product.stock < item.quantity) {
          throw new Error(`Insufficient stock for product: ${item.product.name}`);
        }

        // Decrement stock
        await tx.product.update({
          where: { id: item.productId },
          data: { stock: { decrement: item.quantity } }
        });
      }

      const finalTotal = total || cart.items.reduce((sum, item) => sum + item.product.price * item.quantity, 0);

      const newOrder = await tx.order.create({
        data: {
          userId,
          total: finalTotal,
          items: {
            create: cart.items.map(item => ({
              productId: item.productId,
              quantity: item.quantity,
              price: item.product.price
            }))
          },
          payment: {
            create: {
              method: paymentMethod || "COD",
              amount: finalTotal,
              phoneNumber: phoneNumber || null,
              cardNumber: cardNumber ? `**** **** **** ${cardNumber.slice(-4)}` : null,
              status: paymentMethod === "CARD" ? "COMPLETED" : "PENDING"
            }
          }
        }
      });

      // Clear the cart
      await tx.cartItem.deleteMany({
        where: { cartId: cart.id }
      });

      return newOrder;
    });

    res.json({ message: "Order placed successfully", order });
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
};

export const getOrders = async (req, res) => {
  try {
    const userId = req.user.id;

    const orders = await prisma.order.findMany({
      where: { userId },
      include: {
        items: {
          include: { product: true }
        },
        payment: true
      },
      orderBy: {
        id: 'desc'
      }
    });

    res.json(orders);
  } catch (error) {
    console.error("Prisma Error in getOrders:", error);
    res.status(500).json({ message: "Database connection error", error: error.message });
  }
};

export const getAllOrders = async (req, res) => {
  try {
    const orders = await prisma.order.findMany({
      include: {
        user: {
          select: {
            email: true
          }
        },
        items: {
          include: { product: true }
        },
        payment: true
      },
      orderBy: {
        id: 'desc'
      }
    });

    res.json(orders);
  } catch (error) {
    console.error("Prisma Error in getAllOrders:", error);
    res.status(500).json({ message: "Database connection error", error: error.message });
  }
};