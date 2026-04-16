#!/bin/bash
# Thiệp Cưới - Setup & Verification Script

echo "🎉 Thiệp Cưới - Complete Setup Verification"
echo "==========================================="
echo ""

# Colors
GREEN='\033[0;32m'
RED='\033[0;31m'
YELLOW='\033[1;33m'
NC='\033[0m' # No Color

check_mark() {
    echo -e "${GREEN}✅ $1${NC}"
}

cross_mark() {
    echo -e "${RED}❌ $1${NC}"
}

warning() {
    echo -e "${YELLOW}⚠️  $1${NC}"
}

echo "1️⃣  Kiểm tra File Structure..."
echo "----"

# Check files
declare -a files=(".env" "src/main.js" "src/utils.js" "server.js" "package.json")
for file in "${files[@]}"; do
    if [ -f "$file" ]; then
        check_mark "$file"
    else
        cross_mark "$file không tìm thấy"
    fi
done

echo ""
echo "2️⃣  Kiểm tra Documentation..."
echo "----"

declare -a docs=("START_HERE.md" "DATABASE_SETUP.md" "API_DOCS.md" "README_QUICK_START.md" "SUMMARY.md")
for doc in "${docs[@]}"; do
    if [ -f "$doc" ]; then
        check_mark "$doc"
    else
        cross_mark "$doc không tìm thấy"
    fi
done

echo ""
echo "3️⃣  Kiểm tra Node.js Syntax..."
echo "----"

if node -c server.js 2>/dev/null; then
    check_mark "server.js syntax"
else
    cross_mark "server.js có lỗi syntax"
fi

echo ""
echo "4️⃣  Kiểm tra .env Configuration..."
echo "----"

if grep -q "MONGO_URI" .env; then
    check_mark ".env có MONGO_URI"
else
    cross_mark ".env chưa cấu hình"
fi

if grep -q "PORT" .env; then
    check_mark ".env có PORT"
else
    cross_mark ".env chưa cấu hình PORT"
fi

echo ""
echo "5️⃣  Kiểm tra Dependencies..."
echo "----"

if grep -q "express" package.json; then
    check_mark "express"
else
    cross_mark "express chưa cài"
fi

if grep -q "mongoose" package.json; then
    check_mark "mongoose"
else
    cross_mark "mongoose chưa cài"
fi

if grep -q "cors" package.json; then
    check_mark "cors"
else
    cross_mark "cors chưa cài"
fi

echo ""
echo "6️⃣  Kiểm tra Build..."
echo "----"

if npm run build 2>/dev/null | grep -q "✓"; then
    check_mark "Frontend build"
else
    cross_mark "Frontend build lỗi"
fi

echo ""
echo "=========================================="
echo ""
echo "📝 NEXT STEPS:"
echo ""
echo "1. MongoDB Setup:"
echo "   • Local: Cài MongoDB Community & chạy mongod"
echo "   • Cloud: Tạo cluster tại mongodb.com/cloud/atlas"
echo ""
echo "2. Cấu hình .env:"
echo "   MONGO_URI=mongodb://localhost:27017/thiepcuoi"
echo "   PORT=4000"
echo ""
echo "3. Chạy project:"
echo "   Terminal 1: npm run serve-api"
echo "   Terminal 2: npm run dev"
echo ""
echo "4. Mở browser:"
echo "   http://localhost:5173"
echo ""
echo "📚 Đọc hướng dẫn:"
echo "   → START_HERE.md (diagram & overview)"
echo "   → DATABASE_SETUP.md (chi tiết setup)"
echo "   → API_DOCS.md (endpoint reference)"
echo ""
echo "✅ Tất cả kiểm tra xong! Ready to go! 🚀"
echo "=========================================="
