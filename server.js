import express from "express";
import dotenv from "dotenv";
dotenv.config();
import {
  ReasonPhrases,
  StatusCodes,
  getReasonPhrase,
  getStatusCode,
} from "http-status-codes";
import { ratelimiter } from "./ratelimiter.js";

const app = express();
app.use(ratelimiter);

// Consider req.ip behind a proxy
// If you deploy behind Nginx, Render, Railway, or another reverse proxy, Express may not report the real client IP unless you trust the proxy.
// In your Express app:
app.set("trust proxy", 1);

const PORT = process.env.PORT || 5000;

app.get("/", (req, res) => {
  console.log("Server is running");
  res.status(StatusCodes.OK).send(ReasonPhrases.OK);
});

app.listen(PORT, () => {
  console.log(`Server is running on PORT ${PORT}`);
});
