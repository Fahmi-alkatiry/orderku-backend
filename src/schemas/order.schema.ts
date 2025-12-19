import { z } from 'zod';

export const createOrderSchema = z.object({
  body: z.object({
    restaurantId: z.number(),
    tableNumber: z.string(),
    customerName: z.string().min(1, "Nama pelanggan wajib diisi"),
    items: z.array(z.object({
      productId: z.number(),
      quantity: z.number().min(1)
    })).min(1, "Pesanan tidak boleh kosong")
  })
});