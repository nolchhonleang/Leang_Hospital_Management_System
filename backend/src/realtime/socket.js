import { Server } from "socket.io";

let io;

export function initSocket(server, corsOrigin) {
  io = new Server(server, {
    cors: {
      origin: corsOrigin,
      methods: ["GET", "POST"]
    }
  });

  io.on("connection", (socket) => {
    socket.on("queue:subscribe", (department) => {
      socket.join(`queue:${department}`);
    });

    socket.on("disconnect", () => {});
  });

  return io;
}

export function getIo() {
  return io;
}
