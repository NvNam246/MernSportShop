import React from "react";
import { useTranslation } from "react-i18next"; // 1. Import hook

function Footer() {
  const { t } = useTranslation(); // 2. Lấy hàm dịch

  // Nút cuộn lên đầu trang
  const scrollToTop = () => {
    window.scrollTo({
      top: 0,
      behavior: "smooth",
    });
  };

  return (
    <footer>
      {/* Nút Back to top */}
      <div
        onClick={scrollToTop}
        style={{
          background: "#37475a",
          color: "white",
          textAlign: "center",
          padding: "15px",
          fontSize: "13px",
          cursor: "pointer",
        }}
      >
        Back to top
      </div>

      {/* Nội dung chính của Footer */}
      <div
        className="footer-main"
        style={{ background: "#232f3e", color: "white", padding: "40px 0" }}
      >
        <div
          style={{
            maxWidth: "1000px",
            margin: "0 auto",
            display: "flex",
            justifyContent: "space-around",
            flexWrap: "wrap",
          }}
        >
          {/* Cột 1: Về chúng tôi */}
          <div style={{ minWidth: "150px", marginBottom: "20px" }}>
            <h3
              style={{
                fontSize: "16px",
                fontWeight: "bold",
                marginBottom: "10px",
              }}
            >
              {t("get_know_us")}
            </h3>
            <ul
              style={{
                listStyle: "none",
                padding: 0,
                fontSize: "14px",
                color: "#dddddd",
              }}
            >
              <li style={{ marginBottom: "5px", cursor: "pointer" }}>
                {t("careers")}
              </li>
              <li style={{ marginBottom: "5px", cursor: "pointer" }}>Blog</li>
              <li style={{ marginBottom: "5px", cursor: "pointer" }}>
                {t("about_us")}
              </li>
            </ul>
          </div>

          {/* Cột 2: Hợp tác */}
          <div style={{ minWidth: "150px", marginBottom: "20px" }}>
            <h3
              style={{
                fontSize: "16px",
                fontWeight: "bold",
                marginBottom: "10px",
              }}
            >
              {t("make_money")}
            </h3>
            <ul
              style={{
                listStyle: "none",
                padding: 0,
                fontSize: "14px",
                color: "#dddddd",
              }}
            >
              <li style={{ marginBottom: "5px", cursor: "pointer" }}>
                {t("sell_on")}
              </li>
              <li style={{ marginBottom: "5px", cursor: "pointer" }}>
                Advertise Your Products
              </li>
            </ul>
          </div>

          {/* Cột 3: Trợ giúp */}
          <div style={{ minWidth: "150px", marginBottom: "20px" }}>
            <h3
              style={{
                fontSize: "16px",
                fontWeight: "bold",
                marginBottom: "10px",
              }}
            >
              {t("let_us_help")}
            </h3>
            <ul
              style={{
                listStyle: "none",
                padding: 0,
                fontSize: "14px",
                color: "#dddddd",
              }}
            >
              <li style={{ marginBottom: "5px", cursor: "pointer" }}>
                {t("your_account")}
              </li>
              <li style={{ marginBottom: "5px", cursor: "pointer" }}>
                {t("returns_centre")}
              </li>
              <li style={{ marginBottom: "5px", cursor: "pointer" }}>
                {t("help")}
              </li>
            </ul>
          </div>

          {/* Cột 4: Mạng xã hội */}
          <div style={{ minWidth: "150px", marginBottom: "20px" }}>
            <h3
              style={{
                fontSize: "16px",
                fontWeight: "bold",
                marginBottom: "10px",
              }}
            >
              {t("connect_with_us")}
            </h3>
            <ul
              style={{
                listStyle: "none",
                padding: 0,
                fontSize: "14px",
                color: "#dddddd",
              }}
            >
              <li style={{ marginBottom: "5px", cursor: "pointer" }}>
                {t("facebook")}
              </li>
              <li style={{ marginBottom: "5px", cursor: "pointer" }}>
                {t("twitter")}
              </li>
              <li style={{ marginBottom: "5px", cursor: "pointer" }}>
                {t("instagram")}
              </li>
            </ul>
          </div>
        </div>
      </div>

      {/* Dòng bản quyền dưới cùng */}
      <div
        style={{
          background: "#131a22",
          color: "#dddddd",
          padding: "20px",
          textAlign: "center",
          fontSize: "12px",
          borderTop: "1px solid #3a4553",
        }}
      >
        <div style={{ marginBottom: "5px" }}>E-Commerce Sport</div>
        <div>{t("copyright")}</div>
      </div>
    </footer>
  );
}

export default Footer;
