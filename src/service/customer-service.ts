import { prismaClient } from "../util/database-util";
import { ResponseError } from "../error/response-error";
import { CreateCustomerRequest, CustomerResponse, UpdateCustomerRequest } from "../model/customer-model";
import { CustomerValidation } from "../validation/customer-validation";
import { Validation } from "../validation/validation";

export class CustomerService {
  static async create(request: CreateCustomerRequest): Promise<CustomerResponse> {
    const createRequest = Validation.validate(CustomerValidation.CREATE, request) as CreateCustomerRequest;

    const customer = await prismaClient.customer.create({
      data: {
        name: createRequest.name,
        phoneNumber: createRequest.phoneNumber,
      },
    });

    return customer;
  }

  static async getAll(): Promise<CustomerResponse[]> {
    const customers = await prismaClient.customer.findMany({
      orderBy: {
        createdAt: 'desc',
      },
    });
    return customers;
  }

  static async get(customerId: string): Promise<CustomerResponse> {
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

    return customer;
  }

  static async update(customerId: string, request: UpdateCustomerRequest): Promise<CustomerResponse> {
    const id = parseInt(customerId);
    if (isNaN(id)) {
      throw new ResponseError(400, "Invalid customer ID");
    }

    const updateRequest = Validation.validate(CustomerValidation.UPDATE, request) as UpdateCustomerRequest;

    const customer = await prismaClient.customer.findUnique({
      where: { id },
    });

    if (!customer) {
      throw new ResponseError(404, "Customer not found");
    }

    const updatedCustomer = await prismaClient.customer.update({
      where: { id },
      data: updateRequest,
    });

    return updatedCustomer;
  }

  static async updateName(customerId: string, name: string): Promise<CustomerResponse> {
    const id = parseInt(customerId);
    if (isNaN(id)) {
      throw new ResponseError(400, "Invalid customer ID");
    }

    const updateRequest = Validation.validate(CustomerValidation.UPDATE_NAME, { name }) as { name: string };

    const customer = await prismaClient.customer.findUnique({
      where: { id },
    });

    if (!customer) {
      throw new ResponseError(404, "Customer not found");
    }

    const updatedCustomer = await prismaClient.customer.update({
      where: { id },
      data: { name: updateRequest.name },
    });

    return updatedCustomer;
  }

  static async updatePhone(customerId: string, phoneNumber: string): Promise<CustomerResponse> {
    const id = parseInt(customerId);
    if (isNaN(id)) {
      throw new ResponseError(400, "Invalid customer ID");
    }

    const updateRequest = Validation.validate(CustomerValidation.UPDATE_PHONE, { phoneNumber }) as { phoneNumber: string };

    const customer = await prismaClient.customer.findUnique({
      where: { id },
    });

    if (!customer) {
      throw new ResponseError(404, "Customer not found");
    }

    const updatedCustomer = await prismaClient.customer.update({
      where: { id },
      data: { phoneNumber: updateRequest.phoneNumber },
    });

    return updatedCustomer;
  }

  static async delete(customerId: string): Promise<void> {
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

    await prismaClient.customer.delete({
      where: { id },
    });
  }
}
