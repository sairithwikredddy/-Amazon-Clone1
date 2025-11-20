import React from "react";

const Header = ({ cartCount }) => {
  return (
    <header className="header">
      <div className="header-left">
        <div className="logo">
          <span className="logo-main">amazon</span>
          <span className="logo-sub">.clone</span>
        </div>
        <div className="location">
          <span className="small">Deliver to</span>
          <span className="bold">Your Location</span>
        </div>
      </div>

      <div className="search-bar">
        <select className="search-select">
          <option>All</option>
          <option>Electronics</option>
          <option>Mobiles</option>
          <option>Fashion</option>
        </select>
        <input
          className="search-input"
          placeholder="Search Amazon Clone"
        />
        <button className="search-button">🔍</button>
      </div>

      <div className="header-right">
        <div className="account">
          <span className="small">Hello, User</span>
          <span className="bold">Account &amp; Lists</span>
        </div>
        <div className="orders">
          <span className="small">Returns</span>
          <span className="bold">&amp; Orders</span>
        </div>
        <div className="cart">
          <span className="cart-count">{cartCount}</span>
          <span>🛒 Cart</span>
        </div>
      </div>
    </header>
  );
};

export default Header;
