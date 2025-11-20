import React from "react";

const ProductCard = ({ product, addToCart }) => {
  return (
    <div className="product-card">
      <img
        src={product.image}
        alt={product.title}
        className="product-image"
      />
      <h3 className="product-title">{product.title}</h3>
      <p className="product-brand">{product.brand}</p>
      <div className="product-rating">
        {"★".repeat(product.rating)}{" "}
        <span className="rating-count">({product.ratingCount})</span>
      </div>
      <div className="product-price">
        ₹{product.price.toLocaleString("en-IN")}
        <span className="product-mrp">
          MRP: ₹{product.mrp.toLocaleString("en-IN")}
        </span>
      </div>
      <button className="add-btn" onClick={() => addToCart(product)}>
        Add to Cart
      </button>
    </div>
  );
};

export default ProductCard;
