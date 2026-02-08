import React, { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import axios from "axios";
import { useTranslation } from "react-i18next";

function HomePage() {
  const { t } = useTranslation();
  const [products, setProducts] = useState([]);

  // Check user để ẩn/hiện nút Sign in
  const user = JSON.parse(localStorage.getItem("user"));

  useEffect(() => {
    const fetchProducts = async () => {
      try {
        const { data } = await axios.get("/api/products");
        setProducts(data);
      } catch (error) {
        console.error("Error fetching products:", error);
      }
    };
    fetchProducts();
  }, []);

  return (
    <div
      className="home-container"
      style={{ maxWidth: "1500px", margin: "0 auto", padding: "20px" }}
    >
      {/* --- GRID 4 CỘT --- */}
      <div
        className="home-grid"
        style={{ display: "flex", gap: "20px", flexWrap: "wrap" }}
      >
        {/* CARD 1: New Arrivals */}
        <div
          className="home-card"
          style={{
            flex: "1",
            background: "white",
            padding: "20px",
            minWidth: "250px",
          }}
        >
          <h3>{t("new_arrivals")}</h3>
          <div
            style={{
              display: "grid",
              gridTemplateColumns: "1fr 1fr",
              gap: "10px",
            }}
          >
            {products.slice(0, 4).map((product) => (
              <div key={product._id} style={{ marginBottom: "10px" }}>
                <Link to={`/product/${product._id}`}>
                  <img
                    src={product.image}
                    alt={product.name}
                    style={{
                      width: "100%",
                      height: "100px",
                      objectFit: "cover",
                    }}
                  />
                  <div style={{ fontSize: "12px", marginTop: "5px" }}>
                    {product.name.substring(0, 15)}...
                  </div>
                </Link>
              </div>
            ))}
          </div>
          <Link
            to="/shop"
            style={{
              fontSize: "13px",
              color: "#007185",
              textDecoration: "none",
            }}
          >
            {t("see_all_products")}
          </Link>
        </div>

        {/* CARD 2: Motorcycle Essentials */}
        <div
          className="home-card"
          style={{
            flex: "1",
            background: "white",
            padding: "20px",
            minWidth: "250px",
          }}
        >
          <h3>{t("motorcycle_essentials")}</h3>
          <div
            style={{
              display: "grid",
              gridTemplateColumns: "1fr 1fr",
              gap: "15px",
            }}
          >
            {/* Helmets */}
            <Link
              to="/shop?category=Helmets"
              style={{ textDecoration: "none", color: "black" }}
            >
              <img
                src="https://images.unsplash.com/photo-1583912736562-6086dedde74b"
                alt="Helmets"
                style={{ width: "100%", height: "100px", objectFit: "cover" }}
              />
              <div style={{ fontSize: "13px" }}>{t("helmets")}</div>
            </Link>

            {/* Jackets */}
            <Link
              to="/shop?category=Jackets"
              style={{ textDecoration: "none", color: "black" }}
            >
              <img
                src="https://images.unsplash.com/photo-1521223890158-f9f7c3d5d504"
                alt="Jackets"
                style={{ width: "100%", height: "100px", objectFit: "cover" }}
              />
              <div style={{ fontSize: "13px" }}>{t("jackets")}</div>
            </Link>

            {/* Gloves */}
            <Link
              to="/shop?category=Gloves"
              style={{ textDecoration: "none", color: "black" }}
            >
              <img
                src="https://images.unsplash.com/photo-1763919417453-dea1172b98fa"
                alt="Gloves"
                style={{ width: "100%", height: "100px", objectFit: "cover" }}
              />
              <div style={{ fontSize: "13px" }}>{t("gloves")}</div>
            </Link>

            {/* Maintenance */}
            <Link
              to="/shop?category=Maintenance"
              style={{ textDecoration: "none", color: "black" }}
            >
              <img
                src="https://plus.unsplash.com/premium_photo-1682141708282-3a4f7023e1bb"
                alt="Maintenance"
                style={{ width: "100%", height: "100px", objectFit: "cover" }}
              />
              <div style={{ fontSize: "13px" }}>{t("maintenance")}</div>
            </Link>
          </div>
          <Link
            to="/shop"
            style={{
              display: "block",
              marginTop: "15px",
              fontSize: "13px",
              color: "#007185",
              textDecoration: "none",
            }}
          >
            {t("shop_all_gear")}
          </Link>
        </div>

        {/* CARD 3: Lamborghini Spares */}
        <div
          className="home-card"
          style={{
            flex: "1",
            background: "white",
            padding: "20px",
            minWidth: "250px",
          }}
        >
          <h3>{t("lamborghini_spares")}</h3>
          <Link to="/shop?category=Spares">
            <img
              src="https://partsbazar.ae/cdn/shop/articles/Untitled_design_31.png?v=1724400801&width=1100"
              alt="Lambo"
              style={{
                width: "100%",
                height: "230px",
                objectFit: "cover",
                marginBottom: "10px",
              }}
            />
          </Link>
          <Link
            to="/shop?category=Spares"
            style={{
              fontSize: "13px",
              color: "#007185",
              textDecoration: "none",
            }}
          >
            {t("explore_parts")}
          </Link>
        </div>

        {/* CARD 4: Sign In */}
        <div
          className="home-card"
          style={{
            flex: "1",
            background: "white",
            padding: "20px",
            minWidth: "250px",
            display: "flex",
            flexDirection: "column",
            justifyContent: "center",
          }}
        >
          {user ? (
            <div>
              <h3>
                {t("welcome_back")}, {user.name}
              </h3>
              <Link to="/shop">
                <button
                  style={{
                    width: "100%",
                    marginTop: "10px",
                    padding: "8px",
                    background: "#ffd814",
                    border: "none",
                    borderRadius: "5px",
                    cursor: "pointer",
                  }}
                >
                  {t("continue_shopping")}
                </button>
              </Link>
            </div>
          ) : (
            <div>
              <h3>{t("sign_in_experience")}</h3>
              <Link to="/login">
                <button
                  style={{
                    width: "100%",
                    marginTop: "20px",
                    padding: "8px",
                    background: "#ffd814",
                    border: "1px solid #fcd200",
                    borderRadius: "5px",
                    cursor: "pointer",
                    fontWeight: "bold",
                  }}
                >
                  {t("sign_in_securely")}
                </button>
              </Link>
              <img
                src="https://s3-alpha.figma.com/hub/file/3095774012/38839478-6009-4c4e-b049-6b79703d041d-cover.png"
                alt="Ads"
                style={{
                  width: "100%",
                  marginTop: "20px",
                  borderRadius: "4px",
                }}
              />
            </div>
          )}
        </div>
      </div>

      {/* --- BEST SELLERS ROW --- */}
      <div
        className="best-sellers"
        style={{ background: "white", marginTop: "20px", padding: "20px" }}
      >
        <h3>{t("best_sellers_moto")}</h3>

        <div
          style={{
            display: "flex",
            gap: "20px",
            overflowX: "auto",
            paddingBottom: "10px",
          }}
        >
          {/* Item 1: Phone Mounts */}
          <Link
            to="/shop?category=Phone Mounts"
            style={{
              textDecoration: "none",
              color: "black",
              minWidth: "150px",
            }}
          >
            <img
              src="https://m.media-amazon.com/images/I/612EzUK0kNL._AC_.jpg"
              alt="Phone Mounts"
              style={{ width: "100%", height: "150px", objectFit: "cover" }}
            />
            <div style={{ marginTop: "5px" }}>{t("phone_mounts")}</div>
          </Link>

          {/* Item 2: Covers */}
          <Link
            to="/shop?category=Covers"
            style={{
              textDecoration: "none",
              color: "black",
              minWidth: "150px",
            }}
          >
            <img
              src="https://i5.walmartimages.com/seo/Bike-Cover-600D-Heavy-Duty-Waterproof-Bicycle-Cover-Outdoor-Storage-Fits-1-2-3-Bicycles-UV-Dust-Rain-Snow-Protection-Compatible-Mountain-Road-Cruiser_210d808e-5ca5-4f5d-b0d6-b8de0eccd3f5.88d8d5e6b1f87ded4f8538bc7da474f4.jpeg"
              alt="Covers"
              style={{ width: "100%", height: "150px", objectFit: "cover" }}
            />
            <div style={{ marginTop: "5px" }}>{t("covers")}</div>
          </Link>

          {/* Item 3: Locks */}
          <Link
            to="/shop?category=Locks"
            style={{
              textDecoration: "none",
              color: "black",
              minWidth: "150px",
            }}
          >
            <img
              src="https://i5.walmartimages.com/seo/Disc-Lock-Alarm-Brake-Motorcycle-Theft-Wheel-110dB-Waterproof-Battery-Operated-Reminder-Cable-2pcs-Keys-Motorbike-Bike-Sc_33ad71fb-b93f-4148-9761-77e7cc73b778.c39dee6b73c34f38147b7d5d770bf7c5.jpeg"
              alt="Locks"
              style={{ width: "100%", height: "150px", objectFit: "cover" }}
            />
            <div style={{ marginTop: "5px" }}>{t("locks")}</div>
          </Link>

          {/* Item 4: Bags */}
          <Link
            to="/shop?category=Bags"
            style={{
              textDecoration: "none",
              color: "black",
              minWidth: "150px",
            }}
          >
            <img
              src="https://m.media-amazon.com/images/I/81hq5BasdsL._AC_SL1500_.jpg"
              alt="Bags"
              style={{ width: "100%", height: "150px", objectFit: "cover" }}
            />
            <div style={{ marginTop: "5px" }}>{t("bags")}</div>
          </Link>

          {/* Item 5: Lights */}
          <Link
            to="/shop?category=Lights"
            style={{
              textDecoration: "none",
              color: "black",
              minWidth: "150px",
            }}
          >
            <img
              src="https://images.unsplash.com/photo-1616422285623-13ff0162193c"
              alt="Lights"
              style={{ width: "100%", height: "150px", objectFit: "cover" }}
            />
            <div style={{ marginTop: "5px" }}>{t("lights")}</div>
          </Link>
        </div>
      </div>
    </div>
  );
}

export default HomePage;
