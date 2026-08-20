import express from "express";
import { router } from "./Routers/authRouter.js";
import { errorHandler } from "./middleware/errorHandler.js";
const app = express();
import cors from "cors";
app.use(cors(
  {
    origin: 'http://localhost:5173',
    methods: ['GET', 'POST', 'PUT', 'DELETE'],
    allowedHeaders: ['Content-Type', 'Authorization'],
    credentials: true

  }
));

app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use("/api/auth", router);

app.use(errorHandler);

export default app;
