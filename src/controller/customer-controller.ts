import { Request, Response, NextFunction } from "express";
import { CustomerService } from "../service/customer-service";

export class CustomerController {
  static async create(req: Request, res: Response, next: NextFunction) {
    try {
      const request = req.body;
      const customer = await CustomerService.create(request);
      res.status(201).json({
        data: customer,
      });
    } catch (error) {
      next(error);
    }
  }

  static async getAll(req: Request, res: Response, next: NextFunction) {
    try {
      const customers = await CustomerService.getAll();
      res.status(200).json({
        data: customers,
      });
    } catch (error) {
      next(error);
    }
  }

  static async get(req: Request, res: Response, next: NextFunction) {
    try {
      const customerId = req.params.customerId;
      const customer = await CustomerService.get(customerId);
      res.status(200).json({
        data: customer,
      });
    } catch (error) {
      next(error);
    }
  }

  static async update(req: Request, res: Response, next: NextFunction) {
    try {
      const customerId = req.params.customerId;
      const request = req.body;
      const customer = await CustomerService.update(customerId, request);
      res.status(200).json({
        data: customer,
      });
    } catch (error) {
      next(error);
    }
  }

  static async updateName(req: Request, res: Response, next: NextFunction) {
    try {
      const customerId = req.params.customerId;
      const { name } = req.body;
      const customer = await CustomerService.updateName(customerId, name);
      res.status(200).json({
        data: customer,
      });
    } catch (error) {
      next(error);
    }
  }

  static async updatePhone(req: Request, res: Response, next: NextFunction) {
    try {
      const customerId = req.params.customerId;
      const { phoneNumber } = req.body;
      const customer = await CustomerService.updatePhone(customerId, phoneNumber);
      res.status(200).json({
        data: customer,
      });
    } catch (error) {
      next(error);
    }
  }

  static async delete(req: Request, res: Response, next: NextFunction) {
    try {
      const customerId = req.params.customerId;
      await CustomerService.delete(customerId);
      res.status(200).json({
        data: "Customer deleted successfully",
      });
    } catch (error) {
      next(error);
    }
  }
}
