"use client";

import { useRouter } from "next/navigation";
import { useEffect, useState } from "react";

export default function AdminOrders() {
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loggedIn, setLoggedIn] = useState(false);
  const [showAddProduct, setShowAddProduct] = useState(false);
  const [price, setPrice] = useState(""); // এখানে শুধু দামের স্টেট রাখা হয়েছে
  const [image1, setImage1] = useState(null); // ফাইল ইনপুটের জন্য নতুন স্টেট
  const [image2, setImage2] = useState(null); // ফাইল ইনপুটের জন্য নতুন স্টেট
  const [productMessage, setProductMessage] = useState("");
  const router = useRouter();

  useEffect(() => {
    const checkLogin = localStorage.getItem("isLoggedIn");
    if (checkLogin === "true") {
      setLoggedIn(true);
      fetchOrders();
    }
  }, []);

  const fetchOrders = async () => {
    setLoading(true);
    try {
      const res = await fetch("/api/orders");
      if (res.ok) {
        const data = await res.json();
        setOrders(data.data);
      } else {
        console.error("Failed to fetch orders:", res.statusText);
      }
    } catch (error) {
      console.error("Error fetching orders:", error);
    } finally {
      setLoading(false);
    }
  };

  const handleLogin = async (e) => {
    e.preventDefault();
    try {
      const res = await fetch("/api/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email, password }),
      });
      const data = await res.json();
      if (data.success) {
        setLoggedIn(true);
        localStorage.setItem("isLoggedIn", "true");
        fetchOrders();
      } else {
        alert("Invalid credentials");
      }
    } catch (error) {
      alert("Login failed");
    }
  };

  const handleProductSubmit = async (e) => {
    e.preventDefault();
    setProductMessage("পণ্য যুক্ত হচ্ছে...");

    // ছবি এবং দামের ভ্যালিডেশন
    if (!image1 || !price) {
      setProductMessage("প্রথম ছবি এবং দাম আবশ্যক।");
      return;
    }

    const formData = new FormData();
    formData.append("image1", image1);
    if (image2) {
      formData.append("image2", image2);
    }
    formData.append("price", price);

    try {
      const res = await fetch("/api/products", {
        method: "POST",
        body: formData, // JSON-এর পরিবর্তে FormData পাঠানো হচ্ছে
      });
      const data = await res.json();
      if (data.success) {
        setProductMessage("পণ্য সফলভাবে যুক্ত হয়েছে!");
        setPrice("");
        setImage1(null);
        setImage2(null);
      } else {
        setProductMessage(`পণ্য যুক্ত করতে ব্যর্থ: ${data.message}`);
      }
    } catch (error) {
      setProductMessage("পণ্য যুক্ত করতে সমস্যা হয়েছে।");
    }
  };

  if (!loggedIn) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gray-100 p-4">
        <form
          onSubmit={handleLogin}
          className="p-6 sm:p-8 bg-white rounded-lg shadow-md w-full max-w-sm"
        >
          <h2 className="text-xl text-amber-400 sm:text-2xl font-bold text-center mb-4 sm:mb-6">
            Admin Login
          </h2>
          <div className="mb-4">
            <label className=" text-black font-light block text-sm font-medium text-gray-700">
              Email
            </label>
            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="mt-1 block w-full rounded-md border-gray-300 shadow-sm p-2 border text-black font-light "
              required
            />
          </div>
          <div className="mb-4">
            <label className="block text-sm font-medium text-gray-700">
              Password
            </label>
            <input
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className="mt-1 block w-full rounded-md border-gray-300 shadow-sm p-2 border text-black font-light "
              required
            />
          </div>
          <button
            type="submit"
            className="w-full bg-blue-600 text-white font-bold py-2 px-4 rounded-md"
          >
            Login
          </button>
        </form>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-100 p-4 sm:p-8">
      <header className="flex flex-col sm:flex-row justify-between items-center mb-4 sm:mb-6">
        <h1 className="text-2xl text-amber-400 sm:text-3xl font-bold mb-2 sm:mb-0">
          Admin Dashboard
        </h1>
        <div className="flex space-x-2">
          <button
            onClick={() => setShowAddProduct(!showAddProduct)}
            className="bg-green-500 text-white font-bold py-2 px-4 rounded-md"
          >
            {showAddProduct ? "Cancel" : "Add Product"}
          </button>
          <button
            onClick={() => {
              setLoggedIn(false);
              localStorage.removeItem("isLoggedIn");
              router.push("/orders");
            }}
            className="bg-red-500 text-white font-bold py-2 px-4 rounded-md"
          >
            Logout
          </button>
        </div>
      </header>

      {showAddProduct && (
        <div className="bg-white p-4 sm:p-6 rounded-lg shadow-md mb-6">
          <h2 className="text-xl sm:text-2xl font-semibold mb-3 sm:mb-4">
            Add New Product
          </h2>
          <form onSubmit={handleProductSubmit} className="space-y-4">
            <div>
              <label className="block text-sm font-medium text-gray-700">
                Image 1 (from PC) *
              </label>
              <input
                type="file"
                onChange={(e) => setImage1(e.target.files[0])}
                className="mt-1 block w-full rounded-md border-gray-300 shadow-sm p-2 border"
                required
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700">
                Image 2 (from PC) (Optional)
              </label>
              <input
                type="file"
                onChange={(e) => setImage2(e.target.files[0])}
                className="mt-1 block w-full rounded-md border-gray-300 shadow-sm p-2 border"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700">
                Price *
              </label>
              <input
                type="number"
                value={price}
                onChange={(e) => setPrice(e.target.value)}
                className="mt-1 block w-full rounded-md border-gray-300 shadow-sm p-2 border"
                required
              />
            </div>
            <button
              type="submit"
              className="bg-blue-600 text-white font-bold py-2 px-4 rounded-md"
            >
              Save Product
            </button>
          </form>
          {productMessage && (
            <p className="mt-4 text-center font-bold">{productMessage}</p>
          )}
        </div>
      )}

      <div className="bg-white p-4 sm:p-6 rounded-lg shadow-md">
        <h2 className="px-3 sm:px-6 py-3 text-left text-xs font-bold text-gray-500 uppercase tracking-wider mb-3 sm:mb-4">
          All Orders
        </h2>
        {loading ? (
          <p>Loading orders...</p>
        ) : (
          <div className="overflow-x-auto">
            <table className="min-w-full divide-y divide-gray-200">
              <thead className="bg-gray-50">
                <tr>
                  <th className="px-3 sm:px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Order ID
                  </th>
                  <th className="px-3 sm:px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Customer Name
                  </th>
                  <th className="px-3 sm:px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Phone
                  </th>
                  <th className="px-3 sm:px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Address
                  </th>

                  <th className="px-3 sm:px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Order Date
                  </th>
                </tr>
              </thead>
              <tbody className="bg-white divide-y divide-gray-200">
                {orders.map((order) => (
                  <tr key={order._id}>
                    <td className="px-3 sm:px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                      {order._id}
                    </td>
                    <td className="px-3 sm:px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                      {order.name}
                    </td>
                    <td className="px-3 sm:px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                      {order.phone}
                    </td>
                    <td className="px-3 sm:px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                      {order.address}
                    </td>
                    <td className="px-3 sm:px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                      {new Date(order.orderDate).toLocaleDateString()}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </div>
  );
}
