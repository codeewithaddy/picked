module.exports = (io) => {
  io.on('connection', (socket) => {
    console.log('User connected to socket:', socket.id);

    socket.on('duel:join', ({ roomCode, userId }) => {
      socket.join(roomCode);
      console.log(`User ${userId} joined room ${roomCode}`);
    });

    socket.on('disconnect', () => {
      console.log('User disconnected:', socket.id);
    });
  });
};
