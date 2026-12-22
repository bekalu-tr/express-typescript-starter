import express from "express";
import helmet from "helmet";
import morgan from "morgan";
import cors from "cors";
const app = express();

app.use(helmet());
app.use(morgan("dev"));
app.use(
  cors({
    origin: "http://localhost:5173",
    credentials: true,
  }),
);
app.use(express.json());
// check
app.get("/", (req, res) => {
  res.json({
    message: "Express API is running!",
  });
});
// health
app.get("/health", (req, res) => {
  res.json({
    status: "OK",
  });
});

export default app;
