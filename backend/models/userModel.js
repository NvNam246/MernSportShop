const mongoose = require("mongoose");
const bcrypt = require("bcryptjs"); // Nhập thư viện mã hóa

const userSchema = mongoose.Schema(
  {
    name: {
      type: String,
      required: true,
    },
    email: {
      type: String,
      required: true,
      unique: true, // Không được trùng email
    },
    password: {
      type: String,
      required: true,
    },
    isAdmin: {
      type: Boolean,
      required: true,
      default: false, // Mặc định là khách hàng thường
    },
  },
  {
    timestamps: true,
  },
);

// --- PHẦN QUAN TRỌNG: MÃ HÓA MẬT KHẨU ---
// Hàm này chạy TRƯỚC KHI (pre) lệnh .save() được thực thi
userSchema.pre("save", async function (next) {
  // Nếu mật khẩu không bị sửa đổi thì bỏ qua (dùng cho lúc update profile)
  if (!this.isModified("password")) {
    next();
  }

  // Tạo 'muối' (salt) để mã hóa phức tạp hơn
  const salt = await bcrypt.genSalt(10);
  // Băm nát mật khẩu cũ thành chuỗi mã hóa
  this.password = await bcrypt.hash(this.password, salt);
});

// --- HÀM KIỂM TRA MẬT KHẨU ---
// Dùng khi User đăng nhập: So sánh mật khẩu nhập vào vs mật khẩu đã mã hóa trong DB
userSchema.methods.matchPassword = async function (enteredPassword) {
  return await bcrypt.compare(enteredPassword, this.password);
};

const User = mongoose.model("User", userSchema);

module.exports = User;
