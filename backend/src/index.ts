import "express-async-errors";
import express from "express";
import cors from "cors";
import helmet from "helmet";

import { env } from "./config/env";
import { apiRouter } from "./routes";
import { errorHandler } from "./middlewares/error.middleware";
import { notFoundHandler } from "./middlewares/notFound.middleware";

const app = express();

// Global Middlewares
app.use(helmet());
app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// API Routes
app.use("/api", apiRouter);

// Catch-all route for defined API paths that don't exist
app.all("*", notFoundHandler);

// Global Error Handler (must be the last middleware)
app.use(errorHandler);

app.listen(env.PORT, () => {
  console.log(`🚀 Server started on port ${env.PORT} in ${env.NODE_ENV} mode.`);
  console.log(`📡 API is running at http://localhost:${env.PORT}/api`);
});
