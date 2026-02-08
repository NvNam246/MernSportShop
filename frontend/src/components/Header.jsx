import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { useTranslation } from "react-i18next";

function Header() {
  const { t, i18n } = useTranslation();
  const [searchTerm, setSearchTerm] = useState("");
  const navigate = useNavigate();

  const changeLanguage = (e) => {
    const languageValue = e.target.value;
    i18n.changeLanguage(languageValue); // Lệnh đổi ngôn ngữ của thư viện
  };

  const [user] = useState(() => {
    const savedUser = localStorage.getItem("user");
    return savedUser ? JSON.parse(savedUser) : null;
  });

  const handleSearch = () => {
    if (searchTerm.trim()) {
      navigate(`/shop?search=${searchTerm}`);
    }
  };

  // eslint-disable-next-line no-unused-vars
  const handleKeyPress = (e) => {
    if (e.key === "Enter") {
      handleSearch();
    }
  };

  const handleLogout = () => {
    localStorage.removeItem("user");
    window.location.reload(); // Reload để xóa tên khỏi header
  };

  return (
    <header>
      <div className="navbar-top">
        <div className="logo">
          <Link to="/" style={{ color: "white", textDecoration: "none" }}>
            E-Commerce <span>Sport</span>
          </Link>
        </div>

        {/* Location */}
        <div className="location-delivery">
          <i className="fa-solid fa-location-dot"></i>
          <div>
            {/* Dùng t() để dịch */}
            <span className="nav-line-1">{t("deliver_to")}</span>
            <span className="nav-line-2">{t("pl")}</span>
          </div>
        </div>

        {/* Search */}
        <div className="search-container">
          <select className="search-select">
            <option>All</option>
          </select>
          <input
            type="text"
            className="search-input"
            placeholder={t("search_placeholder")} // Dịch placeholder
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
          />
          <button className="search-btn" onClick={handleSearch}>
            <i className="fa-solid fa-magnifying-glass"></i>
          </button>
        </div>

        <div className="nav-right">
          {/* --- 4. CHỖ ĐỔI NGÔN NGỮ (Sửa lại đoạn này) --- */}
          <div className="nav-item">
            <select
              onChange={changeLanguage}
              style={{
                background: "transparent",
                color: "white",
                border: "none",
                outline: "none",
                fontWeight: "bold",
                cursor: "pointer",
              }}
              defaultValue={i18n.language}
            >
              <option value="en" style={{ color: "black" }}>
                English
              </option>
              <option value="vi" style={{ color: "black" }}>
                Vietnamese
              </option>
              <option value="pl" style={{ color: "black" }}>
                Polski
              </option>
            </select>
          </div>

          <Link
            to={user ? "/profile" : "/login"}
            className="nav-item"
            style={{ textDecoration: "none", color: "white" }}
          >
            <span className="nav-line-1">
              {user
                ? `${t("hello")}, ${user.name}`
                : `${t("hello")}, ${t("signin")}`}
            </span>
            <span className="nav-line-2">{t("account_list")}</span>
          </Link>

          {user && (
            <div
              className="nav-item"
              onClick={handleLogout}
              style={{ cursor: "pointer" }}
            >
              <span className="nav-line-2" style={{ fontSize: "12px" }}>
                {t("signout")}
              </span>
            </div>
          )}

          <Link
            to={user ? "/profile" : "/login"}
            className="nav-item"
            style={{ textDecoration: "none", color: "white" }}
          >
            <span className="nav-line-1">{t("returns")}</span>
            <span className="nav-line-2">{t("orders")}</span>
          </Link>

          {user && user.isAdmin && (
            <div style={{ display: "flex", alignItems: "center" }}>
              {/* Nút Dashboard (Quản lý đơn hàng) */}
              <Link
                to="/admin/orderlist"
                className="nav-item"
                style={{
                  textDecoration: "none",
                  color: "white",
                  marginLeft: "10px",
                  border: "1px solid white",
                  padding: "5px",
                  borderRadius: "3px",
                  textAlign: "center",
                }}
              >
                <span
                  className="nav-line-1"
                  style={{ fontWeight: "bold", display: "block" }}
                >
                  ADMIN
                </span>
                <span className="nav-line-2" style={{ fontSize: "11px" }}>
                  Dashboard
                </span>
              </Link>

              <Link
                to="/admin/userlist"
                className="nav-item"
                style={{
                  textDecoration: "none",
                  color: "white",
                  marginLeft: "10px",
                  border: "1px solid white",
                  padding: "5px",
                  borderRadius: "3px",
                  display: "flex",
                  alignItems: "center",
                  height: "100%",
                }}
              >
                <span className="nav-line-1" style={{ fontWeight: "bold" }}>
                  Users
                </span>
              </Link>

              {/* Nút Products (Quản lý sản phẩm) */}
              <Link
                to="/admin/productlist"
                className="nav-item"
                style={{
                  textDecoration: "none",
                  color: "white",
                  marginLeft: "10px",
                  border: "1px solid white",
                  padding: "5px",
                  borderRadius: "3px",
                  display: "flex",
                  alignItems: "center",
                  height: "100%", // Để chiều cao bằng nút bên cạnh
                }}
              >
                <span className="nav-line-1" style={{ fontWeight: "bold" }}>
                  Products
                </span>
              </Link>
            </div>
          )}

          <Link
            to="/cart"
            className="nav-item cart-icon"
            style={{ textDecoration: "none", color: "white" }}
          >
            <i className="fa-solid fa-cart-shopping"></i>
            <span>{t("cart")}</span>
          </Link>
        </div>
      </div>

      {/* Navbar Bottom */}
      <div className="navbar-bottom">
        <ul>
          <li className="menu-all">
            <i className="fa-solid fa-bars"></i> {t("menu_all")}
          </li>
          <li>{t("todays_deals")}</li>
          <li>{t("supercar_parts")}</li>
          <li>{t("motorcycle_gear")}</li>
          <li>{t("sell")}</li>
        </ul>
      </div>
    </header>
  );
}

export default Header;
