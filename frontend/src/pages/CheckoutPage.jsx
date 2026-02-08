import React, { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import axios from "axios";

function CheckoutPage() {
  const [cartItems, setCartItems] = useState([]);

  // State cho Form địa chỉ
  const [address, setAddress] = useState("");
  const [city, setCity] = useState("");
  const [postalCode, setPostalCode] = useState("");
  const [country] = useState("Poland"); // Mặc định là Poland
  const navigate = useNavigate();

  // Lấy thông tin user
  const user = JSON.parse(localStorage.getItem("user"));

  useEffect(() => {
    // 1. Kiểm tra: Nếu chưa đăng nhập -> Đuổi về Login
    if (!user) {
      alert("Please login to checkout!");
      navigate("/login");
      return;
    }

    const storedCart = JSON.parse(localStorage.getItem("shoppingCart")) || [];
    setCartItems(storedCart);

    if (storedCart.length === 0) {
      alert("Your cart is empty!");
      navigate("/shop");
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [navigate]);

  // Tính toán tiền nong
  const subtotal = cartItems.reduce(
    (acc, item) => acc + item.price * item.quantity,
    0,
  );
  const shippingFee = subtotal > 1000 ? 0 : 50;
  const tax = subtotal * 0.1;
  const total = subtotal + shippingFee + tax;

  // --- HÀM ĐẶT HÀNG ---
  const handlePlaceOrder = async () => {
    try {
      const orderData = {
        orderItems: cartItems.map((item) => ({
          product: item.id,
          name: item.name,
          image: item.image,
          price: item.price,
          quantity: item.quantity,
        })),
        shippingAddress: {
          address,
          city,
          postalCode,
          country,
        },
        paymentMethod: "PayPal", // Đổi thành PayPal cho đúng ngữ cảnh
        itemsPrice: subtotal,
        shippingPrice: shippingFee,
        taxPrice: tax,
        totalPrice: total,
      };

      const config = {
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${user.token}`,
        },
      };

      // Gửi lên Server để tạo đơn hàng (Status: Not Paid)
      const { data } = await axios.post("/api/orders", orderData, config);

      // --- SỬA ĐOẠN NÀY ---
      // 1. Xóa giỏ hàng (vì đã tạo đơn hàng rồi)
      localStorage.removeItem("shoppingCart");

      // 2. Dispatch sự kiện để Header cập nhật lại số lượng giỏ hàng về 0 (nếu Header có nghe sự kiện này)
      window.dispatchEvent(new Event("storage"));

      // 3. CHỈ chuyển hướng sang trang OrderPage để thanh toán PayPal
      navigate(`/order/${data._id}`);

      // KHÔNG navigate về "/"
      // KHÔNG reload trang
      // --------------------
    } catch (error) {
      console.error(error);
      alert(
        "Order Failed: " + (error.response?.data?.message || error.message),
      );
    }
  };

  return (
    <div
      className="checkout-container"
      style={{
        maxWidth: "1200px",
        margin: "0 auto",
        padding: "20px",
        display: "flex",
        gap: "30px",
      }}
    >
      {/* CỘT TRÁI: FORM */}
      <div className="checkout-main" style={{ flex: 1 }}>
        <h2
          style={{
            borderBottom: "1px solid #ddd",
            paddingBottom: "10px",
            marginBottom: "20px",
          }}
        >
          Checkout
        </h2>

        {/* Form Địa chỉ */}
        <div
          className="checkout-section"
          style={{
            background: "white",
            border: "1px solid #d5d9d9",
            borderRadius: "8px",
            padding: "20px",
            marginBottom: "20px",
          }}
        >
          <h3
            className="step-title"
            style={{
              color: "#c45500",
              fontSize: "18px",
              fontWeight: "700",
              marginBottom: "15px",
            }}
          >
            1. Shipping Address
          </h3>
          <form className="address-form">
            <div style={{ marginBottom: "15px" }}>
              <label
                style={{
                  display: "block",
                  fontWeight: "700",
                  marginBottom: "5px",
                }}
              >
                Address
              </label>
              <input
                type="text"
                value={address}
                onChange={(e) => setAddress(e.target.value)}
                placeholder="Street address"
                required
                style={{
                  width: "100%",
                  padding: "8px",
                  border: "1px solid #ccc",
                  borderRadius: "4px",
                }}
              />
            </div>
            <div style={{ display: "flex", gap: "10px" }}>
              <div style={{ flex: 1 }}>
                <label
                  style={{
                    display: "block",
                    fontWeight: "700",
                    marginBottom: "5px",
                  }}
                >
                  City
                </label>
                <input
                  type="text"
                  value={city}
                  onChange={(e) => setCity(e.target.value)}
                  placeholder="Warsaw"
                  required
                  style={{
                    width: "100%",
                    padding: "8px",
                    border: "1px solid #ccc",
                    borderRadius: "4px",
                  }}
                />
              </div>
              <div style={{ flex: 1 }}>
                <label
                  style={{
                    display: "block",
                    fontWeight: "700",
                    marginBottom: "5px",
                  }}
                >
                  Postal Code
                </label>
                <input
                  type="text"
                  value={postalCode}
                  onChange={(e) => setPostalCode(e.target.value)}
                  placeholder="00-001"
                  required
                  style={{
                    width: "100%",
                    padding: "8px",
                    border: "1px solid #ccc",
                    borderRadius: "4px",
                  }}
                />
              </div>
            </div>
          </form>
        </div>

        {/* Review Items */}
        <div
          className="checkout-section"
          style={{
            background: "white",
            border: "1px solid #d5d9d9",
            borderRadius: "8px",
            padding: "20px",
          }}
        >
          <h3
            className="step-title"
            style={{
              color: "#c45500",
              fontSize: "18px",
              fontWeight: "700",
              marginBottom: "15px",
            }}
          >
            2. Review items
          </h3>
          {cartItems.map((item, index) => (
            <div
              key={index}
              style={{
                display: "flex",
                gap: "15px",
                borderBottom: "1px solid #eee",
                paddingBottom: "10px",
                marginBottom: "10px",
              }}
            >
              <img
                src={item.image}
                alt={item.name}
                style={{ width: "60px", height: "60px", objectFit: "contain" }}
              />
              <div>
                <h4 style={{ fontSize: "14px", margin: "0" }}>{item.name}</h4>
                <div style={{ color: "#b12704", fontWeight: "bold" }}>
                  ${item.price} x {item.quantity}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* CỘT PHẢI: TỔNG KẾT */}
      <div className="checkout-sidebar" style={{ width: "300px" }}>
        <div
          className="order-summary-box"
          style={{
            background: "white",
            border: "1px solid #d5d9d9",
            borderRadius: "8px",
            padding: "20px",
            position: "sticky",
            top: "20px",
          }}
        >
          <button
            onClick={handlePlaceOrder}
            disabled={!address || !city || !postalCode}
            style={{
              width: "100%",
              background: address && city && postalCode ? "#ffd814" : "#e7e7e7",
              border:
                address && city && postalCode
                  ? "1px solid #fcd200"
                  : "1px solid #ccc",
              borderRadius: "8px",
              padding: "10px",
              fontSize: "14px",
              fontWeight: "500",
              cursor: "pointer",
              marginBottom: "15px",
            }}
          >
            Place your order
          </button>

          <h3
            style={{
              fontSize: "16px",
              fontWeight: "700",
              marginBottom: "10px",
            }}
          >
            Order Summary
          </h3>
          <div
            style={{
              display: "flex",
              justifyContent: "space-between",
              marginBottom: "5px",
              fontSize: "13px",
            }}
          >
            <span>Items:</span>
            <span>${subtotal.toFixed(2)}</span>
          </div>
          <div
            style={{
              display: "flex",
              justifyContent: "space-between",
              marginBottom: "5px",
              fontSize: "13px",
            }}
          >
            <span>Shipping:</span>
            <span>${shippingFee.toFixed(2)}</span>
          </div>
          <div
            style={{
              display: "flex",
              justifyContent: "space-between",
              marginBottom: "15px",
              fontSize: "13px",
            }}
          >
            <span>Tax:</span>
            <span>${tax.toFixed(2)}</span>
          </div>
          <hr
            style={{
              border: "0",
              borderTop: "1px solid #ddd",
              margin: "10px 0",
            }}
          />
          <div
            style={{
              display: "flex",
              justifyContent: "space-between",
              color: "#b12704",
              fontSize: "18px",
              fontWeight: "700",
            }}
          >
            <span>Total:</span>
            <span>${total.toFixed(2)}</span>
          </div>
        </div>
      </div>
    </div>
  );
}

export default CheckoutPage;
