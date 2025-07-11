"use client";

import { useState, useMemo } from "react";
import Image from "next/image";
import { Minus, Plus } from "lucide-react";
import Footer from "@/components/shared/Footer";
import SolidHeader from "@/components/shared/SolidHeader";
import QuickEnquiry from "@/components/shared/QuickEnquiry";
import { MdDelete } from "react-icons/md";

const initialProducts = [
  {
    id: 1,
    name: "Men's Rust Orange Checked Oversized Shirt",
    sku: "SKU: PRT102",
    image: "/home-image1.jpg",
    sizes: {
      XS: { quantity: 3, price: 900 },
      S: { quantity: 2, price: 950 },
      M: { quantity: 2, price: 950 },
      L: { quantity: 2, price: 1000 },
      XL: { quantity: 2, price: 1000 },
      "2XL": { quantity: 2, price: 1050 },
      "3XL": { quantity: 2, price: 1050 },
      "4XL": { quantity: 2, price: 1100 },
    },
  },
  {
    id: 2,
    name: "Men's Blue Striped Regular Fit Shirt",
    sku: "SKU: PRT103",
    image: "/home-image2.jpg",
    sizes: {
      XS: { quantity: 1, price: 1100 },
      S: { quantity: 1, price: 1150 },
      M: { quantity: 2, price: 1150 },
      L: { quantity: 0, price: 1200 },
      XL: { quantity: 1, price: 1200 },
      "2XL": { quantity: 0, price: 1250 },
      "3XL": { quantity: 0, price: 1250 },
      "4XL": { quantity: 0, price: 1300 },
    },
  },
  {
    id: 3,
    name: "Men's Floral Print Slim Fit Shirt",
    sku: "SKU: PRT104",
    image: "/home-image3.jpg",
    sizes: {
      XS: { quantity: 0, price: 1250 },
      S: { quantity: 1, price: 1300 },
      M: { quantity: 1, price: 1300 },
      L: { quantity: 2, price: 1350 },
      XL: { quantity: 1, price: 1350 },
      "2XL": { quantity: 0, price: 1400 },
      "3XL": { quantity: 0, price: 1400 },
      "4XL": { quantity: 0, price: 1450 },
    },
  },
];

const QuantityCounter = ({ quantity, onQuantityChange }) => {
  return (
    <div className="flex items-center gap-1 sm:gap-2">
      <button
        onClick={() => onQuantityChange(-1)}
        className="w-5 h-5 sm:w-8 sm:h-8 flex items-center justify-center rounded-full border border-[#818181] text-xs sm:text-base"
        disabled={quantity === 0}
      >
        <Minus size={12} color="#818181" className="sm:w-[14px] sm:h-[14px]" />
      </button>
      <span className="w-5 sm:w-8 text-center text-[#818181] text-xs sm:text-base">{quantity}</span>
      <button
        onClick={() => onQuantityChange(1)}
        className="w-5 h-5 sm:w-8 sm:h-8 flex items-center justify-center rounded-full border border-[#818181] text-xs sm:text-base"
      >
        <Plus size={12} color="#818181" className="sm:w-[14px] sm:h-[14px]" />
      </button>
    </div>
  );
};

