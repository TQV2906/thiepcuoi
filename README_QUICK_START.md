# 📺 Thiệp Cưới Interative - Complete Setup & Run Guide

## 📍 Quick Start (5 phút)

### Step 1: Setup Database

Chọn **một** trong **hai** cách dưới:

#### ⚡ Cách A: MongoDB Local (dễ nhất)

1. Download MongoDB Community: https://www.mongodb.com/try/download/community
2. Cài đặt với settings mặc định (Windows sẽ tự start service)
3. Kiểm tra:
   ```bash
   mongosh
   > use thiepcuoi
   > db
   # Sẽ hiện "thiepcuoi"
   ```
4. File `.env` đã có sẵn:
   ```
   MONGO_URI=mongodb://localhost:27017/thiepcuoi
   PORT=4000
   ```

#### ☁️ Cách B: MongoDB Atlas (Cloud - không cần cài)

1. Truy cập: https://www.mongodb.com/cloud/atlas
2. Tạo tài khoản miễn phí
3. Tạo cluster miễn phí (chọn Asia/Singapore)
4. Copy connection string từ "Connect" → "Drivers"
5. Sửa file `.env`:
   ```
   MONGO_URI=mongodb+srv://USERNAME:PASSWORD@cluster...
   PORT=4000
   ```
6. Thêm IP whitelist: Network Access → "Add IP Address" → "0.0.0.0/0"

---

### Step 2: Chạy Project

**Terminal 1** - Backend API:

```bash
npm run serve-api
# Output: API server running at http://localhost:4000
```

**Terminal 2** - Frontend:

```bash
npm run dev
# Output: http://localhost:5173
```

### Step 3: Test Chức Năng

Mở http://localhost:5173 → Điền form "Gửi lời chúc" → Click "Gửi lời chúc"

**✅ Dữ liệu sẽ được lưu vào database!**

---

## 🏗️ Architecture

```
Frontend (Vite + Vanilla JS)
        ↓ fetch
    API Gateway (Vite proxy)
        ↓
Backend (Express.js)
  ├─ POST /api/journals (thêm lời chúc)
  ├─ GET /api/journals (lấy lời chúc)
  ├─ POST /api/rsvp (thêm xác nhận)
  └─ GET /api/rsvp (lấy danh sách xác nhận)
        ↓
    MongoDB
  ├─ journals (lời chúc)
  └─ rsvps (xác nhận tham dự)
```

---

## 📚 Dữ Liệu được Lưu

### 1. **Sổ Lưu Bút (Journals)**

```javascript
{
  _id: ObjectId,           // ID tự động
  name: "Lan Anh",        // Tên người chúc
  message: "Chúc hạnh phúc", // Lời chúc
  createdAt: Date         // Thời gian tạo
}
```

### 2. **Xác Nhận Tham Dự (RSVPs)**

```javascript
{
  _id: ObjectId,
  guest: "Minh Quân",     // Tên khách
  attendees: 2,           // Số người
  note: "Ăn chay",        // Ghi chú
  createdAt: Date
}
```

---

## 🧪 Test API bằng Curl

### Thêm lời chúc

```bash
curl -X POST http://localhost:4000/api/journals \
  -H "Content-Type: application/json" \
  -d '{
    "name": "Bạn",
    "message": "Chúc hạnh phúc trăm năm"
  }'
```

### Xem tất cả (có phân trang)

```bash
curl "http://localhost:4000/api/journals?page=1&limit=20"
```

### Thêm RSVP

```bash
curl -X POST http://localhost:4000/api/rsvp \
  -H "Content-Type: application/json" \
  -d '{
    "guest": "Tên khách",
    "attendees": 2,
    "note": "Ghi chú"
  }'
```

---

## 🔍 Kiểm Tra trong Browser DevTools

1. Mở http://localhost:5173
2. Mở DevTools (F12) → Network tab
3. Gửi form
4. Xem request → Response từ server
5. Dữ liệu sẽ xuất hiện trong trang

---

## 📊 Kiểm Tra Database trực tiếp

### MongoDB Local

```bash
mongosh
> use thiepcuoi
> db.journals.find()
> db.journals.countDocuments()  # đếm số lời chúc
> db.rsvps.find()
> db.rsvps.countDocuments()     # đếm số RSVP
```

### MongoDB Atlas

```bash
# Dùng GUI interface tại MongoDB Atlas
# Hoặc kết nối bằng MongoDB Compass (desktop app)
# Hoặc dùng mongosh với connection string
```

---

## 📁 File Structure

