# 🔌 API Endpoints Documentation

## Base URL

```
http://localhost:4000
```

---

## 📌 Journals (Lời chúc - Sổ lưu bút)

### GET /api/journals - Lấy tất cả lời chúc

```bash
curl http://localhost:4000/api/journals
```

**Response:**

```json
{
  "data": [
    {
      "_id": "507f1f77bcf86cd799439011",
      "name": "Lan Anh",
      "message": "Chúc hai bạn trăm năm hạnh phúc",
      "createdAt": "2026-04-16T10:30:00.000Z"
    }
  ],
  "pagination": {
    "page": 1,
    "limit": 20,
    "total": 5,
    "pages": 1
  }
}
```

**Query Parameters:**

- `page` (optional): Trang thứ mấy. Default: 1
- `limit` (optional): Items per page. Default: 20, Max: 50

**Example with pagination:**

```bash
curl "http://localhost:4000/api/journals?page=1&limit=10"
```

---

### POST /api/journals - Thêm lời chúc

```bash
curl -X POST http://localhost:4000/api/journals \
  -H "Content-Type: application/json" \
  -d '{
    "name": "Minh Quân",
    "message": "Chúc hai bạn yêu thương và hạnh phúc"
  }'
```

**Request Body:**

```json
{
  "name": "string (2-100 ký tự, bắt buộc)",
  "message": "string (5-1000 ký tự, bắt buộc)"
}
```

**Response (201 Created):**

```json
{
  "_id": "507f1f77bcf86cd799439011",
  "name": "Minh Quân",
  "message": "Chúc hai bạn yêu thương và hạnh phúc",
  "createdAt": "2026-04-16T10:35:00.000Z"
}
```

**Error Responses:**

- `400`: Validation error (name/message không hợp lệ)
- `429`: Quá nhiều request (>50/giờ)
- `500`: Server error

---

## 📌 RSVPs (Xác nhận tham dự)

### GET /api/rsvp - Lấy tất cả xác nhận tham dự

```bash
curl http://localhost:4000/api/rsvp
```

**Response:**

```json
{
  "data": [
    {
      "_id": "507f1f77bcf86cd799439012",
      "guest": "Tâm Anh",
      "attendees": 2,
      "note": "Ăn chay",
      "createdAt": "2026-04-16T11:00:00.000Z"
    }
  ],
  "pagination": {
    "page": 1,
    "limit": 20,
    "total": 3,
    "pages": 1
  }
}
```

---

### POST /api/rsvp - Thêm xác nhận tham dự

```bash
curl -X POST http://localhost:4000/api/rsvp \
  -H "Content-Type: application/json" \
  -d '{
    "guest": "Hồng Anh",
    "attendees": 3,
    "note": "Đến buổi tối"
  }'
```

**Request Body:**

```json
{
  "guest": "string (2-100 ký tự, bắt buộc)",
  "attendees": "number (1-20, bắt buộc)",
  "note": "string (max 500 ký tự, optional)"
}
```

**Response (201 Created):**

```json
{
  "_id": "507f1f77bcf86cd799439012",
  "guest": "Hồng Anh",
  "attendees": 3,
  "note": "Đến buổi tối",
  "createdAt": "2026-04-16T11:05:00.000Z"
}
```

---

## ⚠️ Rate Limiting

- **Limit**: 50 requests per hour per IP
- **Status**: 429 (Too Many Requests)
- **Message**: "Quá nhiều yêu cầu. Vui lòng thử lại sau."

---

## 🔐 Validation Rules

### Name/Guest Validation

- Min length: 2 ký tự
- Max length: 100 ký tự
- Allowed: Letters (a-z, A-Z), numbers, spaces, Vietnamese characters
- Pattern: `/^[a-zA-Z0-9\s\u0100-\u1EFF]+$/`

### Message Validation

- Min length: 5 ký tự
- Max length: 1000 ký tự

### Attendees Validation

- Min: 1 người
- Max: 20 người
- Type: Integer

### Note Validation

- Max length: 500 ký tự
- Optional field

---

## 📱 Frontend Integration (Sẵn sàng)

Code đã được update để:

1. ✅ Gọi GET `/api/journals` khi page load
2. ✅ Hiển thị wishes từ database + local storage
3. ✅ POST lời chúc mới lên server
4. ✅ POST RSVP lên server
5. ✅ Fallback lưu local nếu server down

---

## 🧪 Quick Test Script

```javascript
// Test thêm lời chúc
async function testAddWish() {
  const res = await fetch("/api/journals", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({
      name: "Người Tester",
      message: "Đây là test từ console",
    }),
  });
  console.log(await res.json());
}

// Test lấy danh sách
async function testGetWishes() {
  const res = await fetch("/api/journals");
  console.log(await res.json());
}

// Chạy
testAddWish();
testGetWishes();
```