const CartItem = ({ product, onQuantityChange, onDelete }) => {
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
        className="absolute top-2 right-2 z-10 p-1 rounded-full hover:bg-gray-200 sm:hidden"
        onClick={() => onDelete(product.id)}
        aria-label="Delete product"
      >
        <MdDelete size={22} color="#223C7C" />
      </button>
      <div className="flex flex-col sm:flex-row gap-2 sm:gap-4">
        <div className="flex flex-row sm:flex-col gap-2 sm:gap-0 w-full sm:w-[220px]">
          <div className="w-[70px] h-[100px] sm:w-[195px] sm:h-[282px] flex-shrink-0 rounded-md overflow-hidden mx-0 sm:mx-0">
            <Image
              src={product.image}
              alt={product.name}
              width={70}
              height={100}
              className="w-full h-full object-cover"
            />
          </div>
          <div className="flex flex-col justify-center sm:w-[185px] mt-0 sm:mt-2 ml-2 sm:ml-0">
            <h3 className="text-[#252525] text-sm sm:text-lg font-medium leading-normal tracking-[-0.72px] line-clamp-2">
              {product.name}
            </h3>
            <p className="text-xs sm:text-sm text-gray-500 mt-1 sm:mt-0">{product.sku}</p>
          </div>
        </div>

        <div className="flex-1 pt-1 sm:pt-4">
          <div className="hidden sm:block">
            <div className="space-y-4">
              {Object.entries(product.sizes).map(([size, { quantity, price }]) => (
                <div key={size} className="flex items-center justify-start gap-8 h-[24px]">
                  <span className="w-12 text-[#1C1C1C] text-[18px] font-medium leading-normal tracking-[-0.72px]">
                    {size}
                  </span>
                  <div className="ml-8">
                    <QuantityCounter
                      quantity={quantity}
                      onQuantityChange={(delta) =>
                        onQuantityChange(product.id, size, delta)
                      }
                    />
                  </div>
                  <span className="w-20 text-lg text-[#252525] text-right ml-30">₹{price.toLocaleString("en-IN")}</span>
                </div>
              ))}
            </div>
          </div>
          <div className="flex flex-col gap-1 sm:hidden">
            {Object.entries(product.sizes).map(([size, { quantity, price }]) => (
              <div
                key={size}
                className="flex items-center justify-between gap-2 h-[28px]"
              >
                <span className="ml-2 w-8 text-[#1C1C1C] text-xs font-medium tracking-[-0.72px]">{size}</span>
                <div className="flex-1 flex justify-center">
                  <QuantityCounter
                    quantity={quantity}
                    onQuantityChange={(delta) =>
                      onQuantityChange(product.id, size, delta)
                    }
                  />
                </div>
                <span className="mr-2 w-14 text-right text-xs text-[#252525]">₹{price.toLocaleString("en-IN")}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
      <div className="mt-2 sm:mt-4 flex flex-row justify-between items-center w-full sm:w-[740px] h-[32px] sm:h-[39px] px-2 sm:px-3 py-1 sm:py-2 rounded-md bg-[#BAC3D6] text-xs sm:text-base">
        <span className="font-medium text-[#223C7C]">
          Total unit: {totalUnits}
        </span>
        <span className="font-medium text-[#223C7C]">
          Total price: Rs. {totalPrice.toLocaleString("en-IN")}
        </span>
      </div>
      <div className="w-full sm:w-[741px] h-[1px] bg-[#696969] mt-2 sm:mt-4"></div>
      {/* Desktop only: Delete button at bottom right */}
      <button
        className="hidden sm:block absolute bottom-105 right-2 z-10 p-1 rounded-full hover:bg-gray-200"
        onClick={() => onDelete(product.id)}
        aria-label="Delete product"
      >
        <MdDelete size={22} color="#223C7C" />
      </button>
    </div>
  );
};

const OrderSummary = ({ subtotal, retailersDiscount }) => {
  const total = subtotal - retailersDiscount;

  return (
    <div className="w-full sm:w-[522px] h-fit flex-shrink-0 rounded-xl border border-[#223C7C] bg-white p-4 sm:p-6 mt-6 sm:mt-0">
      <h2 className="text-xl sm:text-2xl font-semibold mb-4 sm:mb-6">Order Summary</h2>
      <div className="space-y-3 sm:space-y-4 text-base sm:text-lg">
        <div className="flex justify-between">
          <span>Subtotal</span>
          <span>₹{subtotal.toLocaleString("en-IN")}</span>
        </div>
        <div className="flex justify-between text-[#047857]">
          <span>Retailers Discount (<span className="bg-yellow-200 text-yellow-800 rounded px-1">~</span>37%)</span>
          <span>-₹{retailersDiscount.toLocaleString("en-IN")}</span>
        </div>
        <hr className="my-2 sm:my-4" />
        <div className="flex justify-between font-bold">
          <span>Total</span>
          <span>₹{total.toLocaleString("en-IN")}</span>
        </div>
      </div>

      <div className="mt-4 sm:mt-6 p-3 bg-yellow-50 border border-yellow-200 rounded-lg">
        <p className="text-sm sm:text-base text-yellow-800 font-medium">
          Note: The above prices are tentative and not fixed. Final pricing will be confirmed upon order confirmation.
        </p>
      </div>

      <button className="mt-4 sm:mt-6 w-full h-[40px] sm:h-[46px] flex justify-center items-center gap-2.5 self-stretch rounded-xl bg-[#223C7C] border border-[#818181] text-[#EAEEF3] text-[17px] sm:text-[20px] font-medium leading-[22px] sm:leading-[26px] tracking-[-0.88px]">
        Proceed to Checkout
      </button>
    </div>
  );
};

export default function CartPage() {
  const [products, setProducts] = useState(initialProducts);

  const handleQuantityChange = (productId, size, delta) => {
    setProducts((prevProducts) =>
      prevProducts.map((p) => {
        if (p.id === productId) {
          const newQuantity = (p.sizes[size].quantity || 0) + delta;
          if (newQuantity >= 0) {
            return {
              ...p,
              sizes: {
                ...p.sizes,
                [size]: { ...p.sizes[size], quantity: newQuantity },
              },
            };
          }
        }
        return p;
      })
    );
  };

  const handleDeleteProduct = (productId) => {
    setProducts((prevProducts) => prevProducts.filter((p) => p.id !== productId));
  };

  const { subtotal, retailersDiscount } = useMemo(() => {
    const sub = products.reduce((productAcc, p) => {
      const productSubtotal = Object.values(p.sizes).reduce(
        (sizeAcc, sizeData) => {
          return sizeAcc + sizeData.quantity * sizeData.price;
        },
        0
      );
      return productAcc + productSubtotal;
    }, 0);

    // 37% retailers discount
    const discount = sub * 0.37;

    return { subtotal: sub, retailersDiscount: discount };
  }, [products]);

  return (
    <div className="bg-[#F8F8F8] min-h-screen">
      <SolidHeader />
      <div className="container mx-auto px-2 sm:px-4 py-4 sm:py-8">
        <h1 className="text-xl sm:text-3xl font-bold mb-4 sm:mb-6 text-[#1F3A5C]">Ready Stock</h1>
        <div className="flex flex-col lg:flex-row gap-4 sm:gap-8">
          <div className="w-full lg:w-[741px]">
            <div className="w-full h-[28px] sm:h-[31px] rounded-md bg-[#223C7C] flex items-center px-2 sm:px-4 mb-3 sm:mb-4 text-xs sm:text-base">
              <div className="w-[100px] sm:w-[220px]">
                <span className="sm:block text-white font-bold">Product Details</span>
              </div>
              <div className="hidden sm:flex flex-1 items-center">
                <div className="w-12 flex items-center">
                  <span className="text-white font-bold">Size</span>
                </div>
                <div className="ml-8 flex items-center">
                </div>
                <div className="w-20 flex items-center ml-82">
                  <span className="text-white font-bold">Price</span>
                </div>
              </div>
            </div>
            {/* Mobile only: Size and Price headings below Product Details */}
            <div className="flex sm:hidden w-full px-2 mb-2 text-xs">
              <div className="w-1/3">
                <span className="text-[#223C7C] font-bold">Size</span>
              </div>
              <div className="w-1/3 text-center">
                {/* Counter column intentionally left blank for alignment */}
              </div>
              <div className="w-1/3 text-right pr-2">
                <span className="text-[#223C7C] font-bold">Price</span>
              </div>
            </div>
            {products.map((product) => (
              <CartItem
                key={product.id}
                product={product}
                onQuantityChange={handleQuantityChange}
                onDelete={handleDeleteProduct}
              />
            ))}
          </div>
          <div className="w-full lg:w-auto">
            <OrderSummary subtotal={subtotal} retailersDiscount={retailersDiscount} />
          </div>
        </div>
      </div>
      <Footer />
      <QuickEnquiry />
    </div>
  );
}
