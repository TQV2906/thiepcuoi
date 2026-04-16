# 🎬 Các Bước Tiếp Theo Sau Khi Cài MongoDB Compass

## ✅ Step 1: Kết Nối MongoDB Compass (Optional - chỉ để xem dữ liệu)

1. **Mở MongoDB Compass** (bạn đã cài rồi)
2. Click **"+ New Connection"**
3. Connection String: `mongodb://localhost:27017`
4. Click **"Connect"**

→ Bây giờ Compass sẽ hiển thị tất cả databases trên máy

---

## 🚀 Step 2: Chạy Project (Quan Trọng!)

### Terminal 1 - Backend API:

```bash
cd d:\Thiepcuoi
npm run serve-api
```

**Khi thành công sẽ hiển thị:**

```
API server running at http://localhost:4000
```

### Terminal 2 - Frontend Dev:

```bash
cd d:\Thiepcuoi
npm run dev
```

**Khi thành công sẽ hiển thị:**

```
http://localhost:5173
```

---

## 🧪 Step 3: Test Website

1. **Mở browser**: http://localhost:5173
2. **Scroll xuống** → Mục "Sổ lưu bút"
3. **Điền form:**
   - Tên: "Bạn"
   - Lời chúc: "Chúc hạnh phúc"
4. **Click** "Gửi lời chúc"

→ **✅ SUCCESS!** Dữ liệu sẽ lưu vào MongoDB

---

## 📊 Step 4: Xem Dữ Liệu trong Compass

1. **Mở MongoDB Compass**
2. **Navigation**: Databases → **thiepcuoi** → **journals**
3. **Bạn sẽ thấy**:

```
{
  _id: ObjectId("..."),
  name: "Bạn",
  message: "Chúc hạnh phúc",
  createdAt: 2026-04-16T...
}
```

---

## 🔍 Debug DevTools (Nếu Lỗi)

1. Mở http://localhost:5173
2. Nhấn **F12** → **Network** tab
3. Khi gửi form, kiểm tra:
   - Request `POST /api/journals`
   - Response status: **201** hoặc **200**

**Nếu error:**

- Check Terminal 1 có "API server running" không?
- Check .env có setup MONGO_URI không?

---

## 📋 Checklist

- [ ] MongoDB Compass mở được
- [ ] Terminal 1: `npm run serve-api` (port 4000)
- [ ] Terminal 2: `npm run dev` (port 5173)
- [ ] http://localhost:5173 mở được
- [ ] Gửi form thành công
- [ ] Compass thấy dữ liệu

---

## ⚠️ Nếu Backend Lỗi

Chạy lệnh này để check:

```bash
cd d:\Thiepcuoi
node -c server.js
# Nếu không có error = syntax OK
```

Kiểm tra .env:

```bash
cat .env
# Phải có:
# MONGO_URI=mongodb://localhost:27017/thiepcuoi
# PORT=4000
```

---

**👉 Giờ: Mở 2 Terminal và chạy lệnh ở Step 2!**
