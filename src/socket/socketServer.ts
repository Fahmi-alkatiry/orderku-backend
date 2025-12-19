import { Server as HttpServer } from 'http';
import { Server, Socket } from 'socket.io';

let io: Server;

export const initSocket = (httpServer: HttpServer) => {
  io = new Server(httpServer, {
    cors: {
      origin: "*", // Ganti dengan URL frontend di production
      methods: ["GET", "POST"]
    }
  });

  return io;
};

// Fungsi helper untuk mengambil instance IO di file lain (controller)
export const getIO = () => {
  if (!io) {
    throw new Error('Socket.io belum diinisialisasi!');
  }
  return io;
};