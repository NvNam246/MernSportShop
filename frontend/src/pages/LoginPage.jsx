import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import axios from "axios";

function LoginPage() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);

  // 1. Thêm State cho ô tích
  const [agreeTerms, setAgreeTerms] = useState(false);

  const navigate = useNavigate();

  const handleLogin = async (e) => {
    e.preventDefault();

    // 2. Kiểm tra xem đã tích chưa
    if (!agreeTerms) {
      alert("Please agree to the Terms and Conditions to continue.");
      return;
    }

    try {
      setLoading(true);
      const config = { headers: { "Content-Type": "application/json" } };
      const { data } = await axios.post(
        "/api/users/login",
        { email, password },
        config,
      );

      localStorage.setItem("user", JSON.stringify(data));
      setLoading(false);
      navigate("/");
      window.location.reload();
    } catch (error) {
      console.error(error);
      setLoading(false);
      alert("Login Failed: Invalid email or password");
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
      <div className="auth-logo" style={{ marginBottom: "20px" }}>
        <Link
          to="/"
          style={{
            textDecoration: "none",
            color: "black",
            fontSize: "28px",
            fontWeight: "bold",
          }}
        >
          E-Commerce{" "}
          <span style={{ color: "#febd69", fontStyle: "italic" }}>Sport</span>
        </Link>
      </div>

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
          Sign in
        </h1>

        <form onSubmit={handleLogin}>
          <label
            style={{
              fontWeight: "bold",
              fontSize: "13px",
              display: "block",
              marginBottom: "5px",
            }}
          >
            Email address
          </label>
          <input
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            style={{
              width: "100%",
              padding: "8px",
              marginBottom: "15px",
              border: "1px solid #a6a6a6",
              borderRadius: "3px",
            }}
            required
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
            style={{
              width: "100%",
              padding: "8px",
              marginBottom: "15px",
              border: "1px solid #a6a6a6",
              borderRadius: "3px",
            }}
            required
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
            }}
          >
            {loading ? "Signing in..." : "Sign in"}
          </button>

          {/* 3. Ô Checkbox Điều khoản mới */}
          <div
            style={{
              display: "flex",
              alignItems: "flex-start",
              marginBottom: "15px",
            }}
          >
            <input
              type="checkbox"
              id="terms"
              checked={agreeTerms}
              onChange={(e) => setAgreeTerms(e.target.checked)}
              style={{ marginTop: "3px", marginRight: "5px" }}
            />
            <label
              htmlFor="terms"
              style={{ fontSize: "12px", lineHeight: "1.4" }}
            >
              By continuing, you agree to E-Commerce Sport's Conditions of Use
              and Privacy Notice.
            </label>
          </div>
        </form>
      </div>

      <div
        style={{
          width: "350px",
          textAlign: "center",
          marginTop: "20px",
          position: "relative",
        }}
      >
        <div
          style={{
            borderTop: "1px solid #e7e7e7",
            position: "absolute",
            width: "100%",
            top: "10px",
            zIndex: "0",
          }}
        ></div>
        <span
          style={{
            background: "white",
            padding: "0 10px",
            position: "relative",
            zIndex: "1",
            color: "#767676",
            fontSize: "12px",
          }}
        >
          New to E-Commerce Sport?
        </span>
      </div>

      {/* 4. Link nút tạo tài khoản sang trang /register */}
      <Link to="/register" style={{ width: "350px" }}>
        <button
          style={{
            width: "100%",
            marginTop: "15px",
            background: "#e7e9ec",
            border: "1px solid #8d9096",
            padding: "8px",
            borderRadius: "3px",
            cursor: "pointer",
            fontSize: "13px",
          }}
        >
          Create your Amazon account
        </button>
      </Link>
    </div>
  );
}

export default LoginPage;
