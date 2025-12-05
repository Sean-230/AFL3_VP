import express from "express";
import { PORT } from "./util/env-util";
import { publicRouter } from "./route/public-api";
import { errorMiddleware } from "./middleware/error-middleware";

export const app = express();

// Middleware
app.use(express.json());

// Welcome route
app.get("/", (req, res) => {
  res.json({
    message: "Restaurant Order Management API",
    version: "1.0.0",
    endpoints: {
      customers: "/api/customers",
      restaurants: "/api/restaurants",
      orders: "/api/orders"
    }
  });
});

// Routes
app.use("/api", publicRouter);

// Error handling middleware (must be last)
app.use(errorMiddleware);

// Start server
const port = PORT || 3000;
app.listen(port, () => {
  console.log(`Server is running on http://localhost:${port}`);
});
