import React from "react";

export default function Wishlist({wishlist, addToCart, removeFromWishlist}) {
  if(wishlist.length === 0) return <p className="text-center mt-6">Your wishlist is empty</p>;

  return (
    <div className="max-w-7xl mx-auto grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6 my-4">
      {wishlist.map(item => (
        <div key={item.id} className="bg-white shadow-md rounded-lg p-4 flex flex-col">
          <img src={item.image} alt={item.title} className="w-full h-48 object-cover rounded"/>
          <h3 className="font-semibold mt-2">{item.title}</h3>
          <p className="text-teal-600 font-bold">₹{item.price}</p>
          <div className="mt-2 flex gap-2">
            <button 
              className="bg-teal-600 text-white px-2 py-1 rounded hover:bg-teal-700" 
              onClick={()=>addToCart(item)}
            >
              Add to Cart
            </button>
            <button 
              className="bg-red-500 text-white px-2 py-1 rounded hover:bg-red-600" 
              onClick={()=>removeFromWishlist(item.id)}
            >
              Remove
            </button>
          </div>
        </div>
      ))}
    </div>
  )
}
