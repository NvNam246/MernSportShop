import React, { useState, useEffect } from "react";
import { useParams, useNavigate } from "react-router-dom"; // 1. Import useNavigate
import axios from "axios";

function ProductPage() {
  const { id } = useParams();
  const navigate = useNavigate(); // Khai báo hook điều hướng

  const [product, setProduct] = useState(null);
  const [mainImage, setMainImage] = useState("");
  const [quantity, setQuantity] = useState(1);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchProduct = async () => {
      try {
        const { data } = await axios.get(`/api/products/${id}`);
        setProduct(data);
        setMainImage(data.image);
        setLoading(false);
      } catch (error) {
        console.error("Lỗi tìm sản phẩm:", error);
        setLoading(false);
      }
    };

    fetchProduct();
  }, [id]);

  // --- HÀM XỬ LÝ CHUNG CHO VIỆC THÊM GIỎ HÀNG ---
  const addToCartLogic = () => {
    const cart = JSON.parse(localStorage.getItem("shoppingCart")) || [];
    const existingItemIndex = cart.findIndex((item) => item.id === product._id);

    if (existingItemIndex > -1) {
      cart[existingItemIndex].quantity += Number(quantity);
    } else {
      cart.push({ ...product, id: product._id, quantity: Number(quantity) });
    }

    localStorage.setItem("shoppingCart", JSON.stringify(cart));

    // Gửi sự kiện để Header cập nhật số lượng giỏ hàng ngay lập tức mà không cần reload
    window.dispatchEvent(new Event("storage"));
  };

  // 1. Xử lý nút Add to Cart
  const handleAddToCart = () => {
    addToCartLogic();
    alert(`Added ${quantity} x "${product.name}" into your cart!`);
    // Không reload trang nữa, giữ người dùng ở lại để mua tiếp
  };

  // 2. Xử lý nút Buy Now (Thêm vào giỏ -> Chuyển sang Checkout)
  const handleBuyNow = () => {
    addToCartLogic();
    // Kiểm tra xem user đã đăng nhập chưa
    const user = JSON.parse(localStorage.getItem("user"));
    if (user) {
      navigate("/checkout"); // Đã đăng nhập -> Sang thanh toán
    } else {
      navigate("/login?redirect=checkout"); // Chưa -> Sang login (kèm tham số redirect)
    }
  };

  if (loading)
    return (
      <div style={{ padding: "50px", textAlign: "center" }}>
        Loading product info...
      </div>
    );
  if (!product)
    return (
      <div style={{ padding: "50px", textAlign: "center" }}>
        Product not found!
      </div>
    );

  return (
    <div className="pdp-container">
      <div className="pdp-image-col">
        <div className="main-image-wrapper">
          <img src={mainImage} alt={product.name} id="mainImg" />
        </div>
      </div>

      <div className="pdp-details-col">
        <h1 className="product-title">{product.name}</h1>
        <div className="price-block">
          <span className="price-symbol">$</span>
          <span className="price-whole">{Math.floor(product.price)}</span>
          <span className="price-fraction">
            {(product.price % 1).toFixed(2).substring(2)}
          </span>
        </div>
        <div className="about-item">
          <h3>About this item</h3>
          <p>{product.description}</p>
        </div>
      </div>

      <div className="pdp-buy-box">
        <div className="buy-box-inner">
          <div className="price-block-small">${product.price}</div>

          {/* --- 3. HIỂN THỊ TRẠNG THÁI KHO HÀNG --- */}
          <div
            className="stock-status"
            style={{
              color: product.countInStock > 0 ? "green" : "red",
              fontWeight: "bold",
              marginBottom: "10px",
            }}
          >
            {product.countInStock > 0 ? "In Stock" : "Out of Stock"}
          </div>

          {/* Chỉ hiện chọn số lượng khi còn hàng */}
          {product.countInStock > 0 && (
            <div className="qty-dropdown">
              Qty:
              <select
                onChange={(e) => setQuantity(Number(e.target.value))}
                value={quantity}
              >
                {/* Giới hạn hiển thị tối đa 10 item để dropdown đỡ dài nếu kho có 1000 cái */}
                {[...Array(product.countInStock).keys()]
                  .slice(0, 10)
                  .map((x) => (
                    <option key={x + 1} value={x + 1}>
                      {x + 1}
                    </option>
                  ))}
              </select>
            </div>
          )}

          {/* --- CÁC NÚT BẤM --- */}
          <button
            className="btn-add-cart"
            onClick={handleAddToCart}
            disabled={product.countInStock === 0} // Vô hiệu hóa nếu hết hàng
            style={{
              opacity: product.countInStock === 0 ? 0.5 : 1,
              cursor: product.countInStock === 0 ? "not-allowed" : "pointer",
            }}
          >
            Add to Cart
          </button>

          <button
            className="btn-buy-now"
            onClick={handleBuyNow} // Gắn hàm Buy Now
            disabled={product.countInStock === 0}
            style={{
              opacity: product.countInStock === 0 ? 0.5 : 1,
              cursor: product.countInStock === 0 ? "not-allowed" : "pointer",
            }}
          >
            Buy Now
          </button>
        </div>
      </div>
    </div>
  );
}

export default ProductPage;
