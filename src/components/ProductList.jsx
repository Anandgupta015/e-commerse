import React from "react";
import ProductCard from "./ProductCard";

export default function ProductList({products, addToCart, toggleWishlist, wishlist}) {
  return (
    <div className="max-w-7xl mx-auto grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6 my-4">
      {products.map(p=>(
        <ProductCard key={p.id} product={p} addToCart={addToCart} toggleWishlist={toggleWishlist} wishlist={wishlist}/>
      ))}
    </div>
  )
}
