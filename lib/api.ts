import axios, { AxiosInstance } from 'axios';
import { Product, Cart, AddItemRequest, UpdateItemRequest, RemoveItemRequest } from '@/types';

const API_BASE_URL = 'http://127.0.0.1:8000/api';

// Create axios instance with default config
export const api: AxiosInstance = axios.create({
  baseURL: API_BASE_URL,
  withCredentials: true, // Important for session cookies
  headers: {
    'Content-Type': 'application/json',
  },
});

// API functions
export const productAPI = {
  getAll: () => api.get<Product[]>('/products/'),
  getOne: (id: number) => api.get<Product>(`/products/${id}/`),
};

export const cartAPI = {
  getCurrent: () => api.get<Cart>('/carts/current/'),
  addItem: (productId: number, quantity: number = 1) => 
    api.post<Cart>('/carts/current/add_item/', { 
      product_id: productId, 
      quantity 
    } as AddItemRequest),
  updateItem: (itemId: number, quantity: number) => 
    api.post<Cart>('/carts/current/update_item/', { 
      item_id: itemId, 
      quantity 
    } as UpdateItemRequest),
  removeItem: (itemId: number) => 
    api.delete<Cart>('/carts/current/remove_item/', { 
      data: { item_id: itemId } as RemoveItemRequest 
    }),
  clear: () => api.post<Cart>('/carts/current/clear/'),
};

export default API_BASE_URL;