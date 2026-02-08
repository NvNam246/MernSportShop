import React, { useState, useEffect } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";

function OrderListPage() {
  const [orders, setOrders] = useState([]);
  const navigate = useNavigate();
  const user = JSON.parse(localStorage.getItem("user"));

  // Hàm lấy danh sách đơn hàng
  const fetchOrders = async () => {
    try {
      const config = {
        headers: { Authorization: `Bearer ${user.token}` },
      };
      const { data } = await axios.get("/api/orders", config);
      setOrders(data);
    } catch (error) {
      console.error(error);
      alert("Error fetching orders");
    }
  };

  useEffect(() => {
    if (user && user.isAdmin) {
      fetchOrders();
    } else {
      navigate("/login"); // Không phải Admin thì đuổi về
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [navigate]);

  // Hàm xử lý Giao hàng
  const deliverHandler = async (id) => {
    if (window.confirm("Are you sure mark this order as delivered?")) {
      try {
        const config = {
          headers: { Authorization: `Bearer ${user.token}` },
        };
        await axios.put(`/api/orders/${id}/deliver`, {}, config);
        fetchOrders(); // Load lại dữ liệu sau khi update
      } catch (error) {
        console.error(error);
        alert("Update failed");
      }
    }
  };

  return (
    <div style={{ maxWidth: "1200px", margin: "20px auto", padding: "20px" }}>
      <h1 style={{ fontSize: "24px", marginBottom: "20px" }}>
        Admin: Order Management
      </h1>

      <table
        style={{
          width: "100%",
          borderCollapse: "collapse",
          background: "white",
          boxShadow: "0 1px 3px rgba(0,0,0,0.1)",
        }}
      >
        <thead style={{ background: "#333", color: "white" }}>
          <tr>
            <th style={{ padding: "12px", textAlign: "left" }}>ID</th>
            <th style={{ padding: "12px", textAlign: "left" }}>USER</th>
            <th style={{ padding: "12px", textAlign: "left" }}>DATE</th>
            <th style={{ padding: "12px", textAlign: "left" }}>TOTAL</th>
            <th style={{ padding: "12px", textAlign: "left" }}>PAID</th>
            <th style={{ padding: "12px", textAlign: "left" }}>DELIVERED</th>
            <th style={{ padding: "12px", textAlign: "left" }}>ACTION</th>
          </tr>
        </thead>
        <tbody>
          {orders.map((order) => (
            <tr key={order._id} style={{ borderBottom: "1px solid #eee" }}>
              <td style={{ padding: "12px" }}>
                {order._id.substring(0, 10)}...
              </td>
              <td style={{ padding: "12px" }}>
                {order.user && order.user.name}
              </td>
              <td style={{ padding: "12px" }}>
                {order.createdAt.substring(0, 10)}
              </td>
              <td style={{ padding: "12px" }}>${order.totalPrice}</td>
              <td style={{ padding: "12px" }}>
                {order.isPaid ? (
                  <span style={{ color: "green", fontWeight: "bold" }}>
                    Paid
                  </span>
                ) : (
                  <span style={{ color: "red" }}>Not Paid</span>
                )}
              </td>
              <td style={{ padding: "12px" }}>
                {order.isDelivered ? (
                  <span style={{ color: "green", fontWeight: "bold" }}>
                    Delivered
                  </span>
                ) : (
                  <span style={{ color: "red" }}>Pending</span>
                )}
              </td>
              <td style={{ padding: "12px" }}>
                {!order.isDelivered && (
                  <button
                    onClick={() => deliverHandler(order._id)}
                    style={{
                      background: "#2ecc71",
                      color: "white",
                      border: "none",
                      padding: "5px 10px",
                      borderRadius: "3px",
                      cursor: "pointer",
                    }}
                  >
                    Mark Delivered
                  </button>
                )}
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export default OrderListPage;
