const express = require("express");
const http = require("http");
const cors = require("cors");
const { Server } = require("socket.io");
require("dotenv").config();

const app = express();

const server = http.createServer(app);

const io = new Server(server, {
  cors: {
    origin: "http://localhost:5173",
    methods: ["GET", "POST"],
  },
});

app.use(cors());
app.use(express.json());

io.on("connection", (socket) => {
  console.log("User connected:", socket.id);

  // SEND DEMO FEEDS
  setTimeout(() => {
    socket.emit("newFeed", {
      title: "Welcome Session",
      message: "Realtime coaching feed working successfully",
      createdAt: new Date(),
    });
  }, 1000);

  setTimeout(() => {
    socket.emit("newFeed", {
      title: "Live Coaching Session",
      message: "Students joined the realtime mentoring room",
      createdAt: new Date(),
    });
  }, 3000);

  setTimeout(() => {
    socket.emit("newFeed", {
      title: "Mentorship Started",
      message: "Frontend development live session has started",
      createdAt: new Date(),
    });
  }, 5000);

  socket.on("disconnect", () => {
    console.log("User disconnected:", socket.id);
  });
});

app.get("/", (req, res) => {
  res.send("Backend server running");
});

const PORT = process.env.PORT || 5000;

server.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});