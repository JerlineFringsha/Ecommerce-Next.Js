export interface Product {
  id: number;
  name: string;
  price: string;
  desc: string;
  img: string;
  created_at: string;
}

export interface CartItem {
  id: number;
  product: Product;
  quantity: number;
  subtotal: string;
  added_at: string;
}

export interface Cart {
  id: number;
  items: CartItem[];
  total_price: string;
  total_items: number;
  created_at: string;
  updated_at: string;
}

export interface AddItemRequest {
  product_id: number;
  quantity: number;
}

export interface UpdateItemRequest {
  item_id: number;
  quantity: number;
}

export interface RemoveItemRequest {
  item_id: number;
}