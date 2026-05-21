"use client";
import React, {
  createContext,
  useContext,
  useState,
  useEffect,
  useMemo,
  useCallback,
} from "react";

const CartContext = createContext();

export function useCart() {
  return useContext(CartContext);
}

export function CartProvider({ children }) {
  const [cart, setCart] = useState([]); // Always start empty for SSR consistency

  // Load cart from localStorage on client only
  useEffect(() => {
    if (typeof window !== "undefined") {
      try {
        const stored = localStorage.getItem("cart");
        if (stored) setCart(JSON.parse(stored));
      } catch (e) {
        // Corrupted localStorage data — start with an empty cart
        console.warn("Cart: failed to parse stored cart, resetting.", e);
        localStorage.removeItem("cart");
      }
    }
  }, []);

  // Persist cart to localStorage whenever it changes
  useEffect(() => {
    if (typeof window !== "undefined") {
      localStorage.setItem("cart", JSON.stringify(cart));
    }
  }, [cart]);

  // Add or update a product in the cart
  const addToCart = useCallback((product, selectedSizes) => {
    if (!product || !selectedSizes || typeof selectedSizes !== "object") {
      console.error("Invalid product or selectedSizes:", { product, selectedSizes });
      return;
    }

    setCart((prev) => {
      const idx = prev.findIndex(
        (p) => p.id === product.id || p.itemCode === product.itemCode
      );

      if (idx !== -1) {
        const updated = [...prev];
        if (!updated[idx].sizes) updated[idx].sizes = {};

        Object.entries(selectedSizes).forEach(([size, qty]) => {
          const sizeInfo = product.sizes?.find((s) => s.label === size);
          const price = sizeInfo?.price || 0;
          updated[idx].sizes[size] = {
            quantity: (updated[idx].sizes[size]?.quantity || 0) + qty,
            price,
          };
        });
        return updated;
      }

      const productSizes = Array.isArray(product.sizes) ? product.sizes : [];
      return [
        ...prev,
        {
          ...product,
          sizes: Object.fromEntries(
            Object.entries(selectedSizes).map(([size, qty]) => {
              const sizeInfo = productSizes.find((s) => s.label === size);
              const price = sizeInfo?.price || 0;
              return [size, { quantity: qty, price }];
            })
          ),
        },
      ];
    });
  }, []);

  // Update quantity for a product/size
  const updateQuantity = useCallback((productId, size, delta) => {
    setCart((prev) =>
      prev.map((p) => {
        if (p.id === productId || p.itemCode === productId) {
          const sizes = p.sizes || {};
          const currentQty = sizes[size]?.quantity || 0;
          const newQty = Math.max(0, currentQty + delta);
          return {
            ...p,
            sizes: {
              ...sizes,
              [size]: {
                ...sizes[size],
                quantity: newQty,
                price: sizes[size]?.price || 0,
              },
            },
          };
        }
        return p;
      })
    );
  }, []);

  // Remove a product from the cart
  const removeFromCart = useCallback((productId) => {
    setCart((prev) =>
      prev.filter((p) => p.id !== productId && p.itemCode !== productId)
    );
  }, []);

  // Clear cart
  const clearCart = useCallback(() => setCart([]), []);

  const value = useMemo(
    () => ({ cart, addToCart, updateQuantity, removeFromCart, clearCart }),
    [cart, addToCart, updateQuantity, removeFromCart, clearCart]
  );

  return (
    <CartContext.Provider value={value}>
      {children}
    </CartContext.Provider>
  );
}
