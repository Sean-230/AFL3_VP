export interface CreateOrderRequest {
  customerId: number;
  restaurantId: number;
  itemCount: number;
}

export interface OrderResponse {
  id: number;
  customerId: number;
  restaurantId: number;
  itemCount: number;
  orderedAt: Date;
  estimatedArrivalTime: Date;
  createdAt: Date;
  updatedAt: Date;
}

export interface OrderWithDetailsResponse extends OrderResponse {
  customer: {
    id: number;
    name: string;
    phoneNumber: string;
  };
  restaurant: {
    id: number;
    name: string;
    description: string | null;
  };
}
