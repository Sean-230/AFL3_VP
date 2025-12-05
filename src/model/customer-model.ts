export interface CreateCustomerRequest {
  name: string;
  phoneNumber: string;
}

export interface UpdateCustomerRequest {
  name?: string;
  phoneNumber?: string;
}

export interface CustomerResponse {
  id: number;
  name: string;
  phoneNumber: string;
  createdAt: Date;
  updatedAt: Date;
}
