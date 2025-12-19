import { Server, Socket } from 'socket.io';

export const socketHandler = (io: Server) => {
  io.on('connection', (socket: Socket) => {
    console.log('Client connected:', socket.id);

    // Kasir join room khusus restorannya
    // Frontend emit: socket.emit('join_dashboard', 123)
    socket.on('join_dashboard', (restaurantId) => {
      const roomName = `resto_${restaurantId}`;
      socket.join(roomName);
      console.log(`Socket ${socket.id} joined room: ${roomName}`);
    });

    socket.on('disconnect', () => {
      console.log('Client disconnected:', socket.id);
    });
  });
};