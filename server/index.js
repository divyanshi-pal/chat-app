
const express = require("express");
const http = require("http");
const { Server } = require("socket.io");
const cors = require("cors");

const app = express();
app.use(cors());

const server = http.createServer(app);

const io = new Server(server, {
  cors: {
    origin: "http://localhost:3000",
    methods: ["GET", "POST"],
  },
});

io.on("connection", (socket) => {
  console.log("User connected:", socket.id);

  socket.on("join", ({ name }) => {
    socket.username = name;
    io.emit("message", {
      user: "System",
      text: `${name} joined the chat`,
    });
  });

  socket.on("sendMessage", (text) => {
    io.emit("message", {
      user: socket.username,
      text,
    });
  });

  socket.on("disconnect", () => {
    if (socket.username) {
      io.emit("message", {
        user: "System",
        text: `${socket.username} left the chat`,
      });
    }
  });
});

server.listen(5000, () => {
  console.log("Server running on port 5000");
});
