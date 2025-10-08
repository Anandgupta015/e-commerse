import React from "react";
import { motion, AnimatePresence } from "framer-motion";

export default function CheckoutSummary({items, onClose, onPay}) {
  const total = items.reduce((s,it)=>s + it.price*it.qty,0);

  return (
    <AnimatePresence>
      <motion.div className="fixed inset-0 bg-black bg-opacity-40 flex justify-center items-center z-50"
        initial={{opacity:0}} animate={{opacity:1}} exit={{opacity:0}}
      >
        <motion.div className="bg-white p-6 rounded w-96"
          initial={{y:50}} animate={{y:0}} exit={{y:50}}
        >
          <h3 className="text-xl font-bold mb-4">Checkout Summary</h3>
          {items.map(it=>(
            <div key={it.id} className="flex justify-between mb-2">
              <span>{it.title} x {it.qty}</span>
              <span>₹{it.price * it.qty}</span>
            </div>
          ))}
          <hr className="my-2"/>
          <div className="flex justify-between font-bold mb-4">
            <span>Total:</span>
            <span>₹{total}</span>
          </div>
          <div className="flex justify-end gap-2">
            <button onClick={onClose} className="px-3 py-1 rounded bg-gray-200 hover:bg-gray-300">Cancel</button>
            <button onClick={onPay} className="px-3 py-1 rounded bg-teal-600 text-white hover:bg-teal-700">Pay Now</button>
          </div>
        </motion.div>
      </motion.div>
    </AnimatePresence>
  )
}
