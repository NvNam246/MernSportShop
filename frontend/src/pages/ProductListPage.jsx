import React, { useState, useEffect } from "react";
import axios from "axios";
import { Link, useNavigate } from "react-router-dom";

function ProductListPage() {
  const [products, setProducts] = useState([]);
  const navigate = useNavigate();
  const user = JSON.parse(localStorage.getItem("user"));
  const [keyword, setKeyword] = useState("");

  const fetchProducts = async () => {
    const { data } = await axios.get("/api/products");
    setProducts(data);
  };

  useEffect(() => {
    if (user && user.isAdmin) {
      fetchProducts();
    } else {
      navigate("/login");
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [navigate]);

  // Xóa sản phẩm
  const deleteHandler = async (id) => {
    if (window.confirm("Are you sure?")) {
      try {
        const config = { headers: { Authorization: `Bearer ${user.token}` } };
        await axios.delete(`/api/products/${id}`, config);
        fetchProducts(); // Load lại sau khi xóa
      } catch (error) {
        console.error(error);
        alert("Delete failed");
      }
    }
  };

  // Tạo sản phẩm mới (Tạo bản nháp rồi chuyển sang trang Edit)
  const createProductHandler = async () => {
    try {
      const config = { headers: { Authorization: `Bearer ${user.token}` } };
      const { data } = await axios.post("/api/products", {}, config);
      navigate(`/admin/product/${data._id}/edit`); // Chuyển sang trang sửa ngay
    } catch (error) {
      console.error(error);
      alert("Create failed");
    }
  };

  const filteredProducts = products.filter((product) =>
    product.name.toLowerCase().includes(keyword.toLowerCase()),
  );

  return (
    <div style={{ maxWidth: "1200px", margin: "20px auto", padding: "20px" }}>
      <div
        style={{
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
          marginBottom: "20px",
        }}
      >
        <h1>Products</h1>
        <button
          onClick={createProductHandler}
          style={{
            background: "#333",
            color: "white",
            padding: "10px",
            cursor: "pointer",
          }}
        >
          + Create Product
        </button>
      </div>

      {/* 3. Ô Tìm kiếm */}
      <div style={{ marginBottom: "20px" }}>
        <input
          type="text"
          placeholder="Search products by name..."
          value={keyword}
          onChange={(e) => setKeyword(e.target.value)}
          style={{
            width: "100%",
            padding: "10px",
            border: "1px solid #ccc",
            borderRadius: "4px",
            fontSize: "16px",
          }}
        />
      </div>

      <table
        style={{
          width: "100%",
          borderCollapse: "collapse",
          background: "white",
        }}
      >
        <thead style={{ background: "#f4f4f4" }}>
          <tr>
            <th style={{ padding: "10px", textAlign: "left" }}>ID</th>
            <th style={{ padding: "10px", textAlign: "left" }}>NAME</th>
            <th style={{ padding: "10px", textAlign: "left" }}>PRICE</th>
            <th style={{ padding: "10px", textAlign: "left" }}>CATEGORY</th>
            <th style={{ padding: "10px", textAlign: "left" }}>ACTION</th>
          </tr>
        </thead>
        <tbody>
          {/* 4. Map qua danh sách ĐÃ LỌC (filteredProducts) */}
          {filteredProducts.map((product) => (
            <tr key={product._id} style={{ borderBottom: "1px solid #eee" }}>
              <td style={{ padding: "10px" }}>
                {product._id.substring(0, 10)}...
              </td>
              <td style={{ padding: "10px" }}>{product.name}</td>
              <td style={{ padding: "10px" }}>${product.price}</td>
              <td style={{ padding: "10px" }}>{product.category}</td>
              <td style={{ padding: "10px" }}>
                <Link to={`/admin/product/${product._id}/edit`}>
                  <button style={{ marginRight: "10px", cursor: "pointer" }}>
                    Edit
                  </button>
                </Link>
                <button
                  onClick={() => deleteHandler(product._id)}
                  style={{
                    background: "red",
                    color: "white",
                    border: "none",
                    padding: "5px",
                    cursor: "pointer",
                  }}
                >
                  Delete
                </button>
              </td>
            </tr>
          ))}
          {/* Hiển thị nếu không tìm thấy */}
          {filteredProducts.length === 0 && (
            <tr>
              <td
                colSpan="5"
                style={{ padding: "20px", textAlign: "center", color: "#888" }}
              >
                No products found matching "{keyword}"
              </td>
            </tr>
          )}
        </tbody>
      </table>
    </div>
  );
}

export default ProductListPage;
