export default function CheckoutModal({total, onClose, cart, setOrders, setCart}) {
  const handleBuy = () => {
    const order = {
      id: Date.now(),
      items: [...cart],
      total,
      date: new Date().toLocaleString()
    };
    setOrders(prev => [...prev, order]); // Save order
    setCart([]); // Empty cart
    toast.success("Order placed successfully!");
    onClose();
  }

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex justify-center items-center z-50">
      <div className="bg-white p-6 rounded-lg w-80">
        <h3 className="text-xl font-bold mb-2">Checkout</h3>
        <p className="mb-4">Your total is <strong>₹{total}</strong></p>
        <button className="bg-teal-600 text-white px-4 py-2 rounded mr-2" onClick={handleBuy}>Pay Now</button>
        <button className="bg-gray-300 px-4 py-2 rounded" onClick={onClose}>Cancel</button>
      </div>
    </div>
  )
}
