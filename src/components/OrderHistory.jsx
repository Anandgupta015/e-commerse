import React, { useState, useEffect } from "react";
import toast from "react-hot-toast";

export default function OrderHistory({ user }) {
  const [orders, setOrders] = useState([]);

  useEffect(() => {
    if (!user) return;
    const fetchOrders = async () => {
      try {
        const res = await fetch(`http://localhost:8080/orders/${user.email}`);
        const data = await res.json();
        if (res.ok) setOrders(data);
        else toast.error("Failed to fetch orders");
      } catch (err) {
        toast.error("Server error");
      }
    };
    fetchOrders();
  }, [user]);

  if (!orders || orders.length === 0) return <p className="text-center mt-6">No orders yet</p>;

  return (
    <div className="max-w-7xl mx-auto p-4">
      <h2 className="text-2xl font-bold mb-4 text-center">Order History</h2>
      <div className="flex flex-col gap-4">
        {orders.map(order => (
          <div key={order.id} className="bg-white shadow-md rounded-lg p-4">
            <div className="flex justify-between mb-2">
              <span><strong>Order ID:</strong> {order.id}</span>
              <span><strong>Date:</strong> {order.date}</span>
            </div>
            <div>
              {order.items.map(item => (
                <div key={item.id} className="flex justify-between py-1 border-b">
                  <span>{item.title} x {item.qty}</span>
                  <span>₹{item.price * item.qty}</span>
                </div>
              ))}
            </div>
            <div className="text-right font-bold mt-2">Total: ₹{order.total}</div>
          </div>
        ))}
      </div>
    </div>
  );
}
