// server/socket/index.js  (or wherever you create the io instance)
import { Server } from "socket.io";
import http from "http";
import cors from "cors";
import express from "express";

const app  = express();
const server = http.createServer(app);

app.use(
  cors({
    origin: [
      "http://localhost:5173", // Vite dev
      "http://localhost:3000", // CRA or future prod preview
    ],
    credentials: true,
  })
);

const io = new Server(server, {
  cors: {
    origin: [
      "http://localhost:5173",
      "http://localhost:3000",
    ],
    methods: ["GET", "POST"],
    credentials: true,
  },
});

/* … your socket handlers … */

server.listen(5000, () => console.log("API & Socket listening on 5000"));
