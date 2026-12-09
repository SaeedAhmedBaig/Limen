import cors from "cors";
import express from "express";

const app = express();
const port = Number(process.env.PORT ?? 4000);
const allowedOrigin = process.env.FRONTEND_ORIGIN ?? "http://localhost:3000";

app.use(cors({ origin: allowedOrigin }));
app.use(express.json({ limit: "16kb" }));

app.get("/health", (_request, response) => {
  response.json({ status: "ok", service: "limen-backend" });
});

app.post("/api/contact", async (request, response) => {
  const { name, email, company, message } = request.body ?? {};
  if (
    typeof name !== "string" ||
    !name.trim() ||
    typeof email !== "string" ||
    !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email) ||
    typeof message !== "string" ||
    !message.trim() ||
    (company !== undefined && typeof company !== "string")
  ) {
    response.status(400).json({ error: "Please provide a name, valid email, and message." });
    return;
  }

  const webhookUrl = process.env.CONTACT_WEBHOOK_URL;
  if (!webhookUrl) {
    response.status(503).json({ error: "The contact service is not configured yet. Please try again later." });
    return;
  }

  let upstream: Response;
  try {
    upstream = await fetch(webhookUrl, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        name: name.trim(),
        email: email.trim(),
        company: typeof company === "string" ? company.trim() : "",
        message: message.trim(),
      }),
      signal: AbortSignal.timeout(10_000),
    });
  } catch (error) {
    console.error("Contact webhook request failed:", error);
    response.status(502).json({ error: "We could not deliver your message. Please try again later." });
    return;
  }

  if (!upstream.ok) {
    console.error(`Contact webhook returned HTTP ${upstream.status}.`);
    response.status(502).json({ error: "We could not deliver your message. Please try again later." });
    return;
  }

  response.status(202).json({ status: "received" });
});

app.listen(port, () => {
  console.log(`Limen backend listening on http://localhost:${port}`);
});
