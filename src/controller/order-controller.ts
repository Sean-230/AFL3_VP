import { Request, Response, NextFunction } from "express";
import { OrderService } from "../service/order-service";

export class OrderController {
  static async create(req: Request, res: Response, next: NextFunction) {
    try {
      const request = req.body;
      const order = await OrderService.create(request);
      res.status(201).json({
        data: order,
      });
    } catch (error) {
      next(error);
    }
  }

  static async getAll(req: Request, res: Response, next: NextFunction) {
    try {
      const orders = await OrderService.getAll();
      res.status(200).json({
        data: orders,
      });
    } catch (error) {
      next(error);
    }
  }

  static async getByCustomer(req: Request, res: Response, next: NextFunction) {
    try {
      const customerId = req.params.customerId;
      const orders = await OrderService.getByCustomer(customerId);
      res.status(200).json({
        data: orders,
      });
    } catch (error) {
      next(error);
    }
  }

  static async getByRestaurant(req: Request, res: Response, next: NextFunction) {
    try {
      const restaurantId = req.params.restaurantId;
      const orders = await OrderService.getByRestaurant(restaurantId);
      res.status(200).json({
        data: orders,
      });
    } catch (error) {
      next(error);
    }
  }
}
