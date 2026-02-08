import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import axios from "axios";

function RegisterPage() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [message, setMessage] = useState(null); // Để báo lỗi nếu pass không khớp

  const navigate = useNavigate();

  const handleRegister = async (e) => {
    e.preventDefault();

    // 1. Kiểm tra mật khẩu nhập lại
    if (password !== confirmPassword) {
      setMessage("Passwords do not match");
      return;
    }

    try {
      const config = { headers: { "Content-Type": "application/json" } };

      // 2. Gọi API đăng ký
      const { data } = await axios.post(
        "/api/users",
        { name, email, password },
        config,
      );

      // 3. Đăng ký thành công -> Lưu user và về trang chủ
      localStorage.setItem("user", JSON.stringify(data));
      alert("Registration Successful!");
      navigate("/");
      window.location.reload();
    } catch (error) {
      setMessage(
        error.response && error.response.data.message
          ? error.response.data.message
          : error.message,
      );
    }
  };

  return (
    <div
      className="auth-container"
      style={{
        background: "white",
        minHeight: "100vh",
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        paddingTop: "20px",
      }}
    >
      <Link
        to="/"
        style={{
          textDecoration: "none",
          color: "black",
          fontSize: "28px",
          fontWeight: "bold",
          marginBottom: "20px",
        }}
      >
        E-Commerce{" "}
        <span style={{ color: "#febd69", fontStyle: "italic" }}>Sport</span>
      </Link>

      <div
        className="auth-box"
        style={{
          width: "350px",
          padding: "20px",
          border: "1px solid #ddd",
          borderRadius: "4px",
        }}
      >
        <h1
          style={{ fontSize: "28px", fontWeight: "400", marginBottom: "20px" }}
        >
          Create account
        </h1>

        {message && (
          <div style={{ color: "red", marginBottom: "10px", fontSize: "13px" }}>
            {message}
          </div>
        )}

        <form onSubmit={handleRegister}>
          <label
            style={{
              fontWeight: "bold",
              fontSize: "13px",
              display: "block",
              marginBottom: "5px",
            }}
          >
            Your name
          </label>
          <input
            type="text"
            value={name}
            onChange={(e) => setName(e.target.value)}
            required
            style={{
              width: "100%",
              padding: "8px",
              marginBottom: "15px",
              border: "1px solid #a6a6a6",
              borderRadius: "3px",
            }}
            placeholder="First and last name"
          />

          <label
            style={{
              fontWeight: "bold",
              fontSize: "13px",
              display: "block",
              marginBottom: "5px",
            }}
          >
            Email
          </label>
          <input
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
            style={{
              width: "100%",
              padding: "8px",
              marginBottom: "15px",
              border: "1px solid #a6a6a6",
              borderRadius: "3px",
            }}
          />

          <label
            style={{
              fontWeight: "bold",
              fontSize: "13px",
              display: "block",
              marginBottom: "5px",
            }}
          >
            Password
          </label>
          <input
            type="password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            required
            placeholder="At least 6 characters"
            style={{
              width: "100%",
              padding: "8px",
              marginBottom: "15px",
              border: "1px solid #a6a6a6",
              borderRadius: "3px",
            }}
          />

          <label
            style={{
              fontWeight: "bold",
              fontSize: "13px",
              display: "block",
              marginBottom: "5px",
            }}
          >
            Re-enter password
          </label>
          <input
            type="password"
            value={confirmPassword}
            onChange={(e) => setConfirmPassword(e.target.value)}
            required
            style={{
              width: "100%",
              padding: "8px",
              marginBottom: "15px",
              border: "1px solid #a6a6a6",
              borderRadius: "3px",
            }}
          />

          <button
            type="submit"
            style={{
              width: "100%",
              background: "#f0c14b",
              border: "1px solid #a88734",
              padding: "8px",
              borderRadius: "3px",
              cursor: "pointer",
              marginBottom: "15px",
              boxShadow: "0 1px 0 rgba(255,255,255,.4) inset",
            }}
          >
            Create your Amazon account
          </button>
        </form>

        <div style={{ fontSize: "12px" }}>
          Already have an account?{" "}
          <Link
            to="/login"
            style={{ color: "#0066c0", textDecoration: "none" }}
          >
            Sign in
          </Link>
        </div>
      </div>
    </div>
  );
}

export default RegisterPage;
