"use client";

import { useState, useMemo, useEffect, useCallback, memo } from "react";
// next/image removed — product images are dynamic CloudFront URLs;
// using plain <img> avoids the server-side 403 proxy error.
import { Minus, Plus } from "lucide-react";
import Footer from "@/components/shared/Footer";
import SolidHeader from "@/components/shared/SolidHeader";
import QuickEnquiry from "@/components/shared/QuickEnquiry";
import { MdDelete } from "react-icons/md";
import { useCart } from "@/components/shared/CartContext";
import { useRouter } from "next/navigation";
import { ToastContainer, toast } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";

// Frontend cache for products (shared across all cart instances)
let productsCache = null;
let cacheTimestamp = 0;
const CACHE_TTL = 5 * 60 * 1000; // 5 minutes

// Optimized product fetcher with caching
const fetchProductsWithCache = async () => {
  const now = Date.now();

  // Return cache if valid
  if (productsCache && now - cacheTimestamp < CACHE_TTL) {
    return productsCache;
  }

  // Fetch fresh data
  const res = await fetch("/api/products");
  const data = await res.json();
  const products = data.products || [];

  // Update cache
  productsCache = products;
  cacheTimestamp = now;

  return products;
};

// Memoize QuantityCounter to prevent re-renders on parent updates
const QuantityCounter = memo(({ quantity, onQuantityChange }) => {
  return (
    <div className="flex items-center gap-1 sm:gap-2">
      <button
        onClick={() => onQuantityChange(-1)}
        className="w-5 h-5 sm:w-8 sm:h-8 flex items-center justify-center rounded-full border border-[#818181] text-xs sm:text-base disabled:opacity-50"
        disabled={quantity === 0}
      >
        <Minus size={12} color="#818181" className="sm:w-[14px] sm:h-[14px]" />
      </button>
      <span className="w-5 sm:w-8 text-center text-[#818181] text-xs sm:text-base">
        {quantity}
      </span>
      <button
        onClick={() => onQuantityChange(1)}
        className="w-5 h-5 sm:w-8 sm:h-8 flex items-center justify-center rounded-full border border-[#818181] text-xs sm:text-base"
      >
        <Plus size={12} color="#818181" className="sm:w-[14px] sm:h-[14px]" />
      </button>
    </div>
  );
});

