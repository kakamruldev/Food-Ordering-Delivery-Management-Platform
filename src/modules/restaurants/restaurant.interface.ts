export interface CreateRestaurantPayload {
  name: string;
  description?: string;
  image_url?: string;
  phone?: string;
  email: string;
  address: string;
  city?: string;
}

export interface RestaurantUpdatePayload {
  name?: string;
  description?: string;
  image_url?: string;
  phone?: string;
  email?: string;
  address?: string;
  city?: string;
}