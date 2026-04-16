# 🚀 Start Here - MongoDB & Database Setup

## 🎯 Bạn muốn gì?

### 💨 **1 phút setup** - Chọn cách này!

→ File: [README_QUICK_START.md](./README_QUICK_START.md)

### 📖 **5 phút setup chi tiết**

→ File: [DATABASE_SETUP.md](./DATABASE_SETUP.md)

### 🔌 **API endpoints reference**

→ File: [API_DOCS.md](./API_DOCS.md)

---

## 🎬 Video Flow

```
┌─────────────────────────────────────────────────────────┐
│           TÀI KHOẢN MONGODB (Chọn 1)                   │
├─────────────────┬───────────────────────────────────────┤
│  LOCAL          │  CLOUD (ATLAS)                        │
├─────────────────┼───────────────────────────────────────┤
│ • Máy của bạn   │ • mongodb.com/cloud/atlas             │
│ • Tải MongoDB   │ • Tạo cluster miễn phí               │
│ • Chạy mongod   │ • Copy connection string             │
│ • localhost:...  │ • 0.0.0.0/0 whitelist               │
└─────────────────┴───────────────────────────────────────┘
                        ↓
        ┌───────────────────────────────┐
        │  Edit .env file:              │
        │  MONGO_URI=...                │
        │  PORT=4000                    │
        └───────────────────────────────┘
                        ↓
        ┌───────────────────────────────┐
        │   npm run serve-api           │  Terminal 1
        │   [API running :4000]         │
        └───────────────────────────────┘
                        ↓
        ┌───────────────────────────────┐
        │   npm run dev                 │  Terminal 2
        │   [Frontend :5173]            │
        └───────────────────────────────┘
                        ↓
        ┌───────────────────────────────┐
        │  Open localhost:5173          │
        │  Fill form & Submit           │
        └───────────────────────────────┘
                        ↓
        "✅ Data saved to MongoDB!"
```

---

## 📋 Checklist

### Trước khi chạy

- [ ] Đã chọn Local hoặc Cloud?
- [ ] Đã tải/setup MongoDB?
- [ ] Đã Update .env?
- [ ] `node -c server.js` ✅
- [ ] `npm run build` ✅

### Lúc chạy

- [ ] Terminal 1: `npm run serve-api` (port 4000)
- [ ] Terminal 2: `npm run dev` (port 5173)
- [ ] Mở browser: http://localhost:5173
- [ ] Kiểm tra Network tab khi submit form

### Sau khi test

- [ ] Lời chúc xuất hiện ✅
- [ ] RSVP lưu được ✅
- [ ] Reload page vẫn thấy data ✅
- [ ] DevTools Network tab không lỗi ✅

---

## 🆘 Quick Troubleshoot

| Lỗi                   | Fix                                                   |
| --------------------- | ----------------------------------------------------- |
| Connect ECONNREFUSED  | `mongod` hoặc `brew services start mongodb-community` |
| 404 /api/journals     | Backend chưa chạy. Chạy `npm run serve-api`           |
| Data không lưu        | Kiểm tra DevTools Network tab → Response status       |
| CORS error            | Vite proxy config sai. Xem vite.config.js             |
| 429 Too Many Requests | Quá nhiều request. Restart server.                    |

---

## 📱 Next: Chạy Project

→ Chọn setup cách của bạn:

- **Local**: Xem [DATABASE_SETUP.md - Cách 1](./DATABASE_SETUP.md#-cách-1-mongodb-local-đơn-giản-nhất)
- **Cloud**: Xem [DATABASE_SETUP.md - Cách 2](./DATABASE_SETUP.md#-cách-2-mongodb-atlas-cloud---recommend)
