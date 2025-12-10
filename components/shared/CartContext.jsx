"use client";
import React, { createContext, useContext, useState, useEffect, useMemo } from "react";

const CartContext = createContext();

export function useCart() {
  return useContext(CartContext);
}

export function CartProvider({ children }) {
  const [cart, setCart] = useState([]); // Always start empty for SSR consistency

  // Load cart from localStorage on client only
  useEffect(() => {
    if (typeof window !== "undefined") {
      const stored = localStorage.getItem("cart");
      if (stored) setCart(JSON.parse(stored));
    }
  }, []);

  useEffect(() => {
    if (typeof window !== "undefined") {
      localStorage.setItem("cart", JSON.stringify(cart));
    }
  }, [cart]);

  // Add or update a product in the cart
  const addToCart = (product, selectedSizes) => {
    // Add safety checks
    if (!product || !selectedSizes || typeof selectedSizes !== "object") {
      console.error("Invalid product or selectedSizes:", {
        product,
        selectedSizes,
      });
      return;
    }

    setCart((prev) => {
      // Check if product already exists
      const idx = prev.findIndex(
        (p) => p.id === product.id || p.itemCode === product.itemCode
      );

      if (idx !== -1) {
        // Update sizes/quantities for existing product
        const updated = [...prev];

        // Ensure sizes object exists
        if (!updated[idx].sizes) {
          updated[idx].sizes = {};
        }

        Object.entries(selectedSizes).forEach(([size, qty]) => {
          // Find the price for this size from the product's sizes array
          const sizeInfo = product.sizes?.find((s) => s.label === size);
          const price = sizeInfo?.price || 0;

          updated[idx].sizes[size] = {
            quantity: (updated[idx].sizes[size]?.quantity || 0) + qty,
            price: price,
          };
        });
        return updated;
      } else {
        // Add new product - ensure product.sizes exists and is an array
        const productSizes = Array.isArray(product.sizes) ? product.sizes : [];

        return [
          ...prev,
          {
            ...product,
            sizes: Object.fromEntries(
              Object.entries(selectedSizes).map(([size, qty]) => {
                // Find the price for this size
                const sizeInfo = productSizes.find((s) => s.label === size);
                const price = sizeInfo?.price || 0;

                return [size, { quantity: qty, price: price }];
              })
            ),
          },
        ];
      }
    });
  };

  // Update quantity for a product/size
  const updateQuantity = (productId, size, delta) => {
    setCart((prev) =>
      prev.map((p) => {
        if (p.id === productId || p.itemCode === productId) {
          // Ensure sizes object exists
          if (!p.sizes) {
            p.sizes = {};
          }

          const currentQty = p.sizes[size]?.quantity || 0;
          const newQty = currentQty + delta;

          return {
            ...p,
            sizes: {
              ...p.sizes,
              [size]: {
                ...p.sizes[size],
                quantity: Math.max(0, newQty),
                price: p.sizes[size]?.price || 0,
              },
            },
          };
        }
        return p;
      })
    );
  };

  // Remove a product from the cart
  const removeFromCart = (productId) => {
    setCart((prev) =>
      prev.filter((p) => p.id !== productId && p.itemCode !== productId)
    );
  };

  // Clear cart
  const clearCart = () => setCart([]);

  // Process each cart item safely
  const processCartItem = (item) => {
    // Add null/undefined checks before using Object.entries()
    if (!item || !item.sizes) {
      console.warn("Invalid cart item or missing sizes:", item);
      return;
    }

    // Safely process sizes
    Object.entries(item.sizes || {}).forEach(([size, sizeData]) => {
      // Your existing processing logic
    });
  };

  const value = useMemo(
    () => ({ cart, addToCart, updateQuantity, removeFromCart, clearCart }),
    [cart]
  );

  return (
    <CartContext.Provider value={value}>
      {children}
    </CartContext.Provider>
  );
}
