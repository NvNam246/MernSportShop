const path = require("path");
const express = require("express");
const multer = require("multer");
const router = express.Router();

const storage = multer.diskStorage({
  destination(req, file, cb) {
    cb(null, "uploads/"); // Lưu vào thư mục uploads
  },
  filename(req, file, cb) {
    // Đặt tên file: tên-gốc + ngày-giờ + đuôi-file (để tránh trùng tên)
    cb(
      null,
      `${file.fieldname}-${Date.now()}${path.extname(file.originalname)}`,
    );
  },
});

// Chỉ cho phép upload ảnh
function checkFileType(file, cb) {
  const filetypes = /jpg|jpeg|png/;
  const extname = filetypes.test(path.extname(file.originalname).toLowerCase());
  const mimetype = filetypes.test(file.mimetype);

  if (extname && mimetype) {
    return cb(null, true);
  } else {
    cb("Images only!");
  }
}

const upload = multer({
  storage,
  fileFilter: function (req, file, cb) {
    checkFileType(file, cb);
  },
});

// API Upload: POST /api/upload
router.post("/", upload.single("image"), (req, res) => {
  // Trả về đường dẫn file đã lưu
  res.send(`/${req.file.path.replace(/\\/g, "/")}`);
});

module.exports = router;
