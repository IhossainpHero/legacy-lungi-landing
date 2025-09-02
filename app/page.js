"use client";

import Image from "next/image";
import { useEffect, useState } from "react";
import banner from "./assets/banner.jpg";
export default function Home() {
  const [product, setProduct] = useState(null);
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    address: "",
    shipping: "in_dhaka",
    orderItems: {
      product: "2ps   Lungi combo",
      price: 0,
      subtotal: 0,
      shipping_cost: 110,
      total: 0,
    },
  });
  const [message, setMessage] = useState("");

  // কম্পোনেন্ট লোড হওয়ার সাথে সাথে পণ্য লোড করার জন্য useEffect
  useEffect(() => {
    async function fetchProduct() {
      try {
        const res = await fetch("/api/products");
        const data = await res.json();
        if (data.success && data.data.length > 0) {
          const fetchedProduct = data.data[0];
          setProduct(fetchedProduct);
          const initialPrice = fetchedProduct.price;
          const initialShipping = formData.shipping === "in_dhaka" ? 110 : 130;
          setFormData((prevData) => ({
            ...prevData,
            orderItems: {
              product: "2ps  Lungi combo",
              price: initialPrice,
              subtotal: initialPrice,
              shipping_cost: initialShipping,
              total: initialPrice + initialShipping,
            },
          }));
        }
      } catch (error) {
        console.error("Error fetching product:", error);
      }
    }
    fetchProduct();
  }, []);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prevData) => ({
      ...prevData,
      [name]: value,
    }));
  };

  const handleShippingChange = (e) => {
    const shippingType = e.target.value;
    const shippingCost = shippingType === "in_dhaka" ? 70 : 130;
    setFormData((prevData) => ({
      ...prevData,
      shipping: shippingType,
      orderItems: {
        ...prevData.orderItems,
        shipping_cost: shippingCost,
        total: prevData.orderItems.subtotal + shippingCost,
      },
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setMessage("অর্ডার প্রসেস হচ্ছে...");

    try {
      const res = await fetch("/api/orders", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(formData),
      });

      const data = await res.json();
      if (data.success) {
        setMessage("অর্ডার সফল হয়েছে! খুব শীঘ্রই আপনার সাথে যোগাযোগ করা হবে।");
        setFormData({
          name: "",
          email: "",
          phone: "",
          address: "",
          shipping: "in_dhaka",
          orderItems: {
            product: "2ps Lungi combo",
            price: product.price,
            subtotal: product.price,
            shipping_cost: 110,
            total: product.price + 70,
          },
        }); // Clear form
      } else {
        setMessage(`অর্ডার ব্যর্থ হয়েছে: ${data.message}`);
      }
    } catch (error) {
      setMessage("অর্ডার করতে সমস্যা হয়েছে। অনুগ্রহ করে আবার চেষ্টা করুন।");
      console.error(error);
    }
  };

  // পণ্য লোড না হওয়া পর্যন্ত লোডিং মেসেজ দেখাবে
  if (!product) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gray-100">
        <p>Loading product...</p>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-100 p-4 sm:p-8">
      {/* Banner Section inside a header tag */}
      <header className="mb-4 sm:mb-8">
        <Image
          src={banner} // Change this to your banner image path
          alt="Promotional Banner"
          width={1702}
          height={630}
          layout="responsive"
          className="rounded-lg shadow-md"
        />
      </header>
      <main className="container mx-auto bg-white p-4 sm:p-6 rounded-lg shadow-lg">
        {/* Product Section */}
        <div className="text-center mb-6 sm:mb-8">
          {product.image1 && (
            <Image
              src={product.image1}
              alt="Lungi"
              width={400}
              height={400}
              className="mx-auto rounded"
            />
          )}
          {product.image2 && (
            <Image
              src={product.image2}
              alt="Lungi"
              width={400}
              height={400}
              className="mx-auto rounded mt-4"
            />
          )}
          <h1 className="text-gray-700 text-xl sm:text-2xl font-bold mt-4">
            2 pieces Lungi combo
          </h1>
          <p className="text-gray-600 mt-2">৳{product.price}</p>
        </div>

        {/* Order Form Section */}
        <div className="border-t-4 border-dashed border-red-500 pt-6 sm:pt-8">
          <h2 className="text-center text-xl sm:text-2xl font-bold text-gray-800 mb-4 sm:mb-6">
            অর্ডার করতে নিচের ফর্মটি পূরণ করুন
          </h2>
          <form
            onSubmit={handleSubmit}
            className="flex flex-col lg:flex-row gap-4 sm:gap-8"
          >
            {/* Billing Details */}
            <div className="flex-1">
              <h3 className="text-center text-xl sm:text-2xl font-bold text-gray-800 mb-4 sm:mb-6">
                Billing details
              </h3>
              <div className="space-y-3 sm:space-y-4">
                <div>
                  <label
                    htmlFor="name"
                    className="block text-sm font-medium text-gray-700"
                  >
                    নাম লিখুন *
                  </label>
                  <input
                    type="text"
                    name="name"
                    id="name"
                    value={formData.name}
                    onChange={handleChange}
                    required
                    placeholder="আপনার নাম"
                    className="mt-1 block w-full rounded-md border-gray-300 shadow-sm p-2 border text-black font-light "
                  />
                </div>
                <div>
                  <label
                    htmlFor="email"
                    className="block text-sm font-medium text-gray-700"
                  >
                    ইমেইল{" "}
                    <span className="text-xs text-red-700">
                      (বাধ্যতামূলক নয়)
                    </span>
                  </label>
                  <input
                    type="email"
                    name="email"
                    id="email"
                    value={formData.email}
                    onChange={handleChange}
                    placeholder="আপনার ইমেইল"
                    className="mt-1 block w-full rounded-md border-gray-300 shadow-sm p-2 border text-black font-light "
                  />
                </div>
                <div>
                  <label
                    htmlFor="address"
                    className="block text-sm font-medium text-gray-700"
                  >
                    ঠিকানা লিখুন *
                  </label>
                  <input
                    type="text"
                    name="address"
                    id="address"
                    value={formData.address}
                    onChange={handleChange}
                    required
                    placeholder="থানা+জেলা নাম লিখুন"
                    className="mt-1 block w-full rounded-md border-gray-300 shadow-sm p-2 border text-black font-light "
                  />
                </div>
                <div>
                  <label
                    htmlFor="phone"
                    className="block text-sm font-medium text-gray-700"
                  >
                    মোবাইল নাম্বার লিখুন *
                  </label>
                  <input
                    type="tel"
                    name="phone"
                    id="phone"
                    value={formData.phone}
                    onChange={handleChange}
                    required
                    placeholder="আপনার মোবাইল নাম্বার"
                    className="mt-1 block w-full rounded-md border-gray-300 shadow-sm p-2 border text-black font-light "
                  />
                </div>
              </div>

              {/* Shipping Section */}
              <div className="mt-6 sm:mt-8">
                <h3 className="text-lg text-gray-700 font-semibold mb-3 sm:mb-4">
                  Shipping
                </h3>
                <div className="space-y-2">
                  <label className="flex items-center space-x-2">
                    <input
                      type="radio"
                      name="shipping"
                      value="out_dhaka"
                      checked={formData.shipping === "out_dhaka"}
                      onChange={handleShippingChange}
                      className="form-radio text-red-600"
                    />
                    <span className="text-sm font-medium text-gray-700">
                      ঢাকার বাহিরে:
                    </span>
                    <span className="text-sm font-medium text-gray-700">
                      130৳
                    </span>
                  </label>
                  <label className="flex items-center space-x-2">
                    <input
                      type="radio"
                      name="shipping"
                      value="in_dhaka"
                      checked={formData.shipping === "in_dhaka"}
                      onChange={handleShippingChange}
                      className="form-radio text-red-600"
                    />
                    <span className="text-sm font-medium text-gray-700">
                      ঢাকার ভিতরে:
                    </span>
                    <span className="text-sm font-medium text-gray-700">
                      110৳
                    </span>
                  </label>
                </div>
              </div>
            </div>

            {/* Your Order Summary */}
            <div className="flex-1 bg-gray-50 p-4 sm:p-6 rounded-md">
              <h3 className="text-lg font-medium text-gray-700 mb-3 sm:mb-4">
                Your order
              </h3>
              <div className="space-y-2 text-sm sm:text-base">
                <div className="flex justify-between items-center font-medium">
                  <span className="text-gray-700">Product</span>
                  <span className="text-gray-700">Subtotal</span>
                </div>
                <div className="flex justify-between items-center">
                  <div className="flex items-center space-x-2">
                    <Image
                      src={product.image1}
                      alt="Product"
                      width={50}
                      height={50}
                      className="rounded"
                    />
                    <span className="text-gray-700">2ps Lungi combo × 1</span>
                  </div>
                  <span className="text-gray-700">
                    ৳{formData.orderItems.price}
                  </span>
                </div>
                <div className="flex justify-between font-medium">
                  <span className="text-gray-700">Subtotal</span>
                  <span className="text-gray-700">
                    ৳{formData.orderItems.subtotal}
                  </span>
                </div>
                <div className="flex justify-between font-medium">
                  <span className="text-gray-700">Shipping</span>
                  <span className="text-gray-700">
                    ৳{formData.orderItems.shipping_cost}
                  </span>
                </div>
                <div className="flex justify-between font-bold text-red-600 border-t pt-2">
                  <span className="text-gray-700">Total</span>
                  <span className="text-gray-700">
                    ৳{formData.orderItems.total}
                  </span>
                </div>
              </div>

              <div className="mt-6">
                <h3 className="text-lg text-gray-700 font-semibold mb-2">
                  Cash on delivery
                </h3>
                <div className="bg-white p-4 rounded-md border text-center">
                  <p className="text-gray-700">Pay with cash upon delivery.</p>
                </div>
              </div>

              <div className="mt-4 text-center">
                <button
                  type="submit"
                  className="w-full bg-red-600 text-white font-bold py-3 px-6 rounded-md hover:bg-red-700"
                >
                  Place Order ৳{formData.orderItems.total}
                </button>
              </div>
            </div>
          </form>
          {message && (
            <div
              className="mt-4 p-4 text-center rounded-md text-white font-bold"
              style={{
                backgroundColor: message.includes("সফল") ? "green" : "red",
              }}
            >
              {message}
            </div>
          )}
        </div>
      </main>
    </div>
  );
}
