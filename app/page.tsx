"use client";

import { useState, useEffect } from "react";
import Header from "@/components/Header";
import ProductCard from "@/components/ProductCard";
import Cart from "@/components/Cart";
import { productAPI, cartAPI } from "@/lib/api";
import { Product, Cart as CartType } from "@/types";

export default function Home() {
  const [products, setProducts] = useState<Product[]>([]);
  const [cart, setCart] = useState<CartType | null>(null);
  const [showCart, setShowCart] = useState<boolean>(false);
  const [loading, setLoading] = useState<boolean>(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    loadData();
  }, []);

  const loadData = async (): Promise<void> => {
    try {
      setLoading(true);
      const [productsRes, cartRes] = await Promise.all([
        productAPI.getAll(),
        cartAPI.getCurrent(),
      ]);
      setProducts(productsRes.data);
      setCart(cartRes.data);
      setError(null);
    } catch (err) {
      console.error("Error loading data:", err);
      setError("Failed to load data. Make sure Django server is running.");
    } finally {
      setLoading(false);
    }
  };

  const handleAddToCart = async (productId: number): Promise<void> => {
    try {
      const response = await cartAPI.addItem(productId);
      setCart(response.data);
    } catch (err) {
      console.error("Error adding to cart:", err);
      alert("Failed to add item to cart");
    }
  };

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

  if (loading) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="text-xl text-gray-600">Loading...</div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="text-center">
          <div className="text-xl text-red-600 mb-2">{error}</div>
          <button
            onClick={loadData}
            className="bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700"
          >
            Retry
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50">
      <Header
        cartItemCount={cart?.total_items || 0}
        onCartClick={() => setShowCart(true)}
      />

      <main className="max-w-7xl mx-auto px-4 py-8">
        <h2 className="text-3xl font-bold text-gray-900 mb-8">Products</h2>

        {products.length === 0 ? (
          <div className="text-center py-12">
            <p className="text-gray-600 text-lg">No products available</p>
            <p className="text-gray-500 text-sm mt-2">
              Add some products of your choice
            </p>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {products.map((product) => (
              <ProductCard
                key={product.id}
                product={product}
                onAddToCart={handleAddToCart}
              />
            ))}
          </div>
        )}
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
