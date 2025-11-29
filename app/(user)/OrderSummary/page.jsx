"use client";
import Footer from "@/components/shared/Footer";
import SolidHeader from "@/components/shared/SolidHeader";
import React from "react";
import QuickEnquiry from "@/components/shared/QuickEnquiry";
import { useCart } from "@/components/shared/CartContext";
import { useState, useEffect } from "react";
import { useRouter } from "next/navigation";

const checkCartAvailability = async (cart) => {
  try {
    const res = await fetch("/api/products");
    const data = await res.json();
    const allProducts = data.products || [];

    const unavailableItems = [];

    cart.forEach((cartItem) => {
      const itemCode = cartItem.itemCode || cartItem.id;
      const itemName =
        cartItem.title || cartItem.website || cartItem.name || "Unknown Item";

      const productData = allProducts.find(
        (p) => (p.itemCode || p.id) === itemCode
      );

      if (!productData || !productData.sizes) {
        unavailableItems.push({
          itemCode: itemCode,
          itemName: itemName,
          reason: "Product not found in inventory",
          requestedSizes: Object.keys(cartItem.sizes || {}),
        });
        return;
      }

      const unavailableSizes = [];

      Object.entries(cartItem.sizes || {}).forEach(([size, { quantity }]) => {
        if (quantity > 0) {
          const availableSize = productData.sizes.find(
            (s) => s.label === size && s.label !== "XS" && s.label !== "6XL"
          );

          if (!availableSize) {
            unavailableSizes.push({
              size,
              requestedQuantity: quantity,
              availableStock: 0,
              reason: "Size not available",
            });
          } else {
            const currentStock = availableSize.stock || 0;

            if (quantity > currentStock) {
              unavailableSizes.push({
                size,
                requestedQuantity: quantity,
                availableStock: currentStock,
                reason: "Insufficient stock",
              });
            }
          }
        }
      });

      if (unavailableSizes.length > 0) {
        unavailableItems.push({
          itemCode: itemCode,
          itemName: itemName,
          unavailableSizes: unavailableSizes,
        });
      }
    });

    return unavailableItems;
  } catch (error) {
    return [];
  }
};