// Memoize CartItem to prevent re-renders unless props change
const CartItem = memo(({ product, onQuantityChange, productStockMap }) => {
  const { removeFromCart } = useCart();
  const [imgError, setImgError] = useState(false);

  const renderStatusBadge = useCallback((status) => {
    if (!status) return null;
    const s = String(status).trim().toLowerCase();

    if (s === "ready") {
      return (
        <span className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#E8FFF3] text-[#0B7A47] text-xs font-medium border border-[#DFF6E8]">
          <span className="w-2 h-2 rounded-full bg-[#0B7A47]" /> READY
        </span>
      );
    }

    if (s === "process" || s === "processing" || s === "in process") {
      return (
        <span className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#FFF7E0] text-[#9A7D00] text-xs font-medium border border-[#FFE9B8]">
          <span className="w-2 h-2 rounded-full bg-[#9A7D00]" /> PROCESS
        </span>
      );
    }

    return (
      <span className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-gray-100 text-gray-700 text-xs font-medium">
        <span className="w-2 h-2 rounded-full bg-gray-400" /> {String(status)}
      </span>
    );
  }, []);

  // Check size availability using pre-built map
  const checkSizeAvailability = useCallback(
    (itemCode, size, requestedQuantity) => {
      const key = `${itemCode}-${size}`;
      const stockInfo = productStockMap.get(key);

      if (!stockInfo) {
        return { available: false, stock: 0 };
      }

      return {
        available: requestedQuantity <= stockInfo.stock,
        stock: stockInfo.stock,
      };
    },
    [productStockMap]
  );

  // Memoize computed values
  const totalUnits = useMemo(
    () =>
      Object.values(product.sizes).reduce(
        (sum, sizeData) => sum + sizeData.quantity,
        0
      ),
    [product.sizes]
  );

  const totalPrice = useMemo(() => {
    return Object.values(product.sizes).reduce(
      (acc, sizeData) => acc + sizeData.quantity * sizeData.price,
      0
    );
  }, [product.sizes]);

  return (
    <div className="mb-4 relative">
      <button
        onClick={() => removeFromCart(product.id)}
        aria-label="Remove item"
        className="absolute top-4 right-2 p-3 rounded-full hover:bg-red-50 transition-colors sm:hidden"
      >
        <MdDelete className="w-4 h-4" size={18} color="#021137" />
      </button>
      <button
        onClick={() => removeFromCart(product.id)}
        aria-label="Remove item"
        className="hidden sm:inline-flex absolute right-3 bottom-14 p-2 rounded-md hover:bg-red-50 transition-colors"
      >
        <MdDelete className="w-5 h-5" size={20} color="#021137" />
      </button>
      <div className="hidden sm:flex justify-between items-center mt-0 mb-2">
        <div className="text-[#252525] text-base font-medium">
          {product.itemName || product.website}
        </div>
        <div className="flex-shrink-0">{renderStatusBadge(product.status)}</div>
      </div>
      <div className="flex flex-col sm:flex-row gap-2 sm:gap-4">
        <div className="flex flex-row sm:flex-col gap-2 sm:gap-0 w-full sm:w-[220px]">
          <div className="w-[70px] h-[100px] sm:w-[195px] sm:h-[282px] flex-shrink-0 rounded-md overflow-hidden mx-0 sm:mx-0 bg-gray-200">
            {imgError ? (
              <div className="w-full h-full flex flex-col items-center justify-center gap-0.5">
                <span className="text-gray-500 text-[10px] sm:text-xs font-semibold leading-tight">Image</span>
                <span className="text-gray-500 text-[10px] sm:text-xs font-semibold leading-tight">Unavailable</span>
              </div>
            ) : (
              <img
                src={product.image}
                alt={product.name || "Product image"}
                className="w-full h-full object-cover"
                loading="lazy"
                onError={() => setImgError(true)}
              />
            )}
          </div>
          <div className="flex flex-row sm:flex-col justify-center sm:w-[185px] mt-0 sm:mt-2 ml-2 sm:ml-0 items-center">
            <div className="flex-1">
              <h3 className="text-sm font-medium text-[#252525] line-clamp-2 sm:hidden">
                {product.itemName || product.website}
              </h3>
              <div className="sm:hidden mt-2">
                {renderStatusBadge(product.status)}
              </div>
              <p className="text-xs sm:text-sm text-gray-500 mt-1 sm:mt-0">
                {product.sku}
              </p>
            </div>
          </div>
        </div>
        <div className="flex sm:hidden w-full px-2 pt-2 text-xs">
          <div className="w-1/3">
            <span className="text-[#021137] font-bold">Size</span>
          </div>
          <div className="w-1/3 text-center"></div>
          <div className="w-1/3 text-right pr-2 flex flex-col items-end">
            <span className="text-[#021137] font-bold">Price</span>
          </div>
        </div>
        <div className="flex-1 pt-1 sm:pt-4">
          <div className="hidden sm:block">
            <div className="space-y-4">
              {Object.entries(product.sizes).map(
                ([size, { quantity, price }]) => {
                  const stockInfo = checkSizeAvailability(
                    product.itemCode || product.id,
                    size,
                    quantity
                  );
                  return (
                    <div
                      key={size}
                      className="flex items-center justify-start gap-8 h-[24px]"
                    >
                      <span className="w-28 text-[#1C1C1C] text-[18px] font-medium leading-normal tracking-[-0.72px] whitespace-nowrap">
                        {size}
                        {!stockInfo.available && (
                          <span className="text-red-500 text-xs ml-1">
                            (not available)
                          </span>
                        )}
                      </span>
                      <div className="ml-8">
                        <QuantityCounter
                          quantity={quantity}
                          onQuantityChange={(delta) =>
                            onQuantityChange(product.id, size, delta)
                          }
                        />
                      </div>
                      <span className="w-20 text-lg text-[#252525] text-right ml-30">
                        ₹{(price ?? 0).toLocaleString("en-IN")}
                      </span>
                    </div>
                  );
                }
              )}
            </div>
          </div>
          <div className="flex flex-col gap-1 sm:hidden">
            {Object.entries(product.sizes).map(
              ([size, { quantity, price }]) => {
                const stockInfo = checkSizeAvailability(
                  product.itemCode || product.id,
                  size,
                  quantity
                );
                return (
                  <div
                    key={size}
                    className="flex items-center justify-between gap-2 h-[28px]"
                  >
                    <div className="ml-3 w-24 text-[#1C1C1C] text-xs font-medium tracking-[-0.72px] flex-shrink-0">
                      <span>
                        {size}
                        {!stockInfo.available && (
                          <span className="text-red-500 text-[10px] ml-1">
                            (not available)
                          </span>
                        )}
                      </span>
                    </div>
                    <div className="flex-1 flex justify-center ml-2">
                      <QuantityCounter
                        quantity={quantity}
                        onQuantityChange={(delta) =>
                          onQuantityChange(product.id, size, delta)
                        }
                      />
                    </div>
                    <span className="mr-3 w-14 text-right text-xs text-[#252525]">
                      ₹{(price ?? 0).toLocaleString("en-IN")}
                    </span>
                  </div>
                );
              }
            )}
          </div>
        </div>
      </div>
      <div className="mt-2 sm:mt-4 flex flex-row justify-between items-center w-full sm:w-[740px] h-[32px] sm:h-[39px] px-2 sm:px-3 py-1 sm:py-2 rounded-md bg-[#BAC3D6] text-xs sm:text-base">
        <span className="font-medium text-[#021137]">
          Total unit: {totalUnits}
        </span>
        <span className="font-medium text-[#021137]">
          Total price: Rs. {totalPrice.toLocaleString("en-IN")}
        </span>
      </div>
      <div className="w-full sm:w-[741px] h-[1px] bg-[#696969] mt-2 sm:mt-4"></div>
    </div>
  );
});

