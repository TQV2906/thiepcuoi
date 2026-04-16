# Deployment Guide: Netlify + Railway

## Step 1: Setup MongoDB Atlas (Database)

1. Vào https://mongodb.com/cloud/atlas
2. Tạo account miễn phí
3. Tạo Free Cluster (0$ forever)
4. Tìm **Connection String**:
   - Copy string dạng: `mongodb+srv://user:pass@cluster.mongodb.net/thiepcuoi`
   - Lưu lại, sẽ dùng ở Railway

---

## Step 2: Push Code to GitHub

```bash
cd d:\Thiepcuoi

# 1. Init git
git init

# 2. Add all files
git add .

# 3. Commit
git commit -m "Wedding invitation - ready to deploy"

# 4. Create repo on github.com
# Repo name: thiepcuoi

# 5. Push (on Windows Git Bash)
git branch -M main
git remote add origin https://github.com/YOUR_USERNAME/thiepcuoi.git
git push -u origin main
```

---

## Step 3: Deploy Backend to Railway

1. Vào https://railway.app
2. Login bằng GitHub
3. Click **"New Project"** → **"Deploy from GitHub"**
4. Chọn repo `thiepcuoi`
5. Railway tự detect Node.js app

**Cấu hình Environment Variables:**
- Click project → **Variables**
- Thêm biến:
  ```
  MONGO_URI=mongodb+srv://user:pass@cluster.mongodb.net/thiepcuoi
  PORT=4000
  ```

**Copy Railway URL:**
- Sau deploy, vào **Settings** → Copy URL (dạng: `https://thiepcuoi-production-xxx.up.railway.app`)
- Lưu lại, dùng cho Netlify

---

## Step 4: Update Frontend Config

Sửa `vite.config.js`:

```javascript
export default {
  plugins: [vue()],
  server: {
    proxy: {
      "/api": {
        target: "https://thiepcuoi-production-xxx.up.railway.app",  // ← Paste Railway URL
        changeOrigin: true,
        secure: false,
      },
    },
  },
};
```

Build lại:
```bash
npm run build
```

---

## Step 5: Deploy Frontend to Netlify

1. Vào https://app.netlify.com
2. Login bằng GitHub
3. Click **"Add new site"** → **"Import an existing project"**
4. Chọn repo `thiepcuoi`
5. Cấu hình:
   - **Build command**: `npm run build`
   - **Publish directory**: `dist`
6. Click **Deploy**

**Netlify URL:**
- Site name dạng: `https://thiepcuoi-99.netlify.app`

---

## ✅ DONE! Link chia sẻ:

https://thiepcuoi-99.netlify.app

---

## 📝 Troubleshooting

**Error: CORS**
- Check CORS on server.cjs (Line 7)
- Ensure `app.use(cors())` exists

**Error: 502 Bad Gateway**
- Check Railway backend logs
- Verify MONGO_URI environment variable

**Error: API not responding**
- Go to Railway Settings → Check URL
- Verify proxy in vite.config.js matches exactly