const OrderSummaryPage = () => {
  const { cart, clearCart } = useCart();
  const router = useRouter();

  const total = cart.reduce(
    (sum, p) =>
      sum +
      Object.values(p.sizes).reduce((s, sz) => s + sz.quantity * sz.price, 0),
    0
  );

  const [form, setForm] = useState({
    reference: "",
    shop: "",
    owner: "",
    gst: "",
    address: "",
    apartment: "",
    city: "",
    pin: "",
    phone: "",
    phone2: "", // Additional phone number
    requirements: "",
    transport: "",
  });

  const [isSubmitting, setIsSubmitting] = useState(false);
  const [errors, setErrors] = useState({});
  
  // New state for shops
  const [shops, setShops] = useState([]);
  const [isLoadingShops, setIsLoadingShops] = useState(true);
  const [showDropdown, setShowDropdown] = useState(false);
  const [searchTerm, setSearchTerm] = useState("");

  // Fetch shops on component mount
  useEffect(() => {
    const fetchShops = async () => {
      try {
        setIsLoadingShops(true);
        const response = await fetch("/api/shops");
        const data = await response.json();
        
        if (data.success) {
          setShops(data.shops);
          console.log(`✅ Loaded ${data.shops.length} shops`);
        } else {
          console.error("Failed to fetch shops:", data.error);
        }
      } catch (error) {
        console.error("Error fetching shops:", error);
      } finally {
        setIsLoadingShops(false);
      }
    };

    fetchShops();
  }, []);

  // Filter shops based on search term
  const filteredShops = shops.filter(shop =>
    shop.shopName?.toLowerCase().includes(searchTerm.toLowerCase())
  );

  // Handle shop selection from dropdown
  const getShopDisplayInfo = (shop) => {
    const [rawName = "", rawOwner = ""] =
      (shop?.shopName || "").split("|").map((value) => value.trim());

    return {
      name: rawName || shop?.shopName || "",
      owner: shop?.ownerName || rawOwner,
    };
  };

  const handleShopSelect = (shop) => {
    const { name, owner } = getShopDisplayInfo(shop);

    setForm({
      ...form,
      shop: name,
      owner: owner || "",
      gst: shop.gstNumber || "",
      address: shop.address || "",
      apartment: shop.apartment || "",
      city: shop.city || "",
      pin: shop.pinCode || "",
      phone: shop.phone || "",
      reference: shop.referenceSource || form.reference,
      transport: shop.transport || "",
    });
    setSearchTerm(name);
    setShowDropdown(false);
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    
    // If shop name is being changed, update search term and show dropdown
    if (name === "shop") {
      setSearchTerm(value);
      setShowDropdown(true);
    }
    
    setForm((f) => ({ ...f, [name]: value }));
  };

  const validateForm = () => {
    const newErrors = {};

    if (!form.shop.trim()) newErrors.shop = "Shop name is required";
    if (!form.city.trim()) newErrors.city = "City is required";
    if (!form.phone.trim()) newErrors.phone = "Phone number is required";

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!validateForm()) {
      alert("Please fill in all required fields");
      return;
    }

    if (cart.length === 0) {
      alert("Your cart is empty");
      return;
    }

    setIsSubmitting(true);

    try {
      const unavailableItems = await checkCartAvailability(cart);

      const submitData = {
        cart: cart,
        form,
        subtotal: total,
        retailersDiscount: 0,
        total: total,
        unavailableItems: unavailableItems,
        additional_requirements: form.requirements,
      };

      const response = await fetch("/api/submitOrder", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(submitData),
      });

      const result = await response.json();

      if (response.ok) {
        localStorage.setItem("bookingId", result.bookingId);
        localStorage.setItem(
          "orderDetails",
          JSON.stringify({
            bookingId: result.bookingId,
            created_at: result.created_at,
            total: total,
            shop: form.shop,
            city: form.city,
            unavailableItemsCount:
              result.unavailableItemsCount || unavailableItems.length,
          })
        );

        clearCart();
        router.push("/BookingSuccess");
      } else {
        throw new Error(
          result.message || result.error || "Failed to submit order"
        );
      }
    } catch (error) {
      alert(`Error submitting order: ${error.message}`);
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="font-montserrat">
      <SolidHeader />
      <div className="min-h-screen w-full flex flex-col items-center justify-start bg-[#F7F7F8] py-3 px-3 sm:py-6 sm:px-6 lg:px-8">
        {/* Heading */}
        <div
          className="w-full max-w-[1322px] text-center sm:text-left mb-3 sm:mb-6"
          style={{
            color: "#021137",
            fontSize: "clamp(16px, 3.5vw, 22px)",
            fontStyle: "normal",
            fontWeight: 600,
            lineHeight: 1.2,
            letterSpacing: "-0.88px",
          }}
        >
          Complete Your Order
        </div>

        <div className="w-full max-w-[1322px] flex flex-col lg:flex-row gap-3 sm:gap-6 lg:gap-8">
          {/* Account & Delivery Container */}
          <form
            className="flex flex-col w-full lg:w-[784px] p-3 sm:p-6 lg:p-7 gap-3 sm:gap-4 rounded-[9px] border border-[#021137] bg-white"
            onSubmit={handleSubmit}
          >
            {/* Account */}
            <div className="mb-2">
              <label
                className="font-semibold text-[15px] sm:text-[18px] text-[#021137]"
                htmlFor="reference"
              >
                Reference
              </label>
              <textarea
                id="reference"
                name="reference"
                value={form.reference}
                onChange={handleChange}
                placeholder="How did you get to know about Aeromen? (e.g. Instagram, Friend, Google, Clothing Retailer etc.)"
                className="w-full min-h-[56px] sm:min-h-[40px] max-h-16 sm:max-h-24 rounded-[8px] border border-[#E0E0E0] px-2 py-2 mt-1 bg-[#F7F7F8] text-[13px] sm:text-[15px] focus:outline-none resize-none overflow-y-auto"
                rows="3"
              />
            </div>

            {/* Delivery */}
            <div className="mb-2">
              <div className="font-semibold text-[15px] sm:text-[18px] mb-2 sm:mb-3 text-[#021137]">
                Delivery
              </div>

              <div className="flex flex-col sm:flex-row gap-2 mb-2 sm:mb-3">
                {/* Shop Name with Dropdown */}
                <div className="w-full sm:w-1/2 flex items-center gap-1 relative">
                  <div className="w-full relative">
                    <input
                      type="text"
                      name="shop"
                      value={searchTerm || form.shop}
                      onChange={handleChange}
                      onClick={() => setShowDropdown(true)}
                      placeholder={isLoadingShops ? "Loading shops..." : "Select or type shop name"}
                      className={`w-full h-8 sm:h-10 rounded-[8px] border ${
                        errors.shop ? "border-red-500" : "border-[#E0E0E0]"
                      } px-2 sm:px-3 text-[13px] sm:text-[15px] focus:outline-none cursor-pointer`}
                      required
                      disabled={isLoadingShops}
                      autoComplete="off"
                    />
                    
                    {/* Dropdown - Show all shops or filtered shops */}
                    {showDropdown && !isLoadingShops && (
                      <div className="absolute z-50 w-full mt-1 bg-white border border-[#E0E0E0] rounded-[8px] shadow-lg max-h-60 overflow-y-auto">
                        {filteredShops.length > 0 ? (
                          filteredShops.map((shop, index) => {  
                            const { name, owner } = getShopDisplayInfo(shop);

                            return (
                              <div
                                key={index}
                                onClick={() => handleShopSelect(shop)}
                                className="px-3 py-2 hover:bg-gray-100 cursor-pointer text-[13px] sm:text-[15px] border-b border-gray-100 last:border-b-0"
                              >
                                <div className="font-medium text-[#021137]">
                                  {name}
                                </div>
                                {shop.city && (
                                  <div className="text-xs text-gray-500">
                                    {shop.city}
                                  </div>
                                )}
                              </div>
                            );
                          })
                        ) : (
                          <div className="px-3 py-2 text-[13px] sm:text-[15px] text-gray-500">
                            No shops found
                          </div>
                        )}
                      </div>
                    )}
                  </div>
                  <span className="text-red-600 text-base sm:text-lg">*</span>
                </div>
                
                <div className="w-full sm:w-1/2 flex flex-col">
                  <input
                    type="text"
                    name="owner"
                    value={form.owner}
                    onChange={handleChange}
                    placeholder="Owner's Name"
                    className="w-full h-8 sm:h-10 rounded-[8px] border border-[#E0E0E0] px-2 sm:px-3 text-[13px] sm:text-[15px] focus:outline-none"
                  />
                </div>
              </div>

              <input
                type="text"
                name="gst"
                value={form.gst}
                onChange={handleChange}
                placeholder="GST Number"
                className="w-full h-8 sm:h-10 rounded-[8px] border border-[#E0E0E0] px-2 sm:px-3 mb-2 sm:mb-3 text-[13px] sm:text-[15px] focus:outline-none"
              />

              <input
                type="text"
                name="address"
                value={form.address}
                onChange={handleChange}
                placeholder="Address"
                className="w-full h-8 sm:h-10 rounded-[8px] border border-[#E0E0E0] px-2 sm:px-3 mb-2 sm:mb-3 text-[13px] sm:text-[15px] focus:outline-none"
              />

              <input
                type="text"
                name="apartment"
                value={form.apartment}
                onChange={handleChange}
                placeholder="Apartment, suite, etc. (optional)"
                className="w-full h-8 sm:h-10 rounded-[8px] border border-[#E0E0E0] px-2 sm:px-3 mb-2 sm:mb-3 text-[13px] sm:text-[15px] focus:outline-none"
              />

              <input
                type="text"
                name="transport"
                value={form.transport}
                onChange={handleChange}
                placeholder="Transport"
                className="w-full h-8 sm:h-10 rounded-[8px] border border-[#E0E0E0] px-2 sm:px-3 mb-2 sm:mb-3 text-[13px] sm:text-[15px] focus:outline-none"
              />

              <div className="flex flex-col sm:flex-row gap-2 mb-2 sm:mb-3">
                <div className="w-full sm:w-1/2 flex items-center gap-1">
                  <input
                    type="text"
                    name="city"
                    value={form.city}
                    onChange={handleChange}
                    placeholder="City"
                    className={`w-full h-8 sm:h-10 rounded-[8px] border ${
                      errors.city ? "border-red-500" : "border-[#E0E0E0]"
                    } px-2 sm:px-3 text-[13px] sm:text-[15px] focus:outline-none`}
                    required
                  />
                  <span className="text-red-600 text-base sm:text-lg">*</span>
                </div>
                <input
                  type="text"
                  name="pin"
                  value={form.pin}
                  onChange={handleChange}
                  placeholder="PIN code"
                  className="w-full sm:w-1/2 h-8 sm:h-10 rounded-[8px] border border-[#E0E0E0] px-2 sm:px-3 text-[13px] sm:text-[15px] focus:outline-none"
                />
              </div>

              <div className="flex flex-col sm:flex-row gap-2 mb-2 sm:mb-3">
                <div className="w-full sm:w-1/2 flex items-center gap-1">
                  <input
                    type="text"
                    name="phone"
                    value={form.phone}
                    onChange={handleChange}
                    placeholder="Phone number"
                    className={`w-full h-8 sm:h-10 rounded-[8px] border ${
                      errors.phone ? "border-red-500" : "border-[#E0E0E0]"
                    } px-2 sm:px-3 text-[13px] sm:text-[15px] focus:outline-none`}
                    required
                  />
                  <span className="text-red-600 text-base sm:text-lg">*</span>
                </div>
                {/* Optional secondary phone number */}
                <input
                  type="text"
                  name="phone2"
                  value={form.phone2}
                  onChange={handleChange}
                  placeholder="Additional phone number (optional)"
                  className="w-full sm:w-1/2 h-8 sm:h-10 rounded-[8px] border border-[#E0E0E0] px-2 sm:px-3 text-[13px] sm:text-[15px] focus:outline-none"
                />
              </div>

              {/* Custom Requirements (Mobile Only) */}
              <div className="block lg:hidden w-full min-h-[135px] sm:min-h-[155px] rounded-[12px] border-2 border-[#021137] bg-white p-2.5 sm:p-3.5 flex flex-col mb-2">
                <div className="text-[15px] sm:text-[17px] lg:text-[18px] font-semibold mb-2 sm:mb-2.5 text-[#021137]">
                  Custom Requirements
                </div>
                <textarea
                  className="w-full flex-1 text-[13px] sm:text-[15px] focus:outline-none resize-none rounded-[12px] border border-[#818181] p-1.5 sm:p-2.5"
                  name="requirements"
                  value={form.requirements}
                  onChange={handleChange}
                  placeholder='e.g. "Need shirts packed without boxes," "Delivery required by 10th June," or "Separate sizes in labeled cartons."'
                />
              </div>
            </div>

            <button
              type="submit"
              disabled={isSubmitting}
              className={`flex w-full h-[36px] sm:h-[44px] p-[8px] sm:p-[10px] justify-center items-center gap-2 rounded-[12px] ${
                isSubmitting ? "bg-gray-400" : "bg-[#021137]"
              } text-white text-[16px] sm:text-[20px] lg:text-[22px] font-semibold mt-3 sm:mt-4 transition-colors`}
              style={{ letterSpacing: "-0.88px" }}
            >
              {isSubmitting ? "Submitting..." : "Submit Order"}
            </button>
          </form>

          {/* Right Side: Order Summary & Custom Requirements */}
          <div className="flex flex-col gap-3 sm:gap-4 w-full lg:w-auto">
            {/* Order Summary Container */}
            <div className="w-full lg:w-[522px] h-fit flex-shrink-0 rounded-xl border border-[#021137] bg-white p-3 sm:p-5">
              <h2 className="text-lg sm:text-[1.35rem] font-semibold mb-3 sm:mb-5 text-[#021137]">
                Order Summary
              </h2>
              <div className="mb-4">
                <h3 className="font-medium text-sm sm:text-base mb-2 text-[#021137]">
                  Items ({cart.length})
                </h3>
              </div>
              <div className="space-y-2 sm:space-y-3 text-sm sm:text-[1.08rem]">
                <div className="flex justify-between font-bold text-lg border-t-2 border-[#021137] pt-3 text-[#021137]">
                  <span>Total</span>
                  <span className="text-[#021137]">
                    ₹{total.toLocaleString("en-IN")}
                  </span>
                </div>
              </div>
              <div className="mt-3 sm:mt-5 p-2 sm:p-3 bg-yellow-50 border border-yellow-200 rounded-lg">
                <p className="text-xs sm:text-sm text-yellow-800 font-medium">
                  Note: The above prices are tentative and not fixed. Final
                  pricing will be confirmed upon order confirmation.
                </p>
              </div>
            </div>

            {/* Custom Requirements (Desktop Only) */}
            <div className="hidden lg:flex w-full lg:w-[524px] min-h-[135px] sm:min-h-[155px] rounded-[12px] border-2 border-[#021137] bg-white p-2.5 sm:p-3.5 flex-col">
              <div className="text-[15px] sm:text-[17px] lg:text-[18px] font-semibold mb-2 sm:mb-2.5 text-[#021137]">
                Custom Requirements
              </div>
              <textarea
                className="w-full flex-1 text-[13px] sm:text-[15px] focus:outline-none resize-none rounded-[12px] border border-[#818181] p-1.5 sm:p-2.5"
                name="requirements"
                value={form.requirements}
                onChange={handleChange}
                placeholder='e.g. "Need shirts packed without boxes," "Delivery required by 10th June," or "Separate sizes in labeled cartons."'
              />
            </div>
          </div>
        </div>
      </div>
      <Footer />
      <QuickEnquiry />
      
      {/* Click outside to close dropdown */}
      {showDropdown && (
        <div
          className="fixed inset-0 z-40"
          onClick={() => setShowDropdown(false)}
        />
      )}
    </div>
  );
};

export default OrderSummaryPage;