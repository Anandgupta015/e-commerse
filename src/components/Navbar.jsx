import React from "react";
import { FaShoppingCart, FaHeart } from "react-icons/fa";

export default function Navbar({cartCount, wishlistCount, onOpenCart, user, onLogout, onLogin}) {
  return (
    <nav className="sticky top-0 z-50 bg-white shadow-md">
      <div className="max-w-7xl mx-auto px-4 py-3 flex justify-between items-center">
        <h1 className="text-2xl font-bold text-teal-600 cursor-pointer" onClick={()=>window.scrollTo(0,0)}>
          My Shop
        </h1>

        <div className="flex items-center gap-4">
          {user && (
            <>
              {/* Wishlist Icon */}
              <div className="relative cursor-pointer" onClick={()=>onLogin && onLogin("wishlist")}>
                <FaHeart className="text-gray-600 text-xl"/>
                {wishlistCount>0 && 
                  <span className="absolute -top-2 -right-2 bg-red-500 text-white rounded-full text-xs w-5 h-5 flex items-center justify-center">
                    {wishlistCount}
                  </span>
                }
              </div>

              {/* Cart Icon */}
              <div className="relative cursor-pointer" onClick={onOpenCart}>
                <FaShoppingCart className="text-gray-600 text-xl"/>
                {cartCount>0 &&
                  <span className="absolute -top-2 -right-2 bg-teal-600 text-white rounded-full text-xs w-5 h-5 flex items-center justify-center">
                    {cartCount}
                  </span>
                }
              </div>

              {/* Logout Button */}
              <button 
                onClick={onLogout} 
                className="ml-4 px-3 py-1 bg-red-500 text-white rounded hover:bg-red-600"
              >
                Logout
              </button>
            </>
          )}

          {!user && (
            <button 
              onClick={onLogin} 
              className="ml-4 px-3 py-1 bg-teal-600 text-white rounded hover:bg-teal-700"
            >
              Login
            </button>
          )}
        </div>
      </div>
    </nav>
  )
}
