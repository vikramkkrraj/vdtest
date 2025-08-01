import express from "express";
import serverless from "serverless-http";
import cors from "cors";

const app = express();

app.use(cors());
app.use(express.json());

app.get("/api/hello", (req, res) => {
  res.json({ message: "Hello from Express API!" });
});

// app.listen(3000, ()=> {
//   console.log("server is running at port 3000")
// })
export const handler = serverless(app);
