const express = require("express");
const http = require("http");
const { Server } = require("socket.io");
const cors = require("cors");

const app = express();
app.use(cors());
app.use(express.json());

const server = http.createServer(app);

const io = new Server(server, {
  cors: { origin: "*" }
});

// Map username -> socketId
const users = {};

io.on("connection", (socket) => {
  console.log("User connected:", socket.id);

  // Register user
  socket.on("register", (username) => {
    users[username] = socket.id;
    console.log("Active users:", users);
  });

  // Send message to receiver only
  socket.on("sendMessage", (data) => {
    const receiverSocketId = users[data.receiver];
    if (receiverSocketId) {
      io.to(receiverSocketId).emit("receiveMessage", data);
    }
  });

  // Remove user on disconnect
  socket.on("disconnect", () => {
    for (let user in users) {
      if (users[user] === socket.id) {
        delete users[user];
      }
    }
    console.log("User disconnected:", socket.id);
  });
});

app.get("/", (req, res) => {
  res.send("WhatsApp Backend Running (No DB)");
});

const PORT = 5000;
server.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});
