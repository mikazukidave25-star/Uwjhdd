import "dotenv/config";
import { BotClient } from "@/bot.js";

// Minimal HTTP server so a Render Web Service can bind to a port and pass health
// checks. Render only injects PORT for Web Services (not Background Workers), so
// this only activates when deployed that way - it's a no-op for local use.
if (process.env.PORT) {
    const http = await import("node:http");
    http.createServer((_req, res) => {
        res.writeHead(200, { "Content-Type": "text/plain" });
        res.end("OK - bot is running");
    }).listen(process.env.PORT);
}

const client = new BotClient();

client.start();