#!/bin/bash
# MongoDB Setup Script cho Windows/Mac/Linux

echo "🔧 MongoDB Setup Script"
echo "========================"

# Kiểm tra OS
if [[ "$OSTYPE" == "msys" || "$OSTYPE" == "win32" ]]; then
    OS="windows"
    echo "✅ Windows detected"
elif [[ "$OSTYPE" == "darwin"* ]]; then
    OS="mac"
    echo "✅ macOS detected"
else
    OS="linux"
    echo "✅ Linux detected"
fi

echo ""
echo "Chọn cách setup:"
echo "1. MongoDB Local (trên máy - cần cài MongoDB)"
echo "2. MongoDB Atlas (Cloud - dùng ngay)"
echo ""
read -p "Nhập 1 hoặc 2: " choice

if [ "$choice" = "1" ]; then
    echo ""
    echo "📍 MongoDB Local Setup"
    echo "======================="
    
    if [ "$OS" = "mac" ]; then
        echo "🍎 macOS Installation:"
        echo "1. brew tap mongodb/brew"
        echo "2. brew install mongodb-community"
        echo "3. brew services start mongodb-community"
        brew tap mongodb/brew
        brew install mongodb-community
        brew services start mongodb-community
        echo "✅ MongoDB started on macOS"
        
    elif [ "$OS" = "linux" ]; then
        echo "🐧 Linux Installation (Ubuntu/Debian):"
        sudo apt-get install -y mongodb
        sudo service mongod start
        echo "✅ MongoDB started on Linux"
        
    elif [ "$OS" = "windows" ]; then
        echo "🪟 Windows Installation:"
        echo "1. Truy cập: https://www.mongodb.com/try/download/community"
        echo "2. Download MongoDB Community Server"
        echo "3. Chạy installer"
        echo "4. MongoDB sẽ tự chạy như service"
        echo ""
        read -p "Bạn đã cài MongoDB chưa? (y/n) " installed
        if [ "$installed" = "y" ]; then
            echo "✅ MongoDB đã cài"
        else
            echo "❌ Hãy cài MongoDB trước"
            exit 1
        fi
    fi
    
    echo ""
    echo "📋 .env Configuration:"
    echo "MONGO_URI=mongodb://localhost:27017/thiepcuoi" > .env
    echo "PORT=4000" >> .env
    echo "✅ .env đã tạo"
    
    echo ""
    echo "🧪 Kiểm tra kết nối..."
    sleep 2
    
    if [ "$OS" != "windows" ]; then
        if command -v mongosh &> /dev/null; then
            echo "use thiepcuoi" | mongosh
            echo "✅ Kết nối MongoDB thành công!"
        elif command -v mongo &> /dev/null; then
            echo "use thiepcuoi" | mongo
            echo "✅ Kết nối MongoDB thành công!"
        else
            echo "❌ MongoDB client không tìm được"
            exit 1
        fi
    fi

elif [ "$choice" = "2" ]; then
    echo ""
    echo "☁️  MongoDB Atlas Setup"
    echo "======================="
    echo ""
    echo "1️⃣  Truy cập: https://www.mongodb.com/cloud/atlas"
    echo "2️⃣  Đăng ký tài khoản (hoặc đăng nhập)"
    echo "3️⃣  Click 'Create a Database'"
    echo "4️⃣  Chọn 'Free' tier"
    echo "5️⃣  Chọn Region (Asia/Singapore recommended)"
    echo "6️⃣  Đặt tên: Thiepcuoi"
    echo "7️⃣  Click 'Create'"
    echo "8️⃣  Chờ cluster tạo xong (~5 phút)"
    echo "9️⃣  Click 'Connect' → 'Drivers' → 'Node.js'"
    echo "🔟 Copy connection string"
    echo ""
    read -p "Bạn đã copy connection string chưa? (y/n) " copied
    
    if [ "$copied" = "y" ]; then
        read -p "Paste connection string (MongoDB URI): " mongo_uri
        echo ""
        echo "📝 Tạo .env file..."
        echo "MONGO_URI=$mongo_uri" > .env
        echo "PORT=4000" >> .env
        echo "✅ .env đã tạo"
        echo ""
        echo "⚠️  Nhớ thay USERNAME & PASSWORD trong connection string"
        echo ""
        echo "📌 Để cho phép local development, thêm IP whitelist:"
        echo "   1. Vào Network Access"
        echo "   2. Click 'Add IP Address'"
        echo "   3. Chọn 'Allow Access from Anywhere' (0.0.0.0/0)"
    else
        echo "❌ Hãy copy connection string từ MongoDB Atlas"
        exit 1
    fi

else
    echo "❌ Lựa chọn không hợp lệ"
    exit 1
fi

echo ""
echo "🚀 Bạn có thể chạy project bây giờ:"
echo ""
echo "Terminal 1 (Backend API):"
echo "  npm run serve-api"
echo ""
echo "Terminal 2 (Frontend):"
echo "  npm run dev"
echo ""
echo "✅ Setup hoàn thành!"
