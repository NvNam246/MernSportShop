import React, { useState, useEffect } from "react";
import { Link, useSearchParams } from "react-router-dom";
import axios from "axios"; // <--- 1. Dùng Axios

function ShopPage() {
  const [searchParams] = useSearchParams();
  // Khởi tạo là mảng rỗng, chờ dữ liệu về
  const [products, setProducts] = useState([]);
  const [filteredProducts, setFilteredProducts] = useState([]);

  // 2. Hàm gọi API lấy dữ liệu thật
  useEffect(() => {
    const fetchProducts = async () => {
      try {
        // Gọi sang Backend qua Proxy đã cài đặt
        const { data } = await axios.get("/api/products");
        setProducts(data); // Lưu dữ liệu gốc
        setFilteredProducts(data); // Lưu dữ liệu để hiển thị
      } catch (error) {
        console.error("Error fetching products:", error);
      }
    };

    fetchProducts();
  }, []); // Chạy 1 lần khi vào trang

  // 3. Logic lọc (Search/Category) giữ nguyên, nhưng chạy khi 'products' hoặc 'searchParams' thay đổi
  useEffect(() => {
    const searchTerm = searchParams.get("search");
    const categoryTerm = searchParams.get("category");

    let result = products; // Lấy từ biến state products (dữ liệu thật)

    if (searchTerm) {
      result = result.filter((p) =>
        p.name.toLowerCase().includes(searchTerm.toLowerCase()),
      );
    }

    if (categoryTerm) {
      result = result.filter(
        (p) => p.category.toLowerCase() === categoryTerm.toLowerCase(),
      );
    }

    // eslint-disable-next-line react-hooks/set-state-in-effect
    setFilteredProducts(result);
  }, [searchParams, products]); // Thêm products vào dependency

  return (
    <div
      className="listing-container"
      style={{ padding: "20px", maxWidth: "1500px", margin: "0 auto" }}
    >
      {/* Sidebar giữ nguyên */}
      <aside
        className="sidebar-filter"
        style={{ width: "250px", float: "left", marginRight: "20px" }}
      >
        <h3>Categories</h3>
        <ul style={{ cursor: "pointer" }}>
          <li>
            <Link to="/shop">All Products</Link>
          </li>
          <li>
            <Link to="/shop?category=Helmets">Helmets</Link>
          </li>
          <li>
            <Link to="/shop?category=Exhausts">Exhausts</Link>
          </li>
          <li>
            <Link to="/shop?category=Rims">Rims</Link>
          </li>
        </ul>
      </aside>

      {/* Phần hiển thị kết quả (Logic giữ nguyên) */}
      <section className="results-column" style={{ overflow: "hidden" }}>
        <h2 style={{ fontSize: "20px", marginBottom: "15px" }}>
          {filteredProducts.length} results found
        </h2>

        <div
          className="results-grid"
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fill, minmax(230px, 1fr))",
            gap: "15px",
          }}
        >
          {filteredProducts.map((product) => (
            <div
              className="result-card"
              key={product._id}
              style={{ border: "1px solid #ddd", background: "white" }}
            >
              {/* LƯU Ý: MongoDB dùng _id (có dấu gạch dưới) thay vì id */}

              <div
                className="img-container"
                style={{
                  height: "200px",
                  padding: "20px",
                  display: "flex",
                  justifyContent: "center",
                }}
              >
                <img
                  src={product.image}
                  alt={product.name}
                  style={{ maxHeight: "100%", maxWidth: "100%" }}
                />
              </div>
              <div className="card-details" style={{ padding: "10px" }}>
                <div
                  className="product-name"
                  style={{
                    fontWeight: "bold",
                    height: "40px",
                    overflow: "hidden",
                  }}
                >
                  <Link to={`/product/${product._id}`}>{product.name}</Link>
                </div>
                <div
                  className="rating"
                  style={{ color: "#ffa41c", fontSize: "13px" }}
                >
                  ★★★★★{" "}
                  <span style={{ color: "#007185" }}>
                    ({product.numReviews})
                  </span>
                </div>
                <div
                  className="price"
                  style={{
                    fontSize: "18px",
                    fontWeight: "500",
                    margin: "5px 0",
                  }}
                >
                  ${product.price}
                </div>
                <Link to={`/product/${product._id}`}>
                  <button
                    style={{
                      background: "#ffd814",
                      border: "1px solid #fcd200",
                      borderRadius: "20px",
                      padding: "5px 10px",
                      cursor: "pointer",
                    }}
                  >
                    View Details
                  </button>
                </Link>
              </div>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}

export default ShopPage;
