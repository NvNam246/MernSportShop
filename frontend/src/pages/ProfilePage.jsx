import React, { useState, useEffect } from "react";
import axios from "axios";
import { Link, useNavigate } from "react-router-dom";

function ProfilePage() {
  const [orders, setOrders] = useState([]);
  const navigate = useNavigate();

  // Lấy thông tin user từ LocalStorage
  const user = JSON.parse(localStorage.getItem("user"));

  useEffect(() => {
    if (!user) {
      navigate("/login");
    } else {
      // Gọi API lấy danh sách đơn hàng
      const fetchOrders = async () => {
        try {
          const config = {
            headers: { Authorization: `Bearer ${user.token}` },
          };
          const { data } = await axios.get("/api/orders/myorders", config);
          setOrders(data);
        } catch (error) {
          console.error(error);
        }
      };
      fetchOrders();
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [navigate]);

  return (
    <div
      className="profile-container"
      style={{
        maxWidth: "1200px",
        margin: "0 auto",
        padding: "20px",
        display: "flex",
        gap: "40px",
      }}
    >
      {/* CỘT TRÁI: THÔNG TIN CÁ NHÂN */}
      <div style={{ width: "30%" }}>
        <h2 style={{ fontSize: "24px", marginBottom: "20px" }}>User Profile</h2>
        <div
          style={{
            background: "white",
            padding: "20px",
            border: "1px solid #ddd",
            borderRadius: "5px",
          }}
        >
          <p>
            <strong>Name:</strong> {user?.name}
          </p>
          <p>
            <strong>Email:</strong> {user?.email}
          </p>
          <p>
            <strong>Status:</strong>{" "}
            <span style={{ color: "green", fontWeight: "bold" }}>
              Active Buyer
            </span>
          </p>
        </div>
      </div>

      {/* CỘT PHẢI: LỊCH SỬ ĐƠN HÀNG */}
      <div style={{ width: "70%" }}>
        <h2 style={{ fontSize: "24px", marginBottom: "20px" }}>My Orders</h2>
        {orders.length === 0 ? (
          <div style={{ padding: "20px", background: "#f9f9f9" }}>
            No orders found.
          </div>
        ) : (
          <table
            style={{
              width: "100%",
              borderCollapse: "collapse",
              background: "white",
            }}
          >
            <thead>
              <tr
                style={{
                  background: "#f0f2f2",
                  borderBottom: "1px solid #ddd",
                  textAlign: "left",
                }}
              >
                <th style={{ padding: "10px" }}>ID</th>
                <th style={{ padding: "10px" }}>DATE</th>
                <th style={{ padding: "10px" }}>TOTAL</th>
                <th style={{ padding: "10px" }}>PAID</th>
                <th style={{ padding: "10px" }}>DELIVERED</th>
                <th style={{ padding: "10px" }}>DETAILS</th>
              </tr>
            </thead>
            <tbody>
              {orders.map((order) => (
                <tr key={order._id} style={{ borderBottom: "1px solid #eee" }}>
                  <td style={{ padding: "10px", fontSize: "13px" }}>
                    {order._id.substring(0, 10)}...
                  </td>
                  <td style={{ padding: "10px", fontSize: "13px" }}>
                    {order.createdAt.substring(0, 10)}
                  </td>
                  <td style={{ padding: "10px", fontSize: "13px" }}>
                    ${order.totalPrice}
                  </td>

                  <td style={{ padding: "10px" }}>
                    {order.isPaid ? (
                      <span style={{ color: "green" }}>Paid</span>
                    ) : (
                      <span style={{ color: "red" }}>Not Paid</span>
                    )}
                  </td>

                  <td style={{ padding: "10px" }}>
                    {order.isDelivered ? (
                      <span style={{ color: "green" }}>Delivered</span>
                    ) : (
                      <span style={{ color: "red" }}>Processing</span>
                    )}
                  </td>

                  <td style={{ padding: "10px" }}>
                    <Link to={`/order/${order._id}`}>
                      <button
                        style={{
                          cursor: "pointer",
                          padding: "5px 10px",
                          fontSize: "12px",
                        }}
                      >
                        View
                      </button>
                    </Link>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        )}
      </div>
    </div>
  );
}

export default ProfilePage;
