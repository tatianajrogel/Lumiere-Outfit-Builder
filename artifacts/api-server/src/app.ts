import express, { type Express } from "express";
import cors from "cors";
import pinoHttp from "pino-http";
import router from "./routes";
import { logger } from "./lib/logger";
import path from "path";
import { fileURLToPath } from "url";

const app: Express = express();

app.use(
  pinoHttp({
    logger,
    serializers: {
      req(req) {
        return {
          id: req.id,
          method: req.method,
          url: req.url?.split("?")[0],
        };
      },
      res(res) {
        return {
          statusCode: res.statusCode,
        };
      },
    },
  }),
);
app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// Resolve path to frontend build directory
const __dirname = path.dirname(fileURLToPath(import.meta.url));
const frontendDist = path.join(__dirname, "..", "..", "lumiere", "dist", "public");

// Serve static frontend files
app.use(express.static(frontendDist));

app.use("/api", router);

// Return 404 for unknown API routes
app.use("/api/*path", (_req, res) => {
  res.status(404).json({ error: "Not found" });
});

// SPA fallback: serve index.html for all other GET requests
app.get("*path", (_req, res) => {
  res.sendFile(path.join(frontendDist, "index.html"));
});

export default app;
