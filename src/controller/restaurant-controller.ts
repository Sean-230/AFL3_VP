import { Request, Response, NextFunction } from "express";
import { RestaurantService } from "../service/restaurant-service";

export class RestaurantController {
  static async create(req: Request, res: Response, next: NextFunction) {
    try {
      const request = req.body;
      const restaurant = await RestaurantService.create(request);
      res.status(201).json({
        data: restaurant,
      });
    } catch (error) {
      next(error);
    }
  }

  static async get(req: Request, res: Response, next: NextFunction) {
    try {
      const restaurantId = req.params.restaurantId;
      const restaurant = await RestaurantService.get(restaurantId);
      res.status(200).json({
        data: restaurant,
      });
    } catch (error) {
      next(error);
    }
  }

  static async getAll(req: Request, res: Response, next: NextFunction) {
    try {
      const restaurants = await RestaurantService.getAll();
      res.status(200).json({
        data: restaurants,
      });
    } catch (error) {
      next(error);
    }
  }

  static async getByStatus(req: Request, res: Response, next: NextFunction) {
    try {
      const isOpen = req.query.isOpen === "true";
      const restaurants = await RestaurantService.getByStatus(isOpen);
      res.status(200).json({
        data: restaurants,
      });
    } catch (error) {
      next(error);
    }
  }

  static async update(req: Request, res: Response, next: NextFunction) {
    try {
      const restaurantId = req.params.restaurantId;
      const request = req.body;
      const restaurant = await RestaurantService.update(restaurantId, request);
      res.status(200).json({
        data: restaurant,
      });
    } catch (error) {
      next(error);
    }
  }

  static async updateName(req: Request, res: Response, next: NextFunction) {
    try {
      const restaurantId = req.params.restaurantId;
      const { name } = req.body;
      const restaurant = await RestaurantService.updateName(restaurantId, name);
      res.status(200).json({
        data: restaurant,
      });
    } catch (error) {
      next(error);
    }
  }

  static async updateDescription(req: Request, res: Response, next: NextFunction) {
    try {
      const restaurantId = req.params.restaurantId;
      const { description } = req.body;
      const restaurant = await RestaurantService.updateDescription(restaurantId, description);
      res.status(200).json({
        data: restaurant,
      });
    } catch (error) {
      next(error);
    }
  }

  static async updateStatus(req: Request, res: Response, next: NextFunction) {
    try {
      const restaurantId = req.params.restaurantId;
      const { isOpen } = req.body;
      const restaurant = await RestaurantService.updateStatus(restaurantId, isOpen);
      res.status(200).json({
        data: restaurant,
      });
    } catch (error) {
      next(error);
    }
  }

  static async delete(req: Request, res: Response, next: NextFunction) {
    try {
      const restaurantId = req.params.restaurantId;
      await RestaurantService.delete(restaurantId);
      res.status(200).json({
        data: "Restaurant deleted successfully",
      });
    } catch (error) {
      next(error);
    }
  }
}
