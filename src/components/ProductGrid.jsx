import React from "react";
import ProductCard from "./ProductCard";

const ProductGrid = ({ products, addToCart }) => {
  return (
    <section className="products-section">
      <h2>Best Sellers</h2>
      <div className="product-grid">
        {products.map((p) => (
          <ProductCard key={p.id} product={p} addToCart={addToCart} />
        ))}
      </div>
    </section>
  );
};

export default ProductGrid;
