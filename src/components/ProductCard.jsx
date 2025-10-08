import React from "react";
import { FaHeart } from "react-icons/fa";

export default function ProductCard({product, addToCart, toggleWishlist, wishlist}) {
  const isFav = wishlist.find(i=>i.id===product.id);
  
  return (
    <div className="bg-white rounded-lg shadow-md overflow-hidden flex flex-col hover:shadow-xl transition-all duration-300 relative">
      <img src={product.image} alt={product.title} className="w-full h-48 object-cover"/>
      <div className="p-4 flex flex-col flex-1">
        <div className="flex justify-between items-start">
          <h3 className="font-semibold text-lg">{product.title}</h3>
          <FaHeart 
            className={`cursor-pointer ${isFav?'text-red-500':'text-gray-300'} hover:text-red-500`} 
            onClick={()=>toggleWishlist(product)}
          />
        </div>
        <p className="text-teal-600 font-bold mt-1">₹{product.price}</p>
        <p className="text-gray-600 text-sm mt-1 flex-1">{product.description}</p>
        <button 
          className="bg-teal-600 text-white py-2 mt-3 rounded hover:bg-teal-700 transition-all"
          onClick={()=>addToCart(product)}
        >
          Add to Cart
        </button>
      </div>
    </div>
  )
}