```
Thiepcuoi/
├── .env                  📝 Config (username/password)
├── .env.example          📖 Template
├── DATABASE_SETUP.md     📖 Chi tiết setup database
├── API_DOCS.md           📖 API documentation
├── README_QUICK_START.md 📖 File này
│
├── server.js             🔧 Backend (Express + MongoDB)
│   └── Chứa:
│       ├─ POST /api/journals
│       ├─ GET /api/journals
│       ├─ POST /api/rsvp
│       ├─ GET /api/rsvp
│       ├─ Validation
│       ├─ Rate limiting
│       └─ Database models
│
├── src/
│   ├── main.js          💻 Frontend logic
│   ├── utils.js         🛠️  Helper functions
│   ├── style.css        🎨 Styling
│   └── counter.js       (demo, không dùng)
│
├── package.json
└── vite.config.js
```

---

## ⚙️ Features Đã Implement

### Backend

- ✅ **Validation**: Input validation (name, message, attendees, etc.)
- ✅ **Rate Limiting**: 50 requests/hour/IP
- ✅ **Pagination**: GET journals & rsvp support page/limit
- ✅ **Error Handling**: Chi tiết error messages
- ✅ **Password**: Độ dài password hợp lệ
- ✅ **Regex**: Chỉ cho alphabets + Vietnamese ký tự

### Frontend

- ✅ **API Integration**: apiCall() helper
- ✅ **Error Handling**: Fallback to localStorage nếu API down
- ✅ **Throttle Scroll**: Tối ưu performance
- ✅ **Auto-stop Countdown**: Dừng sau ngày cưới
- ✅ **Responsive**: Mobile-friendly
- ✅ **Pagination**: Load limit 100 wishes

---

## 🚨 Common Issues & Solutions

### ❌ "connect ECONNREFUSED 127.0.0.1:27017"

**Lỗi**: MongoDB chưa chạy
**Fix**:

```bash
# Windows: MongoDB sẽ auto-start, hoặc:
mongod

# Mac:
brew services start mongodb-community

# Linux:
sudo systemctl start mongod
```

### ❌ "not authorized on admin"

**Lỗi**: Username/password sai
**Fix**:

- Kiểm tra `.env` file
- Xác nhận username/password đúng
- Thử reset password trên MongoDB Atlas

### ❌ Frontend không lấy được dữ liệu

**Lỗi**: Backend API down hoặc frontend fetch error
**Fix**:

```bash
# Kiểm tra backend chạy:
curl http://localhost:4000

# Kiểm tra vite proxy config:
# vite.config.js phải có "/api" proxy
```

### ❌ "429 Too Many Requests"

**Lỗi**: Gọi API quá nhiều
**Fix**: Rate limit là 50 request/giờ. Đợi hoặc restart server.

---

## 🔐 Security Notes

- ✅ **Input Sanitization**: `safeHtml()` escape XSS
- ✅ **Validation**: Server-side validation bắt buộc
- ✅ **Regex Filter**: Chỉ cho Alphabet + Vietnamese ký tự
- ✅ **Rate Limiting**: Protect against DDoS
- ✅ **CORS**: Configured safely

⚠️ **Lưu ý**: Nếu deploy production, thêm:

- Authentication & Authorization
- HTTPS
- Environment variables (không hardcode)
- Database backup
- Input encryption

---

## 📝 .env Configuration

```ini
# MongoDB Connection String
# Local: mongodb://localhost:27017/thiepcuoi
# Cloud: mongodb+srv://user:pass@cluster.mongodb.net/thiepcuoi

MONGO_URI=mongodb://localhost:27017/thiepcuoi
PORT=4000
```

---

## 🆘 Support Commands

```bash
# Kiểm tra backend syntax
node -c server.js

# Build frontend
npm run build

# Test API
npm run serve-api

# Dev mode
npm run dev

# Preview build
npm run preview
```

---

## ✨ Next Steps (Optional)

1. **Thêm Authentication**: Login = chỉ cho phép ghi wishes
2. **Admin Dashboard**: Xem tất cả wishes/RSVP
3. **Email Notification**: Gửi email khi có RSVP mới
4. **SMS Reminder**: Nhắn SMS trước ngày cưới
5. **Donation Page**: Nhận tiền qua payment gateway
6. **Photo Upload**: Upload ảnh trực tiếp

---

## 📖 Tài Liệu Thêm

- [DATABASE_SETUP.md](./DATABASE_SETUP.md) - Chi tiết setup database
- [API_DOCS.md](./API_DOCS.md) - Full API documentation
- [MongoDB Docs](https://docs.mongodb.com)
- [Express.js Docs](https://expressjs.com)
- [Vite Docs](https://vitejs.dev)

---

**🎉 Xong! Bạn đã có Website Thiệp Cưới hoàn chỉnh với Database!**
