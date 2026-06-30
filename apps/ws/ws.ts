import { WebSocketServer } from "ws";
import { prismaclient } from "@repo/db/index.ts";

const wss = new WebSocketServer({ port: 8081 });

wss.on("connection", (ws) => {
  console.log("client connected");

  ws.on("message", async (message) => {
    try {
      const user = await prismaclient.user.create({
        data: {
          username: Math.random().toString(),
          password: Math.random().toString(),
        },
      });
      ws.send(JSON.stringify(user));
    } catch (err) {
      console.error(err);
      ws.send(JSON.stringify({ error: "Failed to create user" }));
    }
  });

  ws.on("close", () => {
    console.log("client disconnected");
  });
});

console.log("WebSocket server running on port 8081");