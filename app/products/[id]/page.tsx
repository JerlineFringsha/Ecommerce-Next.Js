'use client';

import { useState, useEffect } from 'react';
import { useParams, useRouter } from 'next/navigation';
import { ArrowLeft, ShoppingCart, Minus, Plus } from 'lucide-react';
import { Product, Cart as CartType } from '@/types';
import { productAPI, cartAPI } from '@/lib/api';
import { AxiosError } from 'axios';
import Cart from "@/components/Cart";

export default function ProductDetailPage() {
  const params = useParams();
  const router = useRouter();
  const productId = Number(params.id);

  const [product, setProduct] = useState<Product | null>(null);
  const [cart, setCart] = useState<CartType | null>(null);
  const [quantity, setQuantity] = useState<number>(1);
  const [loading, setLoading] = useState<boolean>(true);
  const [error, setError] = useState<string | null>(null);
  const [addingToCart, setAddingToCart] = useState<boolean>(false);
  const [showCart, setShowCart] = useState<boolean>(false);


  useEffect(() => {
    loadProductAndCart();
  }, [productId]);

  const loadProductAndCart = async (): Promise<void> => {
    try {
      setLoading(true);
      setError(null);

      const [productRes, cartRes] = await Promise.all([
        productAPI.getOne(productId),
        cartAPI.getCurrent()
      ]);

      setProduct(productRes.data);
      setCart(cartRes.data);
    } catch (err) {
      console.error('Error loading product:', err);
      const axiosError = err as AxiosError;

      if (axiosError.response?.status === 404) {
        setError('Product not found');
      } else {
        setError('Failed to load product details');
      }
    } finally {
      setLoading(false);
    }
  };

  const handleAddToCart = async (): Promise<void> => {
    try {
      setAddingToCart(true);
      const response = await cartAPI.addItem(productId, quantity);
      setCart(response.data);    
      setQuantity(1);
    } catch (err) {
      console.error('Error adding to cart:', err);
      alert('Failed to add item to cart');
    } finally {
      setAddingToCart(false);
    }
  };

  const incrementQuantity = () => {
    setQuantity(prev => prev + 1);
  };

  const decrementQuantity = () => {
    setQuantity(prev => (prev > 1 ? prev - 1 : 1));
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="text-xl text-gray-600">Loading product...</div>
      </div>
    );
  }

  if (error || !product) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="text-center">
          <div className="text-xl text-red-600 mb-4">{error || 'Product not found'}</div>
          <button
            onClick={() => router.push('/')}
            className="bg-blue-600 text-white px-6 py-3 rounded-lg hover:bg-blue-700 transition"
          >
            Back to Products
          </button>
        </div>
      </div>
    );
  }

    const handleUpdateItem = async (
    itemId: number,
    quantity: number
  ): Promise<void> => {
    try {
      const response = await cartAPI.updateItem(itemId, quantity);
      setCart(response.data);
    } catch (err) {
      console.error("Error updating cart:", err);
    }
  };

  const handleRemoveItem = async (itemId: number): Promise<void> => {
    try {
      const response = await cartAPI.removeItem(itemId);
      setCart(response.data);
    } catch (err) {
      console.error("Error removing item:", err);
    }
  };

  const handleClearCart = async (): Promise<void> => {
    if (confirm("Are you sure you want to clear the cart?")) {
      try {
        const response = await cartAPI.clear();
        setCart(response.data);
      } catch (err) {
        console.error("Error clearing cart:", err);
      }
    }
  };

  const cartItemCount = cart?.total_items || 0;

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <header className="bg-white shadow-sm sticky top-0 z-10">
        <div className="max-w-7xl mx-auto px-4 py-4 flex justify-between items-center">
          <button
            onClick={() => router.push('/')}
            className="flex items-center gap-2 text-gray-700 hover:text-gray-900 transition"
          >
            <ArrowLeft size={20} />
            <span className="font-semibold">Back to Store</span>
          </button>

          <button
            onClick={() =>setShowCart(true)}
            className="relative p-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition"
            aria-label="Shopping cart"
          >
            <ShoppingCart size={24} />
            {cartItemCount > 0 && (
              <span className="absolute -top-2 -right-2 bg-red-500 text-white text-xs rounded-full h-6 w-6 flex items-center justify-center">
                {cartItemCount}
              </span>
            )}
          </button>
        </div>
      </header>

      {/* Product Details */}
      <main className="max-w-7xl mx-auto px-4 py-8">
        <div className="bg-white rounded-lg shadow-lg overflow-hidden">
          <div className="grid md:grid-cols-2 gap-8">
            {/* Product Image */}
            <div className="bg-gray-100 flex items-center justify-center p-8">
              {product.img ? (
                <img
                  src={product.img}
                  alt={product.name}
                  className="w-full h-full max-h-[500px] object-contain rounded-lg"
                />
              ) : (
                <div className="w-full h-96 flex items-center justify-center text-gray-400 text-xl">
                  No image available
                </div>
              )}
            </div>

            {/* Product Info */}
            <div className="p-8">
              <h1 className="text-4xl font-bold text-gray-900 mb-4">{product.name}</h1>
              
              <div className="mb-6">
                <span className="text-4xl font-bold text-blue-600">${product.price}</span>
              </div>

              <div className="mb-8">
                <h2 className="text-xl font-semibold text-gray-900 mb-3">Description</h2>
                <p className="text-gray-700 leading-relaxed whitespace-pre-line">
                  {product.desc}
                </p>
              </div>

              {/* Quantity Selector */}
              <div className="mb-6">
                <label className="block text-sm font-semibold text-gray-900 mb-3">
                  Quantity
                </label>
                <div className="flex items-center gap-4">
                  <button
                    onClick={decrementQuantity}
                    className="p-3 bg-gray-600 rounded-lg hover:bg-gray-900 transition"
                    aria-label="Decrease quantity"
                  >
                    <Minus size={20} />
                  </button>
                  <span className="text-2xl text-blue-600 font-semibold w-16 text-center">
                    {quantity}
                  </span>
                  <button
                    onClick={incrementQuantity}
                    className="p-3 bg-gray-600 rounded-lg hover:bg-gray-900 transition"
                    aria-label="Increase quantity"
                  >
                    <Plus size={20} />
                  </button>
                </div>
              </div>

              {/* Add to Cart Button */}
              <button
                onClick={handleAddToCart}
                disabled={addingToCart}
                className="w-full bg-blue-600 text-white py-4 rounded-lg hover:bg-blue-700 transition font-semibold text-lg flex items-center justify-center gap-3 disabled:bg-gray-400 disabled:cursor-not-allowed"
              >
                <ShoppingCart size={24} />
                {addingToCart ? 'Adding to Cart...' : 'Add to Cart'}
              </button>

              {/* Product Meta */}
              <div className="mt-8 pt-8 border-t border-gray-200">
                <div className="space-y-3 text-sm text-gray-600">
                  <div className="flex justify-between">
                    <span className="font-semibold">Product ID:</span>
                    <span>{product.id}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="font-semibold">Added:</span>
                    <span>{new Date(product.created_at).toLocaleDateString()}</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </main>
            {showCart && (
              <>
                <div
                  className="fixed inset-0 z-40 bg-black/50"
                  onClick={() => setShowCart(false)}
                />
                <Cart
                  cart={cart}
                  onUpdateItem={handleUpdateItem}
                  onRemoveItem={handleRemoveItem}
                  onClear={handleClearCart}
                  onClose={() => setShowCart(false)}
                />
              </>
            )}
    </div>
  );
}