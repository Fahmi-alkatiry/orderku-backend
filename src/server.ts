import express from 'express';
import http from 'http';
import cors from 'cors';
import helmet from 'helmet';
import dotenv from 'dotenv';
import routes from './routes'; 
import { errorHandler } from './middlewares/error.middleware';

// PERBAIKAN DI SINI: Import harus spesifik ke nama filenya
import { initSocket } from './socket/socketServer';
import { socketHandler } from './socket/socketHandler';

dotenv.config();

const app = express();
const server = http.createServer(app);

// 1. Inisialisasi Socket.io
const io = initSocket(server);
socketHandler(io); // Jalankan event listeners

// 2. Middlewares Global
app.use(helmet());
app.use(cors());
app.use(express.json());

// 3. Routing API
app.use('/api', routes);

// 4. Global Error Handler
app.use(errorHandler);

const PORT = process.env.PORT || 4000;

server.listen(PORT, () => {
  console.log(`🚀 Server berjalan di port ${PORT}`);
  console.log(`📡 Socket.io siap menerima koneksi`);
});