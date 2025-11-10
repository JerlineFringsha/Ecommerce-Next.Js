'use client';

import { X, Plus, Minus, Trash2, ShoppingCart } from 'lucide-react';
import { Cart as CartType } from '@/types';

interface CartProps {
  cart: CartType | null;
  onUpdateItem: (itemId: number, quantity: number) => void;
  onRemoveItem: (itemId: number) => void;
  onClear: () => void;
  onClose: () => void;
}

export default function Cart({ 
  cart, 
  onUpdateItem, 
  onRemoveItem, 
  onClear, 
  onClose 
}: CartProps) {
  if (!cart || !cart.items || cart.items.length === 0) {
    return (
      <div className="fixed right-0 top-0 h-full w-full max-w-md bg-white shadow-xl z-50">
        <div className="p-6">
          <div className="flex justify-between items-center mb-6">
            <h2 className="text-2xl font-bold text-gray-900">Shopping Cart</h2>
            <button
              onClick={onClose}
              className="p-2  bg-gray-500 hover:bg-gray-900 rounded-full transition"
              aria-label="Close cart"
            >
              <X size={24} />
            </button>
          </div>
          <div className="text-center py-12">
            <ShoppingCart size={64} className="mx-auto text-gray-300 mb-4" />
            <p className="text-gray-600 text-lg">Your cart is empty</p>
            <p className="text-gray-500 text-sm mt-2">Add some products to get started</p>
          </div>
        </div>
      </div>
    );
  }

return (
  <div className="fixed right-0 top-0 h-full w-96 bg-white shadow-xl z-50 overflow-y-auto">
    <div className="p-6">
      <div className="flex justify-between items-center mb-6">
        <h2 className="text-2xl font-bold text-gray-900">Shopping Cart</h2>
        <button
          onClick={onClose}
          className="p-2 bg-gray-500 hover:bg-gray-900 text-white rounded-full transition"
          aria-label="Close cart"
        >
          <X size={24} />
        </button>
      </div>

      <div className="space-y-4 mb-6">
        {cart.items.map((item) => (
          <div key={item.id} className="flex gap-4 p-4 bg-gray-50 rounded-lg">
            <div className="h-20 w-20 bg-gray-200 rounded flex-shrink-0 flex items-center justify-center overflow-hidden">
              {item.product.img ? (
                <img 
                  src={item.product.img} 
                  alt={item.product.name} 
                  className="w-full h-full object-cover" 
                />
              ) : (
                <span className="text-gray-400 text-xs">No image</span>
              )}
            </div>
            <div className="flex-1">
              <h3 className="font-semibold text-gray-900">{item.product.name}</h3>
              <p className="text-sm text-gray-600">${item.product.price}</p>
              <div className="flex items-center gap-2 mt-2">
                <button
                  onClick={() => onUpdateItem(item.id, item.quantity - 1)}
                  className="p-1 bg-gray-600 text-white rounded hover:bg-gray-900"
                  aria-label="Decrease quantity"
                >
                  <Minus size={16} />
                </button>
                <span className="w-8 text-center text-blue-600 font-semibold">{item.quantity}</span>
                <button
                  onClick={() => onUpdateItem(item.id, item.quantity + 1)}
                  className="p-1 bg-gray-600 text-white rounded hover:bg-gray-900"
                  aria-label="Increase quantity"
                >
                  <Plus size={16} />
                </button>
                <button
                  onClick={() => onRemoveItem(item.id)}
                  className="ml-auto p-1 text-red-600 hover:bg-red-50 rounded"
                  aria-label="Remove item"
                >
                  <Trash2 size={16} />
                </button>
              </div>
            </div>
            <div className="text-right">
              <p className="font-bold text-gray-900">${item.subtotal}</p>
            </div>
          </div>
        ))}
      </div>

      <div className="border-t pt-4 space-y-2">
        <div className="flex justify-between text-lg">
          <span className="font-semibold text-gray-700">Total Items:</span>
          <span className="text-gray-700">{cart.total_items}</span>
        </div>
        <div className="flex justify-between text-xl font-bold">
          <span className="font-semibold text-gray-700">Total:</span>
          <span className="text-blue-600">${cart.total_price}</span>
        </div>
      </div>

      <div className="mt-6 space-y-3">
        <button className="w-full bg-blue-600 text-white py-3 rounded-lg hover:bg-blue-700 transition font-semibold">
          Proceed to Checkout
        </button>
        <button
          onClick={onClear}
          className="w-full bg-red-100 text-red-600 py-3 rounded-lg hover:bg-red-200 transition font-semibold"
        >
          Clear Cart
        </button>
      </div>
    </div>
  </div>
);
}