// Memoize OrderSummary
const OrderSummary = memo(({ subtotal, onProceed }) => {
  const { cart } = useCart();

  const { totalUnits, readyUnits, processUnits, productSubtotals } = useMemo(() => {
    const subtotals = [];
    let total = 0;
    let ready = 0;
    let process = 0;

    cart.forEach((p) => {
      const pSubtotal = Object.values(p.sizes).reduce(
        (sizeAcc, sizeData) => sizeAcc + sizeData.quantity * sizeData.price,
        0
      );
      subtotals.push(pSubtotal);
      total += Object.values(p.sizes).reduce(
        (sizeAcc, sizeData) => sizeAcc + (sizeData.quantity || 0),
        0
      );

      const s = (p.status || "").trim().toLowerCase();
      if (s === "ready") {
        ready += Object.values(p.sizes).reduce(
          (sizeAcc, sizeData) => sizeAcc + (sizeData.quantity || 0),
          0
        );
      } else if (s === "process" || s === "processing" || s === "in process") {
        process += Object.values(p.sizes).reduce(
          (sizeAcc, sizeData) => sizeAcc + (sizeData.quantity || 0),
          0
        );
      }
    });

    return {
      totalUnits: total,
      readyUnits: ready,
      processUnits: process,
      productSubtotals: subtotals,
    };
  }, [cart]);

  return (
    <div className="w-full sm:w-[522px] h-fit flex-shrink-0 rounded-xl border border-[#021137] bg-white p-4 sm:p-6 mt-6 sm:mt-0">
      <h2 className="text-xl sm:text-2xl font-semibold mb-4 sm:mb-6 text-[#021137]">
        Order Summary
      </h2>

      <div className="text-sm sm:text-base text-[#021137] mb-2">
        Total units in cart: <span className="font-semibold">{totalUnits}</span>
      </div>
      <div className="text-xs sm:text-sm text-[#021137] mb-3 space-y-1">
        <div>READY units: <span className="font-semibold">{readyUnits}</span></div>
        <div>PROCESS units: <span className="font-semibold">{processUnits}</span></div>
      </div>

      <div className="space-y-3 sm:space-y-4 text-base sm:text-lg">
        <div className="text-xs sm:text-sm text-[#021137] mb-1">
          Total ={" "}
          {productSubtotals
            .map((amt) => `₹${amt.toLocaleString("en-IN")}`)
            .join(" + ")}{" "}
          = ₹{subtotal.toLocaleString("en-IN")}
        </div>
        <hr className="my-2 sm:my-4" />
        <div className="flex justify-between font-bold text-[#021137]">
          <span>Total</span>
          <span>₹{subtotal.toLocaleString("en-IN")}</span>
        </div>
      </div>
      <div className="mt-4 sm:mt-6 p-3 bg-yellow-50 border border-yellow-200 rounded-lg">
        <p className="text-sm sm:text-base text-yellow-800 font-medium">
          Note: The above prices are tentative and not fixed. Final pricing will
          be confirmed upon order confirmation.
        </p>
      </div>
      <button
        className="mt-4 sm:mt-6 w-full h-[40px] sm:h-[46px] flex justify-center items-center gap-2.5 self-stretch rounded-xl bg-[#021137] border border-[#818181] text-[#EAEEF3] text-[17px] sm:text-[20px] font-medium leading-[22px] sm:leading-[26px] tracking-[-0.88px] transition-colors duration-150 hover:bg-[#001122] hover:text-yellow-300 hover:border-[#001122]"
        onClick={onProceed}
      >
        Proceed to Checkout
      </button>
    </div>
  );
});

