# 🎯 Kết Nối MongoDB Compass & Chạy Project - Full Guide

## ✅ Bạn Đã Cài Xong

- ✅ MongoDB Compass (đã mở)
- ✅ MongoDB được cài (chạy background)
- ✅ Code sẵn sàng

---

## 📋 STEP 1: Kết Nối Compass (5 giây)

### Trong MongoDB Compass (hình của bạn):

1. Click nút xanh **"Add new connection"**
2. Dán: `mongodb://localhost:27017`
3. Click **"Connect"**

→ **✅ Nếu thành công**, bạn sẽ thấy:

- Bên trái: Danh sách databases
- Mục "thiepcuoi" sẽ xuất hiện sau khi chạy backend

---

## 🚀 STEP 2: Chạy Backend (Terminal 1)

```bash
cd d:\Thiepcuoi
npm run serve-api
```

**Khi thành công sẽ hiển thị:**

```
MongoDB connected
API server running at http://localhost:4000
```

✅ **Giữ terminal này mở**

---

## 💻 STEP 3: Chạy Frontend (Terminal 2 - MỚI)

```bash
cd d:\Thiepcuoi
npm run dev
```

**Khi thành công sẽ hiển thị:**

```
http://localhost:5173
```

✅ **Giữ terminal này mở**

---

## 🧪 STEP 4: Test Trên Website

1. **Mở browser**: http://localhost:5173
2. **Scroll xuống** → Tìm mục **"Sổ lưu bút"**
3. **Điền form:**
   - Tên của bạn: "Lan Anh"
   - Lời chúc: "Chúc hạnh phúc trăm năm"
4. **Click** "Gửi lời chúc"

→ **✅ Sẽ thấy**: "Lời chúc đã được gửi thành công"

---

## 📊 STEP 5: Xem Dữ Liệu Trong Compass

### Giờ bạn sẽ thấy database xuất hiện:

1. **MongoDB Compass** → Refresh (nếu cần)
2. **Bên trái**: Click vào **"thiepcuoi"** database
3. **Collections**: Click vào **"journals"** collection
4. **Bây giờ bạn sẽ thấy**:

```
{
  _id: ObjectId("..."),
  name: "Lan Anh",
  message: "Chúc hạnh phúc trăm năm",
  createdAt: 2026-04-16T...
}
```

→ ✅ **Dữ liệu từ website đã lưu vào database!**

---

## 🔄 Reload Để Xem Tự Động Update

1. Gửi thêm vài wish nữa từ website
2. Compass sẽ tự update (hoặc bạn refresh)
3. Tất cả wishes sẽ xuất hiện trong "journals" collection

---

## 💡 Giải Thích

```
Browser (localhost:5173)
    ↓ submit form
Frontend (main.js)
    ↓ POST /api/journals
Vite Proxy (:5173)
    ↓ proxy to
Backend (localhost:4000)
    ↓ validate input
Express Server
    ↓ save to
MongoDB (localStorage)
    ↓
Compass (UI để xem)
```

---

## 📱 Thêm RSVP (Tùy chọn)

1. Scroll xuống website
2. Tìm mục **"Xác nhận tham dự"**
3. Điền:
   - Họ và tên: "Tên bạn"
   - Số người: 2
   - Ghi chú: "Ăn chay"
4. Click "Gửi xác nhận"

→ Compass sẽ hiện collection mới **"rsvps"**

---

## ⚠️ Nếu Lỗi

### Backend không chạy

```bash
# Kiểm tra:
node -c server.cjs
# Nếu OK, chạy:
npm run serve-api
```

### Frontend không mở

```bash
# Kiểm tra cổng 5173:
npm run dev
```

### Compass không kết nối

```bash
# Connection string phải đúng:
mongodb://localhost:27017
# Nếu lỗi, kiểm tra MongoDB chạy:
tasklist | findstr mongod  # Windows
```

### Data không xuất hiện

- Kiểm tra DevTools Network tab `/api/journals`
- Response status phải là `201` hoặc `200`
- Refresh Compass

---

## ✅ Checklist

- [ ] Compass mở & kết nối thành công
- [ ] Terminal 1: `npm run serve-api` ✅ running
- [ ] Terminal 2: `npm run dev` ✅ running
- [ ] Browser: http://localhost:5173 ✅ mở được
- [ ] Gửi form thành công (msg: "Lời chúc đã được gửi")
- [ ] Compass làm mới & thấy database "thiepcuoi"
- [ ] Thấy collection "journals" với dữ liệu của bạn

---

## 🎉 Done!

**Bạn giờ có hệ thống hoàn chỉnh:**

- ✅ Website frontend
- ✅ Backend API
- ✅ MongoDB database
- ✅ Data persistence
- ✅ Visual database viewer (Compass)

---

📖 **Đọc thêm**: [API_DOCS.md](API_DOCS.md)
