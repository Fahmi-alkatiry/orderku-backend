import { prisma } from '../utils/prisma';
import { AppError } from '../utils/AppError';

// 1. Get Menu Public (Untuk Pelanggan)
export const getMenuBySlug = async (slug: string) => {
  const restaurant = await prisma.restaurant.findUnique({
    where: { slug },
    include: {
      products: {
        where: { isAvailable: true }
      }
    }
  });

  if (!restaurant) throw new AppError('Restoran tidak ditemukan', 404);

  return {
    restaurantId: restaurant.id,
    restaurantName: restaurant.name,
    restaurantLogo: restaurant.logoUrl,
    products: restaurant.products
  };
};

// 2. Get All Products (Untuk Admin)
export const getAllProducts = async (restaurantId: number) => {
  return await prisma.product.findMany({
    where: { restaurantId },
    orderBy: { createdAt: 'desc' }
  });
};

// 3. Create Product (PERBAIKAN DISINI)
export const createProduct = async (data: any) => {
  return await prisma.product.create({
    data: {
      restaurantId: data.restaurantId,
      name: data.name,
      price: data.price,
      category: data.category,
      image: data.image,
      description: data.description,
      isAvailable: true,
      addons: data.addons ?? [] // Simpan addons (default array kosong)
    }
  });
};

// 4. Update Product (PERBAIKAN DISINI)
export const updateProduct = async (id: number, data: any, restaurantId: number) => {
  const product = await prisma.product.findFirst({ where: { id, restaurantId } });
  if (!product) throw new AppError('Produk tidak ditemukan', 404);

  return await prisma.product.update({
    where: { id },
    data: {
      name: data.name,
      price: data.price,
      category: data.category,
      image: data.image,
      description: data.description,
      isAvailable: data.isAvailable,
      addons: data.addons ?? [] // Update addons
    }
  });
};

// 5. Delete Product
export const deleteProduct = async (id: number, restaurantId: number) => {
  const product = await prisma.product.findFirst({ where: { id, restaurantId } });
  if (!product) throw new AppError('Produk tidak ditemukan', 404);

  return await prisma.product.delete({ where: { id } });
};