export default function CartPage() {
  const { cart, updateQuantity, removeFromCart } = useCart();
  const [isMounted, setIsMounted] = useState(false);
  const [isLoadingStock, setIsLoadingStock] = useState(true);
  const [productStockMap, setProductStockMap] = useState(new Map());
  const router = useRouter();

  // Build stock map only for cart items (super fast lookup)
  const buildStockMapForCart = useCallback(
    (products) => {
      const map = new Map();
      const cartItemCodes = new Set(
        cart.map((item) => item.itemCode || item.id)
      );

      products.forEach((product) => {
        // Only process products that are in the cart
        if (!cartItemCodes.has(product.itemCode || product.id)) return;

        if (product.sizes && Array.isArray(product.sizes)) {
          product.sizes.forEach((size) => {
            if (size.label !== "XS" && size.label !== "6XL") {
              const key = `${product.itemCode || product.id}-${size.label}`;
              map.set(key, {
                stock: size.stock || 0,
                price: size.price || 0,
              });
            }
          });
        }
      });

      return map;
    },
    [cart]
  );

  useEffect(() => {
    setIsMounted(true);

    const loadStockData = async () => {
      try {
        setIsLoadingStock(true);

        // Fetch fresh stock data for each cart item individually
        // This bypasses the all-products cache to get accurate stock
        const stockMap = new Map();
        const cartItemCodes = cart.map((item) => item.itemCode || item.id);

        // Fetch all cart items in parallel
        const productPromises = cartItemCodes.map(async (itemCode) => {
          try {
            const res = await fetch(`/api/products/${itemCode}`);
            const data = await res.json();
            return data.product;
          } catch (e) {
            console.error(`Error fetching product ${itemCode}:`, e);
            return null;
          }
        });

        const products = await Promise.all(productPromises);

        // Build stock map from fetched products
        products.forEach((product) => {
          if (!product) return;

          if (product.sizes && Array.isArray(product.sizes)) {
            product.sizes.forEach((size) => {
              if (size.label !== "XS" && size.label !== "6XL") {
                const key = `${product.itemCode || product.id}-${size.label}`;
                stockMap.set(key, {
                  stock: size.stock || 0,
                  price: size.price || 0,
                });
              }
            });
          }
        });

        console.log("📦 Stock map loaded from individual products:", Object.fromEntries(stockMap));
        setProductStockMap(stockMap);
      } catch (error) {
        console.error("Error loading stock data:", error);
        setProductStockMap(new Map());
      } finally {
        setIsLoadingStock(false);
      }
    };

    if (cart.length > 0) {
      loadStockData();
    } else {
      setIsLoadingStock(false);
    }
  }, [cart.length]);

  const sortedCart = useMemo(() => {
    if (isLoadingStock) return cart;

    return [...cart].sort((a, b) => {
      const aHasUnavailable = Object.entries(a.sizes).some(
        ([size, { quantity }]) => {
          const stockInfo = productStockMap.get(
            `${a.itemCode || a.id}-${size}`
          );
          return !stockInfo || quantity > stockInfo.stock;
        }
      );

      const bHasUnavailable = Object.entries(b.sizes).some(
        ([size, { quantity }]) => {
          const stockInfo = productStockMap.get(
            `${b.itemCode || b.id}-${size}`
          );
          return !stockInfo || quantity > stockInfo.stock;
        }
      );

      if (aHasUnavailable && !bHasUnavailable) return -1;
      if (!aHasUnavailable && bHasUnavailable) return 1;
      return 0;
    });
  }, [cart, productStockMap, isLoadingStock]);

  const { subtotal } = useMemo(() => {
    const sub = cart.reduce((productAcc, p) => {
      const productSubtotal = Object.values(p.sizes).reduce(
        (sizeAcc, sizeData) => {
          return sizeAcc + sizeData.quantity * sizeData.price;
        },
        0
      );
      return productAcc + productSubtotal;
    }, 0);

    return { subtotal: sub };
  }, [cart]);

  if (!isMounted) return null;

  const handleQuantityChange = (productId, size, delta) => {
    updateQuantity(productId, size, delta);
  };

  const handleProceedToCheckout = () => {
    if (!cart || cart.length === 0) {
      toast.error("Your cart is empty!");
      return;
    }
    router.push("/OrderSummary");
  };

  return (
    <div className="bg-[#F8F8F8] min-h-screen">
      <SolidHeader />
      <div className="container mx-auto px-2 sm:px-4 py-4 sm:py-8">
        <div className="flex flex-row items-center justify-between sm:justify-start mb-4 sm:mb-6 gap-0 sm:gap-120">
          <h1 className="text-xl sm:text-3xl font-bold text-[#021137]">
            Ready Stock
          </h1>
        </div>
        <div className="flex flex-col lg:flex-row gap-4 sm:gap-8">
          <div className="w-full lg:w-[741px]">
            <div className="w-full h-[28px] sm:h-[31px] rounded-md bg-[#021137] flex items-center px-2 sm:px-4 mb-3 sm:mb-4 text-xs sm:text-base relative">
              <div className="w-[100px] sm:w-[220px]">
                <span className="sm:block text-white font-bold">
                  Product Details
                </span>
              </div>
              <div className="hidden sm:flex flex-1 items-center">
                <div className="w-12 flex items-center">
                  <span className="text-white font-bold">Size</span>
                </div>
                <div className="ml-8 flex items-center"></div>
                <div className="w-20 flex items-center ml-77 flex-col items-center justify-center relative">
                  <span className="text-white font-bold">Price</span>
                </div>
              </div>
            </div>
            {sortedCart.map((product) => (
              <CartItem
                key={product.id}
                product={product}
                onQuantityChange={handleQuantityChange}
                productStockMap={productStockMap}
              />
            ))}
          </div>
          <div className="w-full lg:w-auto">
            <OrderSummary
              subtotal={subtotal}
              onProceed={handleProceedToCheckout}
            />
          </div>
        </div>
      </div>
      <Footer />
      <QuickEnquiry />
      <ToastContainer
        position="top-center"
        autoClose={2000}
        hideProgressBar
        newestOnTop
        closeOnClick
        pauseOnFocusLoss
        draggable
        pauseOnHover
      />
    </div>
  );
}
