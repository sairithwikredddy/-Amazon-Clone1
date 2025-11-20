import React from "react";

const CartSidebar = ({ cart, removeFromCart, updateQty }) => {
  const subtotal = cart.reduce(
    (sum, item) => sum + item.price * item.qty,
    0
  );
  const totalItems = cart.reduce((sum, item) => sum + item.qty, 0);

  return (
    <aside className="cart-sidebar">
      <h2>Your Cart</h2>
      {cart.length === 0 ? (
        <p>Your cart is empty.</p>
      ) : (
        <>
          <ul className="cart-list">
            {cart.map((item) => (
              <li key={item.id} className="cart-item">
                <div className="cart-item-main">
                  <span className="cart-item-title">{item.title}</span>
                  <span className="cart-item-price">
                    ₹{(item.price * item.qty).toLocaleString("en-IN")}
                  </span>
                </div>
                <div className="cart-item-controls">
                  <button onClick={() => updateQty(item.id, item.qty - 1)}>
                    -
                  </button>
                  <span>{item.qty}</span>
                  <button onClick={() => updateQty(item.id, item.qty + 1)}>
                    +
                  </button>
                  <button
                    className="remove-btn"
                    onClick={() => removeFromCart(item.id)}
                  >
                    Remove
                  </button>
                </div>
              </li>
            ))}
          </ul>
          <div className="cart-summary">
            <p>
              Subtotal ({totalItems} items):{" "}
              <strong>₹{subtotal.toLocaleString("en-IN")}</strong>
            </p>
            <button className="checkout-btn">Proceed to Buy</button>
          </div>
        </>
      )}
    </aside>
  );
};

export default CartSidebar;
