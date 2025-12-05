export interface CreateRestaurantRequest {
  name: string;
  description?: string;
  isOpen?: boolean;
}

export interface UpdateRestaurantRequest {
  name?: string;
  description?: string;
  isOpen?: boolean;
}

export interface RestaurantResponse {
  id: number;
  name: string;
  description: string | null;
  isOpen: boolean;
  createdAt: Date;
  updatedAt: Date;
}
