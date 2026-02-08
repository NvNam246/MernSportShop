import React, { useState, useEffect } from "react";
import axios from "axios";
import { useNavigate, useParams } from "react-router-dom";

function ProductEditPage() {
  const { id } = useParams();
  const navigate = useNavigate();

  const [name, setName] = useState("");
  const [price, setPrice] = useState(0);
  const [image, setImage] = useState("");
  const [category, setCategory] = useState("");
  const [countInStock, setCountInStock] = useState(0);
  const [description, setDescription] = useState("");

  // State mới: Chế độ chọn ảnh (true: Link Online, false: Upload)
  const [useOnlineUrl, setUseOnlineUrl] = useState(true);
  const [uploading, setUploading] = useState(false); // Trạng thái loading khi upload

  const user = JSON.parse(localStorage.getItem("user"));

  useEffect(() => {
    const fetchProduct = async () => {
      try {
        const { data } = await axios.get(`/api/products/${id}`);
        setName(data.name);
        setPrice(data.price);
        setImage(data.image);
        setCategory(data.category);
        setCountInStock(data.countInStock);
        setDescription(data.description);
      } catch (error) {
        console.error(error);
      }
    };
    fetchProduct();
  }, [id]);

  // HÀM UPLOAD FILE
  const uploadFileHandler = async (e) => {
    const file = e.target.files[0]; // Lấy file người dùng chọn
    const formData = new FormData();
    formData.append("image", file);
    setUploading(true);

    try {
      const config = {
        headers: {
          "Content-Type": "multipart/form-data", // Bắt buộc cho upload file
        },
      };

      const { data } = await axios.post("/api/upload", formData, config);
      setImage(data); // Backend trả về đường dẫn, gán vào state Image
      setUploading(false);
    } catch (error) {
      console.error(error);
      setUploading(false);
      alert("Upload failed!");
    }
  };

  const submitHandler = async (e) => {
    e.preventDefault();
    try {
      const config = {
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${user.token}`,
        },
      };

      await axios.put(
        `/api/products/${id}`,
        { name, price, image, category, countInStock, description },
        config,
      );
      alert("Product Updated!");
      navigate("/admin/productlist");
    } catch (error) {
      console.error(error);
      alert("Update failed");
    }
  };

  return (
    <div
      style={{
        maxWidth: "600px",
        margin: "20px auto",
        background: "white",
        padding: "30px",
        boxShadow: "0 0 10px rgba(0,0,0,0.1)",
      }}
    >
      <h1>Edit Product</h1>
      <form
        onSubmit={submitHandler}
        style={{ display: "flex", flexDirection: "column", gap: "15px" }}
      >
        {/* ... Các ô Name, Price giữ nguyên ... */}
        <div>
          <label>Name</label>
          <input
            type="text"
            value={name}
            onChange={(e) => setName(e.target.value)}
            style={{ width: "100%", padding: "8px" }}
          />
        </div>
        <div>
          <label>Price</label>
          <input
            type="number"
            value={price}
            onChange={(e) => setPrice(e.target.value)}
            style={{ width: "100%", padding: "8px" }}
          />
        </div>

        {/* --- PHẦN CHỌN ẢNH --- */}
        <div
          style={{
            border: "1px solid #ddd",
            padding: "10px",
            borderRadius: "5px",
          }}
        >
          <label style={{ fontWeight: "bold" }}>Image Source:</label>
          <div style={{ marginTop: "5px", marginBottom: "10px" }}>
            <label style={{ marginRight: "15px", cursor: "pointer" }}>
              <input
                type="radio"
                checked={useOnlineUrl}
                onChange={() => setUseOnlineUrl(true)}
              />{" "}
              Online URL
            </label>
            <label style={{ cursor: "pointer" }}>
              <input
                type="radio"
                checked={!useOnlineUrl}
                onChange={() => setUseOnlineUrl(false)}
              />{" "}
              Upload from Computer
            </label>
          </div>

          {useOnlineUrl ? (
            // Option 1: Nhập Link
            <input
              type="text"
              placeholder="Enter image url"
              value={image}
              onChange={(e) => setImage(e.target.value)}
              style={{ width: "100%", padding: "8px" }}
            />
          ) : (
            // Option 2: Upload File
            <div>
              <input
                type="text"
                placeholder="Image path will appear here"
                value={image}
                readOnly
                style={{
                  width: "100%",
                  padding: "8px",
                  marginBottom: "5px",
                  background: "#eee",
                }}
              />
              <input type="file" onChange={uploadFileHandler} />
              {uploading && <span style={{ color: "blue" }}>Uploading...</span>}
            </div>
          )}
        </div>
        {/* --------------------- */}

        <div>
          <label>Category</label>
          <input
            type="text"
            value={category}
            onChange={(e) => setCategory(e.target.value)}
            style={{ width: "100%", padding: "8px" }}
          />
        </div>
        <div>
          <label>Count In Stock</label>
          <input
            type="number"
            value={countInStock}
            onChange={(e) => setCountInStock(e.target.value)}
            style={{ width: "100%", padding: "8px" }}
          />
        </div>
        <div>
          <label>Description</label>
          <textarea
            value={description}
            onChange={(e) => setDescription(e.target.value)}
            rows="5"
            style={{ width: "100%", padding: "8px" }}
          ></textarea>
        </div>

        <button
          type="submit"
          style={{
            background: "#f0c14b",
            border: "1px solid #a88734",
            padding: "10px",
            cursor: "pointer",
            fontWeight: "bold",
          }}
        >
          Update
        </button>
      </form>
    </div>
  );
}

export default ProductEditPage;
