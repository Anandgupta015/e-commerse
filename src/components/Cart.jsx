import React, { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";

export default function Cart({ products, cart, onClose, updateQty, removeFromCart, handleBuy }) {
  
  // Items with product info
  const items = cart.map(c => {
    const prod = products.find(p => p.id === c.id);
    return { ...prod, qty: c.qty, selected: true };
  });

  // Local state to track selected items
  const [selectedItems, setSelectedItems] = useState(items);

  // Sync cart changes with local selectedItems
  useEffect(() => {
    const synced = cart.map(c => {
      const prod = products.find(p => p.id === c.id);
      const prev = selectedItems.find(i => i.id === c.id);
      return { ...prod, qty: c.qty, selected: prev ? prev.selected : true };
    });
    setSelectedItems(synced);
  }, [cart, products]);

  // Toggle select item
  const toggleSelect = (id) => {
    setSelectedItems(selectedItems.map(it =>
      it.id === id ? { ...it, selected: !it.selected } : it
    ));
  };

  // Calculate total of selected items only
  const total = selectedItems
    .filter(it => it.selected)
    .reduce((s, it) => s + it.price * it.qty, 0);

  // Handle buy only for selected items
  const handleBuySelected = () => {
    const selected = selectedItems.filter(it => it.selected);
    if(selected.length === 0){
      alert("Please select at least one item to buy");
      return;
    }
    handleBuy(selected);
  };

  return (
    <AnimatePresence>
      <motion.div 
        className="fixed inset-0 bg-black bg-opacity-40 flex justify-end z-50"
        initial={{opacity:0}} animate={{opacity:1}} exit={{opacity:0}}
      >
        <motion.div 
          className="w-80 bg-white h-full p-4 flex flex-col relative"
          initial={{x:'100%'}} animate={{x:0}} exit={{x:'100%'}} transition={{duration:0.3}}
        >
          <button className="self-end text-gray-600 hover:text-gray-900 mb-2" onClick={onClose}>Close</button>
          <h3 className="font-bold text-lg mb-2">Your Cart</h3>

          {selectedItems.length === 0 && <p>Cart is empty</p>}

          {selectedItems.map(it => (
            <div key={it.id} className="flex gap-2 items-center mb-2">
              <input
                type="checkbox"
                checked={it.selected}
                onChange={() => toggleSelect(it.id)}
                className="w-4 h-4"
              />
              <img src={it.image} alt={it.title} className="w-16 h-16 object-cover rounded"/>
              <div className="flex-1">
                <strong>{it.title}</strong>
                <div className="text-gray-600">₹{it.price}</div>
                <div className="flex items-center gap-1 mt-1">
                  <button className="px-2 bg-gray-200 rounded" onClick={()=>updateQty(it.id,it.qty-1)}>-</button>
                  <span>{it.qty}</span>
                  <button className="px-2 bg-gray-200 rounded" onClick={()=>updateQty(it.id,it.qty+1)}>+</button>
                  <button className="ml-2 text-red-500" onClick={()=>removeFromCart(it.id)}>Remove</button>
                </div>
              </div>
            </div>
          ))}

          <hr className="my-2"/>

          <div className="flex justify-between items-center font-bold mt-2">
            <span>Total: ₹{total}</span>
            <button 
              className="bg-teal-600 text-white px-3 py-1 rounded hover:bg-teal-700"
              onClick={handleBuySelected}
            >
              Buy Now
            </button>
          </div>
        </motion.div>
      </motion.div>
    </AnimatePresence>
  )
}
