import { prismaClient } from "../util/database-util";
import { ResponseError } from "../error/response-error";
import { CreateRestaurantRequest, RestaurantResponse, UpdateRestaurantRequest } from "../model/restaurant-model";
import { RestaurantValidation } from "../validation/restaurant-validation";
import { Validation } from "../validation/validation";

export class RestaurantService {
  static async create(request: CreateRestaurantRequest): Promise<RestaurantResponse> {
    const createRequest = Validation.validate(RestaurantValidation.CREATE, request) as CreateRestaurantRequest;

    const restaurant = await prismaClient.restaurant.create({
      data: {
        name: createRequest.name,
        description: createRequest.description,
        isOpen: createRequest.isOpen ?? true,
      },
    });

    return restaurant;
  }

  static async get(restaurantId: string): Promise<RestaurantResponse> {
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

    return restaurant;
  }

  static async getAll(): Promise<RestaurantResponse[]> {
    const restaurants = await prismaClient.restaurant.findMany();
    return restaurants;
  }

  static async getByStatus(isOpen: boolean): Promise<RestaurantResponse[]> {
    const restaurants = await prismaClient.restaurant.findMany({
      where: { isOpen },
    });
    return restaurants;
  }

  static async update(restaurantId: string, request: UpdateRestaurantRequest): Promise<RestaurantResponse> {
    const id = parseInt(restaurantId);
    if (isNaN(id)) {
      throw new ResponseError(400, "Invalid restaurant ID");
    }

    const updateRequest = Validation.validate(RestaurantValidation.UPDATE, request) as UpdateRestaurantRequest;

    const restaurant = await prismaClient.restaurant.findUnique({
      where: { id },
    });

    if (!restaurant) {
      throw new ResponseError(404, "Restaurant not found");
    }

    const updatedRestaurant = await prismaClient.restaurant.update({
      where: { id },
      data: updateRequest,
    });

    return updatedRestaurant;
  }

  static async updateName(restaurantId: string, name: string): Promise<RestaurantResponse> {
    const id = parseInt(restaurantId);
    if (isNaN(id)) {
      throw new ResponseError(400, "Invalid restaurant ID");
    }

    const updateRequest = Validation.validate(RestaurantValidation.UPDATE_NAME, { name }) as { name: string };

    const restaurant = await prismaClient.restaurant.findUnique({
      where: { id },
    });

    if (!restaurant) {
      throw new ResponseError(404, "Restaurant not found");
    }

    const updatedRestaurant = await prismaClient.restaurant.update({
      where: { id },
      data: { name: updateRequest.name },
    });

    return updatedRestaurant;
  }

  static async updateDescription(restaurantId: string, description?: string): Promise<RestaurantResponse> {
    const id = parseInt(restaurantId);
    if (isNaN(id)) {
      throw new ResponseError(400, "Invalid restaurant ID");
    }

    const updateRequest = Validation.validate(RestaurantValidation.UPDATE_DESCRIPTION, { description }) as { description?: string };

    const restaurant = await prismaClient.restaurant.findUnique({
      where: { id },
    });

    if (!restaurant) {
      throw new ResponseError(404, "Restaurant not found");
    }

    const updatedRestaurant = await prismaClient.restaurant.update({
      where: { id },
      data: { description: updateRequest.description },
    });

    return updatedRestaurant;
  }

  static async updateStatus(restaurantId: string, isOpen: boolean): Promise<RestaurantResponse> {
    const id = parseInt(restaurantId);
    if (isNaN(id)) {
      throw new ResponseError(400, "Invalid restaurant ID");
    }

    const updateRequest = Validation.validate(RestaurantValidation.UPDATE_STATUS, { isOpen }) as { isOpen: boolean };

    const restaurant = await prismaClient.restaurant.findUnique({
      where: { id },
    });

    if (!restaurant) {
      throw new ResponseError(404, "Restaurant not found");
    }

    const updatedRestaurant = await prismaClient.restaurant.update({
      where: { id },
      data: { isOpen: updateRequest.isOpen },
    });

    return updatedRestaurant;
  }

  static async delete(restaurantId: string): Promise<void> {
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

    await prismaClient.restaurant.delete({
      where: { id },
    });
  }
}
