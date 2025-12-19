import { prisma } from '../utils/prisma';
import { AppError } from '../utils/AppError';

export const createOrder = async (data: any) => {
  return await prisma.$transaction(async (tx) => {
    let totalAmount = 0;
    const orderItemsData = [];

    // 1. Loop items untuk validasi & hitung harga
    for (const item of data.items) {
      const product = await tx.product.findUnique({ where: { id: item.productId } });
      
      if (!product) throw new AppError(`Produk ID ${item.productId} tidak ditemukan`, 404);
      if (product.restaurantId !== data.restaurantId) throw new AppError('Produk tidak milik restoran ini', 400);

      // Hitung harga Addons
      let addonsPrice = 0;
      if (item.addons && Array.isArray(item.addons)) {
        addonsPrice = item.addons.reduce((sum: number, addon: any) => sum + Number(addon.price), 0);
      }

      // Harga Satuan = Harga Dasar + Harga Addons
      const basePrice = Number(product.price);
      const fixPrice = basePrice + addonsPrice;
      const subtotal = fixPrice * item.quantity;
      
      totalAmount += subtotal;

      orderItemsData.push({
        productId: item.productId,
        quantity: item.quantity,
        price: fixPrice, // Simpan harga fix (sudah + addon)
        subtotal: subtotal,
        addons: item.addons // Simpan data addon ke DB
      });
    }

    // 2. Buat Order Header + Items sekaligus
    const order = await tx.order.create({
      data: {
        restaurantId: data.restaurantId,  // <--- WAJIB ADA
        tableNumber: data.tableNumber,    // <--- WAJIB ADA (YANG TADINYA MISSING)
        customerName: data.customerName,  // <--- WAJIB ADA
        totalAmount: totalAmount,
        status: 'PENDING',
        items: {
          create: orderItemsData
        }
      },
      include: { 
        items: { include: { product: true } } 
      }
    });

    return order;
  });
};

export const getOrdersByRestaurant = async (restaurantId: number) => {
  return await prisma.order.findMany({
    where: { restaurantId },
    include: { items: { include: { product: true } } },
    orderBy: { createdAt: 'desc' }
  });
};

export const getOrderById = async (id: number) => {
  const order = await prisma.order.findUnique({
    where: { id },
    include: { items: { include: { product: true } } }
  });
  
  if (!order) throw new AppError('Pesanan tidak ditemukan', 404);
  return order;
};

export const updateOrderStatus = async (orderId: number, status: any, restaurantId: number) => {
  const order = await prisma.order.findFirst({ where: { id: orderId, restaurantId } });
  if (!order) throw new AppError('Order tidak ditemukan', 404);

  return await prisma.order.update({
    where: { id: orderId },
    data: { status }
  });
};

export const deleteOrder = async (orderId: number, restaurantId: number) => {
  const order = await prisma.order.findFirst({ where: { id: orderId, restaurantId } });
  if (!order) throw new AppError('Order tidak ditemukan atau bukan milik Anda', 404);

  return await prisma.order.delete({
    where: { id: orderId }
  });
};