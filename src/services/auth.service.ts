import bcrypt from 'bcrypt';
import jwt from 'jsonwebtoken';
import { prisma } from '../utils/prisma';
import { AppError } from '../utils/AppError';

export const registerRestaurant = async (data: any) => {
  // 1. Cek duplikasi
  const existing = await prisma.restaurant.findFirst({
    where: { OR: [{ email: data.email }, { slug: data.slug }] }
  });

  if (existing) throw new AppError('Email atau Slug Restoran sudah terdaftar', 400);

  // 2. Hash password
  const hashedPassword = await bcrypt.hash(data.password, 10);

  // 3. Simpan ke DB
  const restaurant = await prisma.restaurant.create({
    data: {
      name: data.name,
      slug: data.slug,
      email: data.email,
      password: hashedPassword,
    },
    select: { id: true, name: true, slug: true, email: true } // Jangan return password
  });

  return restaurant;
};

export const loginRestaurant = async (data: any) => {
  const restaurant = await prisma.restaurant.findUnique({ where: { email: data.email } });
  
  if (!restaurant || !(await bcrypt.compare(data.password, restaurant.password))) {
    throw new AppError('Email atau password salah', 401);
  }

  // Buat Token JWT
  const token = jwt.sign(
    { restaurantId: restaurant.id, email: restaurant.email },
    process.env.JWT_SECRET || 'secret',
    { expiresIn: '1d' }
  );

  return { 
    token, 
    restaurant: { id: restaurant.id, name: restaurant.name, slug: restaurant.slug } 
  };
};


export const getRestaurantProfile = async (id: number) => {
  const restaurant = await prisma.restaurant.findUnique({
    where: { id },
    select: {
      id: true,
      name: true,
      slug: true,
      email: true,
      address: true,
      logoUrl: true,
      createdAt: true
    }
  });
  if (!restaurant) throw new AppError('Restoran tidak ditemukan', 404);
  return restaurant;
};

export const updateRestaurantProfile = async (id: number, data: any) => {
  return await prisma.restaurant.update({
    where: { id },
    data: {
      name: data.name,
      address: data.address,
      logoUrl: data.logoUrl,
      // Slug dan Email biasanya tidak diizinkan ganti sembarangan karena menyangkut URL/Login
    },
    select: { id: true, name: true, slug: true, email: true, address: true, logoUrl: true }
  });
};