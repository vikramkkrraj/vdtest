import express from "express";
import cors from "cors";
import dotenv from "dotenv/config";
import { connectDB } from "./db.js";

const app = express();


app.use(express.json());
app.use(cors());

const loggerMiddleware = (req, res, next) => {
  // Wait until response is finished to log status code
  res.on("finish", () => {
    const status = res.statusCode; // capturing response status code
    const method = req.method;
    const url = req.url;

    console.log(`[${new Date().toISOString()}] ${method} ${url} -> ${status}`);
  });

  next(); // move to next middleware or route
};

app.get("/", loggerMiddleware, (req, res) => {
  res.status(200).send({ message: "Hello There how are you" });
});

app.get("/error", loggerMiddleware, (req, res) => {
  res.status(500).send("Internal Server Error");
});

connectDB().then(() => {
  app.listen(process.env.PORT, () => {
    console.log(`Server in listening at ${process.env.PORT}`);
  });
});
