import React, { useState, useEffect } from "react";
import axios from "axios";
import { useParams, Link } from "react-router-dom";
import { PayPalScriptProvider, PayPalButtons } from "@paypal/react-paypal-js";

function OrderPage() {
  const { id: orderId } = useParams();
  const [order, setOrder] = useState(null);
  const [sdkReady, setSdkReady] = useState(false);
  const [clientId, setClientId] = useState("");

  const user = JSON.parse(localStorage.getItem("user"));

  useEffect(() => {
    const addPayPalScript = async () => {
      // 1. Lấy Client ID từ Backend
      const { data: clientId } = await axios.get("/api/config/paypal");
      setClientId(clientId);
      setSdkReady(true);
    };

    const fetchOrder = async () => {
      try {
        const config = { headers: { Authorization: `Bearer ${user.token}` } };
        // Giả sử bạn có API lấy chi tiết 1 đơn hàng (nếu chưa có thì xem lưu ý bên dưới)
        // Bạn có thể dùng tạm API getMyOrders rồi lọc, hoặc viết thêm API getOrderById ở backend
        // Ở đây tôi giả định bạn đã làm theo chuẩn RESTful
        const { data } = await axios.get(`/api/orders/${orderId}`, config);
        setOrder(data);

        if (!data.isPaid) {
          if (!window.paypal) {
            addPayPalScript();
          } else {
            setSdkReady(true);
          }
        }
      } catch (error) {
        console.error(error);
      }
    };

    if (!order || order._id !== orderId) {
      fetchOrder();
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [order, orderId]);

  // Xử lý khi thanh toán thành công
  const successPaymentHandler = async (paymentResult) => {
    try {
      const config = {
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${user.token}`,
        },
      };

      await axios.put(`/api/orders/${orderId}/pay`, paymentResult, config);
      alert("Payment Successful!");
      window.location.reload(); // Reload để cập nhật trạng thái Paid
    } catch (error) {
      console.error(error);
      alert("Payment Error");
    }
  };

  if (!order) return <div>Loading...</div>;

  return (
    <div
      style={{
        maxWidth: "1200px",
        margin: "20px auto",
        padding: "20px",
        display: "flex",
        gap: "30px",
      }}
    >
      {/* Cột trái: Thông tin đơn hàng */}
      <div style={{ flex: 2 }}>
        <h2>Order {order._id}</h2>
        <div
          style={{
            background: "white",
            padding: "20px",
            marginBottom: "20px",
            border: "1px solid #ddd",
          }}
        >
          <h3>Shipping</h3>
          <p>
            <strong>Name:</strong> {order.user.name}
          </p>
          <p>
            <strong>Email:</strong> {order.user.email}
          </p>
          <p>
            <strong>Address:</strong> {order.shippingAddress.address},{" "}
            {order.shippingAddress.city}, {order.shippingAddress.country}
          </p>
          {order.isDelivered ? (
            <div style={{ color: "green" }}>Delivered</div>
          ) : (
            <div style={{ color: "red" }}>Not Delivered</div>
          )}
        </div>

        <div
          style={{
            background: "white",
            padding: "20px",
            marginBottom: "20px",
            border: "1px solid #ddd",
          }}
        >
          <h3>Payment Method</h3>
          <p>
            <strong>Method:</strong> PayPal
          </p>
          {order.isPaid ? (
            <div style={{ color: "green" }}>
              Paid on {order.paidAt.substring(0, 10)}
            </div>
          ) : (
            <div style={{ color: "red" }}>Not Paid</div>
          )}
        </div>

        <div
          style={{
            background: "white",
            padding: "20px",
            border: "1px solid #ddd",
          }}
        >
          <h3>Order Items</h3>
          {order.orderItems.map((item, index) => (
            <div
              key={index}
              style={{
                display: "flex",
                justifyContent: "space-between",
                borderBottom: "1px solid #eee",
                padding: "10px 0",
              }}
            >
              <div style={{ display: "flex", alignItems: "center" }}>
                <img
                  src={item.image}
                  alt={item.name}
                  style={{
                    width: "50px",
                    height: "50px",
                    objectFit: "cover",
                    marginRight: "10px",
                  }}
                />
                <Link to={`/product/${item.product}`}>{item.name}</Link>
              </div>
              <div>
                {item.quantity} x ${item.price} = ${item.quantity * item.price}
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Cột phải: Tổng tiền & Nút PayPal */}
      <div style={{ flex: 1 }}>
        <div
          style={{
            background: "white",
            padding: "20px",
            border: "1px solid #ddd",
          }}
        >
          <h3>Order Summary</h3>
          <div style={{ display: "flex", justifyContent: "space-between" }}>
            <span>Items</span>
            <span>${order.itemsPrice}</span>
          </div>
          <div style={{ display: "flex", justifyContent: "space-between" }}>
            <span>Shipping</span>
            <span>${order.shippingPrice}</span>
          </div>
          <div style={{ display: "flex", justifyContent: "space-between" }}>
            <span>Tax</span>
            <span>${order.taxPrice}</span>
          </div>
          <hr />
          <div
            style={{
              display: "flex",
              justifyContent: "space-between",
              fontSize: "18px",
              fontWeight: "bold",
            }}
          >
            <span>Total</span>
            <span>${order.totalPrice}</span>
          </div>

          {/* Nút PayPal */}
          {!order.isPaid && sdkReady && clientId && (
            <div style={{ marginTop: "20px" }}>
              <PayPalScriptProvider options={{ "client-id": clientId }}>
                <PayPalButtons
                  amount={order.totalPrice}
                  createOrder={(data, actions) => {
                    return actions.order.create({
                      purchase_units: [
                        {
                          amount: { value: order.totalPrice },
                        },
                      ],
                    });
                  }}
                  onApprove={(data, actions) => {
                    return actions.order.capture().then((details) => {
                      successPaymentHandler(details);
                    });
                  }}
                />
              </PayPalScriptProvider>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

export default OrderPage;
