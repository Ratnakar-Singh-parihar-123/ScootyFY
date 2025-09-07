// src/hooks/useSocket.js
import { useEffect, useState } from "react";
import { io } from "socket.io-client";
import { useAuth } from "../context/AuthContext";

export const useSocket = () => {
  const [socket, setSocket] = useState(null);
  const { token, isAuthenticated } = useAuth();

  useEffect(() => {
    if (isAuthenticated && token) {
      /* 1️⃣  use import.meta.env instead of process.env */
      const url = import.meta.env.VITE_SERVER_URL || "http://localhost:5000";

      const newSocket = io(url, { auth: { token } });

      newSocket.on("connect",    () => console.log("🔗 socket connected"));
      newSocket.on("disconnect", () => console.log("🔌 socket disconnected"));

      setSocket(newSocket);
      return () => newSocket.close();
    }

    /* clean up when user logs out */
    if (socket) {
      socket.close();
      setSocket(null);
    }
  }, [isAuthenticated, token]);

  return socket;
};
