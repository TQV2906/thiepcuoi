# 📚 Hướng Dẫn Setup Database Thiệp Cưới

## 🔧 Cách 1: MongoDB Local (Đơn giản nhất)

### 1. Download & Cài MongoDB Community Edition

- **Windows**: https://www.mongodb.com/try/download/community
- **Mac**: `brew tap mongodb/brew && brew install mongodb-community`
- **Linux**: https://docs.mongodb.com/manual/administration/install-on-linux/

### 2. Chạy MongoDB Service

**Windows:**

```bash
# Nếu cài bằng MSI, MongoDB sẽ chạy tự động như service
# Kiểm tra: Mở Task Manager → tìm "mongod.exe"

# Hoặc chạy thủ công:
mongod
```

**Mac/Linux:**

```bash
brew services start mongodb-community
# hoặc
mongod --dbpath /usr/local/var/mongodb
```

### 3. Kiểm tra kết nối

```bash
mongosh  # hoặc mongo (bản cũ)
```

### 4. File `.env` đã sẵn sàng

```
MONGO_URI=mongodb://localhost:27017/thiepcuoi
PORT=4000
```

---

## ☁️ Cách 2: MongoDB Atlas (Cloud - Recommend)

### 1. Tạo tài khoản

- Truy cập: https://www.mongodb.com/cloud/atlas
- Đăng ký tài khoản Google/Email

### 2. Tạo Cluster

1. Click "Create a Database"
2. Chọn "Free" tier
3. Chọn Region gần bạn nhất (Asia/Singapore)
4. Đặt tên: `Thiepcuoi`
5. Click "Create"

### 3. Lấy Connection String

1. Click nút "Connect"
2. Chọn "Drivers" → "Node.js"
3. Copy connection string
4. Ghi vào `.env`:

```
MONGO_URI=mongodb+srv://USERNAME:PASSWORD@cluster.mongodb.net/thiepcuoi?retryWrites=true&w=majority
```

_(Thay USERNAME, PASSWORD bằng thông tin bạn tạo)_

### 4. Whitelist IP Address

1. Nếu lỗi "not authorized", go to "Network Access"
2. Click "Add IP Address"
3. Chọn "Allow Access from Anywhere" (0.0.0.0/0) cho development

---

## ▶️ Chạy Project

### Terminal 1: Backend API

```bash
npm run serve-api
# Output: API server running at http://localhost:4000
```

### Terminal 2: Frontend Dev

```bash
npm run dev
# Output: http://localhost:5173
```

### Terminal 3 (Optional): Kiểm tra Database

```bash
mongosh  # hoặc mongo
use thiepcuoi
db.journals.find()  # xem tất cả wishes
db.rsvps.find()     # xem tất cả RSVP
```

---

## 📝 Dữ Liệu được lưu

### Bảng Journals (Lời chúc)

```javascript
{
  _id: ObjectId,
  name: "Lan Anh",
  message: "Chúc hai bạn hạnh phúc...",
  createdAt: 2026-04-16T...
}
```

### Bảng RSVPs (Xác nhận tham dự)

```javascript
{
  _id: ObjectId,
  guest: "Minh Quân",
  attendees: 2,
  note: "Ăn chay",
  createdAt: 2026-04-16T...
}
```

---

## 🧪 Test API bằng curl

### Thêm lời chúc

```bash
curl -X POST http://localhost:4000/api/journals \
  -H "Content-Type: application/json" \
  -d '{"name":"Bạn","message":"Chúc hạnh phúc"}'
```

### Lấy tất cả lời chúc

```bash
curl http://localhost:4000/api/journals
```

### Thêm RSVP

```bash
curl -X POST http://localhost:4000/api/rsvp \
  -H "Content-Type: application/json" \
  -d '{"guest":"Tên bạn","attendees":2,"note":"Ghi chú"}'
```

### Lấy tất cả RSVP

```bash
curl http://localhost:4000/api/rsvp
```

---

## ⚠️ Troubleshooting

### Lỗi "connect ECONNREFUSED 127.0.0.1:27017"

→ MongoDB chưa chạy. Chạy `mongod` trước

### Lỗi "not authorized on admin"

→ Kiểm tra username/password trong MONGO_URI

### Frontend không gọi được API

→ Chắc chắn backend chạy ở port 4000
→ Kiểm tra vite.config.js đã proxy `/api` chưa

---

## 📊 Kiểm tra dữ liệu trong Browser

1. Mở http://localhost:5173
2. Điền form "Gửi lời chúc"
3. Click "Gửi lời chúc"
4. Mở DevTools → Network tab
5. Xem request `/api/journals` → Response sẽ có data của bạn

---

✅ Xong! Giờ bạn có:

- ✅ Backend lưu wishes + RSVP vào database
- ✅ Frontend fetch & display dữ liệu
- ✅ Rate limit & validation
- ✅ Pagination
