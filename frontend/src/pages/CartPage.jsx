import React, { useState, useEffect } from "react";
import { Link } from "react-router-dom";

function CartPage() {
  const [cartItems, setCartItems] = useState([]);

  useEffect(() => {
    const storedCart = JSON.parse(localStorage.getItem("shoppingCart")) || [];
    // eslint-disable-next-line react-hooks/set-state-in-effect
    setCartItems(storedCart);
  }, []);

  const removeFromCart = (id) => {
    const newCart = cartItems.filter((item) => item.id !== id);
    setCartItems(newCart);
    localStorage.setItem("shoppingCart", JSON.stringify(newCart));
  };

  const subtotal = cartItems.reduce(
    (acc, item) => acc + item.price * item.quantity,
    0
  );

  return (
    <div className="cart-container">
      <div className="cart-left-col">
        <div className="cart-header">
          <h1>Shopping Cart</h1>
          <div className="price-header-label">Price</div>
        </div>

        {cartItems.length === 0 ? (
          <p>
            Your cart is empty.{" "}
            <Link to="/" style={{ color: "#007185" }}>
              Shop now
            </Link>
          </p>
        ) : (
          cartItems.map((item) => (
            <div className="cart-item" key={item.id}>
              <div className="cart-item-img">
                <img src={item.image} alt={item.name} />
              </div>
              <div className="cart-item-details">
                <div className="cart-item-title">
                  <Link to={`/product/${item.id}`}>{item.name}</Link>
                </div>
                <div className="stock-status">In Stock</div>
                <div className="cart-actions">
                  <span>Qty: {item.quantity}</span>
                  <span className="separator">|</span>
                  <span
                    className="action-link"
                    style={{ cursor: "pointer", color: "#007185" }}
                    onClick={() => removeFromCart(item.id)}
                  >
                    Delete
                  </span>
                </div>
              </div>
              <div className="cart-item-price">${item.price}</div>
            </div>
          ))
        )}

        <div className="cart-subtotal-row">
          Subtotal ({cartItems.length} items):{" "}
          <strong>${subtotal.toFixed(2)}</strong>
        </div>
      </div>

      <div className="cart-right-col">
        <div className="checkout-box">
          <div className="checkout-subtotal">
            Subtotal ({cartItems.length} items):{" "}
            <strong>${subtotal.toFixed(2)}</strong>
          </div>
          <Link to="/checkout">
            <button className="btn-proceed">Proceed to checkout</button>
          </Link>
        </div>
      </div>
    </div>
  );
}

export default CartPage;
