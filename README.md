# 🎄 Christmas Next.js - Chúc Mừng Giáng Sinh

Trang web Giáng Sinh làm bằng **Next.js (HTML/CSS/JS hiện đại)**, sẵn sàng deploy lên **Vercel** trong 2 phút.

## Tính năng
- ❄️ Tuyết rơi bằng Canvas
- 🎄 Cây thông + đèn nhấp nháy animation CSS
- ⏰ Đếm ngược tới 25/12 theo thời gian thực
- 🎁 Tạo thiệp: nhập tên, random lời chúc, chia sẻ/copy

## Chạy ở máy local
```bash
npm install
npm run dev
# mở http://localhost:3000
```

## Deploy lên Vercel (cách dễ nhất)

### Cách 1: Qua GitHub
1. Tạo repo GitHub mới, upload toàn bộ code trong thư mục này lên (trừ `node_modules`)
2. Vào https://vercel.com -> Sign in bằng GitHub
3. **Add New > Project** -> chọn repo vừa tạo -> **Deploy**
4. Xong, Vercel cho bạn 1 link dạng `ten-project.vercel.app`

### Cách 2: Qua Vercel CLI
```bash
npm i -g vercel
vercel
# đăng nhập, bấm Enter theo mặc định là xong
```

## Cấu trúc
```
app/
  layout.js    # khung HTML chung + metadata
  page.js      # trang chính (JS)
  globals.css  # toàn bộ CSS
components/
  Snowfall.js  # hiệu ứng tuyết rơi
package.json
next.config.js
```

## Tuỳ chỉnh nhanh
- Đổi lời chúc: sửa mảng `WISHES` trong `app/page.js`
- Đổi màu / font: sửa `app/globals.css`
- Đổi tiêu đề tab: sửa `metadata` trong `app/layout.js`
