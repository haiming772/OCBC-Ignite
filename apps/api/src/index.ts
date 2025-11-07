import cors from "cors";
import express from "express";
import { parseIntent } from "./intentParser";

const app = express();
const port = process.env.PORT ?? 4000;

app.use(cors());
app.use(express.json());

/**
 * Health endpoint to confirm the service is running.
 */
app.get("/health", (_req, res) => {
  res.json({ status: "ok" });
});

/**
 * Accepts raw transcript text and returns a structured intent.
 * TODO: Replace rule-based parser with LLM integration.
 */
app.post("/intent", (req, res) => {
  const text = String(req.body?.text ?? "").trim();
  if (!text) {
    res.status(400).json({ error: "Text is required" });
    return;
  }

  const result = parseIntent(text);
  res.json(result);
});

app.use((error: unknown, _req: express.Request, res: express.Response, _next: express.NextFunction) => {
  console.error("AccessPilot API error", error);
  res.status(500).json({ error: "Unexpected server error" });
});

app.listen(port, () => {
  console.log(`AccessPilot API listening on port ${port}`);
});
