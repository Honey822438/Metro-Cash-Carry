import { PrismaClient } from '@prisma/client';
const prisma = new PrismaClient();

async function main() {
  // Clear existing data in correct order to avoid FK violations
  await prisma.cartItem.deleteMany({});
  await prisma.orderItem.deleteMany({});
  await prisma.product.deleteMany({});
  await prisma.order.deleteMany({});
  await prisma.cart.deleteMany({});

  const products = [
    { 
      name: 'Basmati Rice 5kg', 
      price: 1250, 
      category: 'Grains & Pulses',
      image: 'https://images.unsplash.com/photo-1586201375761-83865001e31c?auto=format&fit=crop&q=80&w=400',
      stock: 50
    },
    { 
      name: 'Sunflower Oil 5L', 
      price: 2100, 
      category: 'Oil & Ghee',
      image: 'https://images.unsplash.com/photo-1474979266404-7eaacabc88c5?auto=format&fit=crop&q=80&w=400',
      stock: 30
    },
    { 
      name: 'Sugar 1kg', 
      price: 150, 
      category: 'Essentials',
      image: 'https://images.unsplash.com/photo-1581441363689-1f3c3c414635?auto=format&fit=crop&q=80&w=400',
      stock: 100
    },
    { 
      name: 'Milk Pack 1L', 
      price: 280, 
      category: 'Dairy',
      image: 'https://images.unsplash.com/photo-1550583760-5868a05ec675?auto=format&fit=crop&q=80&w=400',
      stock: 0
    },
    { 
      name: 'Washing Powder 2kg', 
      price: 850, 
      category: 'Cleaning',
      image: 'https://images.unsplash.com/photo-1603807008857-ad66b70431aa?auto=format&fit=crop&q=80&w=400',
      stock: 20
    },
    { 
      name: 'Tea Dust 500g', 
      price: 650, 
      category: 'Beverages',
      image: 'https://images.unsplash.com/photo-1544787210-2213d84ad96b?auto=format&fit=crop&q=80&w=400',
      stock: 15
    },
    { 
      name: 'Biscuits Family Pack', 
      price: 350, 
      category: 'Snacks',
      image: 'https://images.unsplash.com/photo-1558961363-fa8fdf82db35?auto=format&fit=crop&q=80&w=400',
      stock: 0
    },
    { 
      name: 'Dishwash Liquid 500ml', 
      price: 220, 
      category: 'Cleaning',
      image: 'https://images.unsplash.com/photo-1584622781564-1d987f7333c1?auto=format&fit=crop&q=80&w=400',
      stock: 45
    },
  ];

  for (const p of products) {
    await prisma.product.create({
      data: p,
    });
  }
  console.log('Seeded products with categories and images');
}

main()
  .catch((e) => console.error(e))
  .finally(async () => await prisma.$disconnect());
