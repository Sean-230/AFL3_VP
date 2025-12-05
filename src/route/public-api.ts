import express from "express";
import { CustomerController } from "../controller/customer-controller";
import { RestaurantController } from "../controller/restaurant-controller";
import { OrderController } from "../controller/order-controller";

export const publicRouter = express.Router();

// ========== CUSTOMER ROUTES ==========
// Create new Customer
publicRouter.post("/customers", CustomerController.create);

// Display all Customers
publicRouter.get("/customers", CustomerController.getAll);

// Display Customer Info
publicRouter.get("/customers/:customerId", CustomerController.get);

// Update Customer Info
publicRouter.put("/customers/:customerId", CustomerController.update);

// Update Customer Name
publicRouter.patch("/customers/:customerId/name", CustomerController.updateName);

// Update Customer Phone Number
publicRouter.patch("/customers/:customerId/phone", CustomerController.updatePhone);

// Delete Customer
publicRouter.delete("/customers/:customerId", CustomerController.delete);


// ========== RESTAURANT ROUTES ==========
// Create new Restaurant
publicRouter.post("/restaurants", RestaurantController.create);

// Display all Restaurants
publicRouter.get("/restaurants", RestaurantController.getAll);

// Display opened/closed restaurants
publicRouter.get("/restaurants/status", RestaurantController.getByStatus);

// Display Restaurant Info
publicRouter.get("/restaurants/:restaurantId", RestaurantController.get);

// Update Restaurant Info
publicRouter.put("/restaurants/:restaurantId", RestaurantController.update);

// Update Restaurant Name
publicRouter.patch("/restaurants/:restaurantId/name", RestaurantController.updateName);

// Update Restaurant Description
publicRouter.patch("/restaurants/:restaurantId/description", RestaurantController.updateDescription);

// Update Restaurant Status (opened/closed)
publicRouter.patch("/restaurants/:restaurantId/status", RestaurantController.updateStatus);

// Delete Restaurant
publicRouter.delete("/restaurants/:restaurantId", RestaurantController.delete);


// ========== ORDER ROUTES ==========
// Create new Order
publicRouter.post("/orders", OrderController.create);

// Display all Orders
publicRouter.get("/orders", OrderController.getAll);

// Display Orders by Customer
publicRouter.get("/orders/customer/:customerId", OrderController.getByCustomer);

// Display Orders by Restaurant
publicRouter.get("/orders/restaurant/:restaurantId", OrderController.getByRestaurant);