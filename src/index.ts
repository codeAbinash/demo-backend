import { Hono } from "hono";
import { cors } from "hono/cors";
import entriesRouter from "./routes/entries";

const app = new Hono();

app.use("*", cors());

app.get("/", (c) => {
  return c.json({
    message: "Favorite Movies & TV Shows API",
    version: "1.0.0",
    endpoints: {
      health: "/",
      entries: "/api/entries",
      search: "/api/entries/search",
    },
  });
});

app.route("/api/entries", entriesRouter);

export default app;
