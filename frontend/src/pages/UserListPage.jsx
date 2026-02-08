/* eslint-disable react-hooks/exhaustive-deps */
import React, { useState, useEffect } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";

function UserListPage() {
  const [users, setUsers] = useState([]);
  const navigate = useNavigate();
  const user = JSON.parse(localStorage.getItem("user"));

  // Hàm lấy danh sách user
  const fetchUsers = async () => {
    try {
      const config = {
        headers: { Authorization: `Bearer ${user.token}` },
      };
      const { data } = await axios.get("/api/users", config);
      setUsers(data);
    } catch (error) {
      console.error(error);
    }
  };

  useEffect(() => {
    if (user && user.isAdmin) {
      fetchUsers();
    } else {
      navigate("/login");
    }
  }, [navigate]);

  // Hàm xóa user
  const deleteHandler = async (id) => {
    if (window.confirm("Are you sure you want to delete this user?")) {
      try {
        const config = {
          headers: { Authorization: `Bearer ${user.token}` },
        };
        await axios.delete(`/api/users/${id}`, config);
        alert("User deleted!");
        fetchUsers(); // Load lại danh sách sau khi xóa
      } catch (error) {
        alert(
          error.response && error.response.data.message
            ? error.response.data.message
            : error.message,
        );
      }
    }
  };

  return (
    <div style={{ maxWidth: "1200px", margin: "20px auto", padding: "20px" }}>
      <h1 style={{ fontSize: "24px", marginBottom: "20px" }}>
        Users Management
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
            <th style={{ padding: "12px", textAlign: "left" }}>NAME</th>
            <th style={{ padding: "12px", textAlign: "left" }}>EMAIL</th>
            <th style={{ padding: "12px", textAlign: "left" }}>ADMIN</th>
            <th style={{ padding: "12px", textAlign: "left" }}>ACTION</th>
          </tr>
        </thead>
        <tbody>
          {users.map((u) => (
            <tr key={u._id} style={{ borderBottom: "1px solid #eee" }}>
              <td style={{ padding: "12px" }}>{u._id.substring(0, 10)}...</td>
              <td style={{ padding: "12px" }}>{u.name}</td>
              <td style={{ padding: "12px" }}>
                <a href={`mailto:${u.email}`} style={{ color: "blue" }}>
                  {u.email}
                </a>
              </td>
              <td style={{ padding: "12px" }}>
                {u.isAdmin ? (
                  <span style={{ color: "green", fontWeight: "bold" }}>
                    Admin
                  </span>
                ) : (
                  <span style={{ color: "gray" }}>User</span>
                )}
              </td>
              <td style={{ padding: "12px" }}>
                {!u.isAdmin && (
                  <button
                    onClick={() => deleteHandler(u._id)}
                    style={{
                      background: "red",
                      color: "white",
                      border: "none",
                      padding: "5px 10px",
                      borderRadius: "3px",
                      cursor: "pointer",
                    }}
                  >
                    <i className="fa-solid fa-trash"></i> Delete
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

export default UserListPage;
