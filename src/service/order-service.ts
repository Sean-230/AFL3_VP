import { prismaClient } from "../util/database-util";
import { ResponseError } from "../error/response-error";
import { CreateOrderRequest, OrderResponse, OrderWithDetailsResponse } from "../model/order-model";
import { OrderValidation } from "../validation/order-validation";
import { Validation } from "../validation/validation";

export class OrderService {
  static async create(request: CreateOrderRequest): Promise<OrderWithDetailsResponse> {
    const createRequest = Validation.validate(OrderValidation.CREATE, request) as CreateOrderRequest;

    // Verify customer exists
    const customer = await prismaClient.customer.findUnique({
      where: { id: createRequest.customerId },
    });

    if (!customer) {
      throw new ResponseError(404, "Customer not found");
    }

    // Verify restaurant exists
    const restaurant = await prismaClient.restaurant.findUnique({
      where: { id: createRequest.restaurantId },
    });

    if (!restaurant) {
      throw new ResponseError(404, "Restaurant not found");
    }

    // Calculate ETA: 10 minutes per item + 10 minutes delivery
    const orderedAt = new Date();
    const estimatedArrivalTime = new Date(orderedAt.getTime() + (createRequest.itemCount * 10 + 10) * 60000);

    const order = await prismaClient.order.create({
      data: {
        customerId: createRequest.customerId,
        restaurantId: createRequest.restaurantId,
        itemCount: createRequest.itemCount,
        orderedAt,
        estimatedArrivalTime,
      },
      include: {
        customer: {
          select: {
            id: true,
            name: true,
            phoneNumber: true,
          },
        },
        restaurant: {
          select: {
            id: true,
            name: true,
            description: true,
          },
        },
      },
    });

    return order;
  }

  static async getAll(): Promise<OrderWithDetailsResponse[]> {
    const orders = await prismaClient.order.findMany({
      include: {
        customer: {
          select: {
            id: true,
            name: true,
            phoneNumber: true,
          },
        },
        restaurant: {
          select: {
            id: true,
            name: true,
            description: true,
          },
        },
      },
      orderBy: {
        orderedAt: 'desc',
      },
    });

    return orders;
  }

  static async getByCustomer(customerId: string): Promise<OrderWithDetailsResponse[]> {
    const id = parseInt(customerId);
    if (isNaN(id)) {
      throw new ResponseError(400, "Invalid customer ID");
    }

    const customer = await prismaClient.customer.findUnique({
      where: { id },
    });

    if (!customer) {
      throw new ResponseError(404, "Customer not found");
    }

    const orders = await prismaClient.order.findMany({
      where: { customerId: id },
      include: {
        customer: {
          select: {
            id: true,
            name: true,
            phoneNumber: true,
          },
        },
        restaurant: {
          select: {
            id: true,
            name: true,
            description: true,
          },
        },
      },
      orderBy: {
        orderedAt: 'desc',
      },
    });

    return orders;
  }

  static async getByRestaurant(restaurantId: string): Promise<OrderWithDetailsResponse[]> {
    const id = parseInt(restaurantId);
    if (isNaN(id)) {
      throw new ResponseError(400, "Invalid restaurant ID");
    }

    const restaurant = await prismaClient.restaurant.findUnique({
      where: { id },
    });

    if (!restaurant) {
      throw new ResponseError(404, "Restaurant not found");
    }

    const orders = await prismaClient.order.findMany({
      where: { restaurantId: id },
      include: {
        customer: {
          select: {
            id: true,
            name: true,
            phoneNumber: true,
          },
        },
        restaurant: {
          select: {
            id: true,
            name: true,
            description: true,
          },
        },
      },
      orderBy: {
        orderedAt: 'desc',
      },
    });

    return orders;
  }
}
