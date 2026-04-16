# MongoDB Local Setup for Windows

echo "🔧 MongoDB Setup trên Windows"
echo "=============================="

# Các lựa chọn
echo.
echo "Chọn một trong các cách sau:"
echo.
echo "=== CÁCH 1: MongoDB Local (Recommended) ==="
echo "1. Download MongoDB Community: https://www.mongodb.com/try/download/community"
echo "2. Chạy installer (dùng default settings)"
echo "3. MongoDB sẽ tự start như service"
echo "4. Tạo .env file với nội dung dưới:"
echo.
echo "   MONGO_URI=mongodb://localhost:27017/thiepcuoi"
echo "   PORT=4000"
echo.
echo "=== CÁCH 2: Docker (nếu đã cài Docker) ==="
echo "docker run -d -p 27017:27017 --name mongodb mongo:latest"
echo.
echo "=== CÁCH 3: MongoDB Atlas Cloud ==="
echo "1. Truy cập: https://www.mongodb.com/cloud/atlas"
echo "2. Tạo cluster miễn phí"
echo "3. Copy connection string"
echo "4. Thay vào .env file"
echo.
pause
