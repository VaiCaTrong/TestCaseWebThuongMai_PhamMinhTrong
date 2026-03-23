# 🎭 Hướng dẫn chạy Playwright - Baby Bliss Project (Windows)

## 📋 Yêu cầu trước khi chạy

### 🎯 Phân loại test theo yêu cầu:

#### ✅ **KHÔNG cần frontend** (chạy độc lập):
- `coupon-api.spec.ts` - Test API thực (tự spawn backend)

#### ❌ **CẦN frontend chạy** (localhost:3000):
- `admin-coupon-ui.spec.ts` - Test giao diện admin
- `sale-page.spec.ts` - Test trang khuyến mãi

### 1. Khởi động Frontend (nếu cần)
```cmd
cd frontend
npm run dev
```
> ⚠️ Chỉ cần cho test UI: admin-coupon-ui.spec.ts và sale-page.spec.ts

### 2. Backend tự động
> ✅ Test API (`coupon-api.spec.ts`) tự khởi động backend, không cần chạy thủ công

---

## 🚀 QUICK START - CHẠY NGAY

### 🟢 MUỐN TEST NGAY - KHÔNG CẦN SETUP
```cmd
cd playwright
npx playwright test tests/coupon/coupon-api.spec.ts --project=chromium
```
> ✅ **20 test cases API** | 🚀 **Chạy hoàn toàn độc lập!**

---

### 🔴 MUỐN DEMO ĐẸP - CẦN SETUP FRONTEND
```cmd
REM Bước 1: Chạy frontend
cd frontend && npm run dev

REM Bước 2: Chạy test UI  
cd playwright
npx playwright test tests/coupon/admin-coupon-ui.spec.ts --ui
```
> 🎨 **14 test cases Admin UI** | 💎 **Giao diện đẹp!**

---

## 🚀 Các cách chạy Playwright

---

## 🎨 CÁCH 1: UI MODE - GIAO DIỆN ĐỒ HỌA
> ❌ **CẦN FRONTEND** | 🎯 **Tốt nhất cho: Demo, Debug** | 🐌 **Tốc độ: Chậm**

```cmd
cd playwright
npx playwright test tests/coupon --ui
```
> ⚠️ **Yêu cầu**: Frontend phải chạy ở localhost:3000

#### ✅ Ưu điểm:
- 🎨 Giao diện đẹp, trực quan
- 🔍 Chọn test cụ thể để chạy
- 👀 Thấy browser chạy trực tiếp
- ⏪ Time travel - xem lại từng bước
- 🐛 Debug tốt nhất
- 📊 Thống kê real-time

#### ❌ Nhược điểm:
- 🐌 Chậm nhất
- 💾 Tốn nhiều RAM (300-500MB)
- 🖥️ Cần màn hình để xem

#### 🎯 Dùng khi:
- Demo cho giảng viên/khách hàng
- Debug lỗi phức tạp
- Phát triển test mới

---

## 🎬 CÁCH 2: UI MODE + SLOWMO - DEMO CHO GIẢNG VIÊN
> ❌ **CẦN FRONTEND** | 🎯 **Tốt nhất cho: Presentation** | 🐌🐌 **Tốc độ: Rất chậm**

```cmd
cd playwright
CMD
Chạy UI
set SLOWMO=800 && npx playwright test tests/coupon/admin-coupon-ui.spec.ts --ui --project=chromium
Chạy Header
set SLOWMO=800 && npx playwright test tests/coupon/admin-coupon-ui.spec.ts --headed --project=chromium

Chạy từng test riêng
# PowerShell - Chạy TC-ADMIN-01
$env:SLOWMO=1500; npx playwright test tests/coupon/admin-coupon-ui.spec.ts --headed --project=chromium --grep "TC-ADMIN-05"


```
> ⚠️ **Yêu cầu**: Frontend phải chạy ở localhost:3000

#### ✅ Ưu điểm:
- 👨‍🏫 Hoàn hảo cho presentation
- 🔍 Thấy rõ từng thao tác (800ms delay)
- 📹 Dễ record video demo
- 🎯 Tập trung vào 1 test file

#### ❌ Nhược điểm:
- 🐌 Rất chậm (mỗi action chờ 800ms)
- ⏰ Tốn thời gian
- 💤 Có thể gây buồn ngủ

#### 🎯 Dùng khi:
- Thuyết trình trước đông người
- Giải thích logic test
- Record video hướng dẫn

---

## 👁️ CÁCH 3: HEADED MODE - THẤY BROWSER CHẠY
> ❌ **CẦN FRONTEND** | 🎯 **Tốt nhất cho: Kiểm tra nhanh** | ⚡⚡ **Tốc độ: Trung bình**

```cmd
cd playwright
npx playwright test tests/coupon --headed --project=chromium 

```
> ⚠️ **Yêu cầu**: Frontend phải chạy ở localhost:3000 (trừ coupon-api.spec.ts)

#### ✅ Ưu điểm:
- 👁️ Thấy browser chạy tự động
- ⚡ Nhanh hơn UI mode
- 🔧 Debug được cơ bản
- 📱 Thấy responsive test

#### ❌ Nhược điểm:
- 🖥️ Vẫn tốn tài nguyên màn hình
- 🚫 Không có time travel
- 📊 Ít thông tin debug

#### 🎯 Dùng khi:
- Kiểm tra nhanh visual
- Verify UI behavior
- Demo đơn giản

---

## ⚡ CÁCH 4: HEADLESS MODE - NHANH NHẤT
> ❌ **CẦN FRONTEND** | 🎯 **Tốt nhất cho: CI/CD, Test hàng loạt** | ⚡⚡⚡ **Tốc độ: Nhanh nhất**

```cmd
cd playwright
npx playwright test tests/coupon --project=chromium
```
> ⚠️ **Yêu cầu**: Frontend phải chạy ở localhost:3000 (trừ coupon-api.spec.ts)

#### ✅ Ưu điểm:
- ⚡ Nhanh nhất
- 💾 Ít tốn tài nguyên nhất
- 🤖 Phù hợp CI/CD
- 🔄 Chạy song song nhiều test

#### ❌ Nhược điểm:
- 🙈 Không thấy gì cả
- 🐛 Khó debug khi lỗi
- 📱 Không thấy UI issues

#### 🎯 Dùng khi:
- Chạy test hàng loạt
- CI/CD pipeline
- Kiểm tra regression
- Chạy nền không cần theo dõi

---

## 🎯 CÁCH 5: CHẠY TỪNG FILE RIÊNG
> ⚠️ **Phụ thuộc file** | 🎯 **Tốt nhất cho: Test cụ thể** | ⚡ **Tốc độ: Tùy file**

### 🔴 Test Admin UI (Mock API) - CẦN FRONTEND
```cmd
cd playwright
npx playwright test tests/coupon/admin-coupon-ui.spec.ts --ui
```
> ❌ **14 test cases** | ⚠️ Frontend phải chạy ở localhost:3000

### 🔴 Test Sale Page (Mock API) - CẦN FRONTEND  
```cmd
cd playwright
npx playwright test tests/coupon/sale-page.spec.ts --ui
```
> ❌ **9 test cases** | ⚠️ Frontend phải chạy ở localhost:3000

### 🟢 Test API thực (Tự spawn backend) - KHÔNG CẦN FRONTEND
```cmd
cd playwright
npx playwright test tests/coupon/coupon-api.spec.ts --project=chromium
```
> ✅ **20 test cases** | 🚀 Độc lập hoàn toàn, tự khởi động backend

#### ✅ Ưu điểm:
- 🎯 Tập trung vào 1 tính năng
- ⚡ Nhanh hơn chạy tất cả
- 🔍 Dễ tìm lỗi cụ thể

#### ❌ Nhược điểm:
- 🔄 Phải chạy nhiều lần
- 📊 Không có overview tổng thể

---

## 📊 CÁCH 6: HTML REPORT - BÁO CÁO ĐẸP
> ⚠️ **Tùy thuộc test** | 🎯 **Tốt nhất cho: Tổng kết** | ⚡⚡⚡ **Tốc độ: Sau khi chạy**

```cmd
cd playwright
REM Chạy tất cả test (cần frontend)
npx playwright test tests/coupon --project=chromium

REM HOẶC chỉ chạy API test (không cần frontend)
npx playwright test tests/coupon/coupon-api.spec.ts --project=chromium

REM Xem báo cáo
npx playwright show-report
```
> 💡 **Lưu ý**: Báo cáo phụ thuộc vào test nào bạn đã chạy

#### ✅ Ưu điểm:
- 📊 Báo cáo đẹp, chuyên nghiệp
- 📈 Thống kê chi tiết
- 🖼️ Screenshot khi fail
- 🎥 Video replay
- 📱 Responsive, chia sẻ được

#### ❌ Nhược điểm:
- ⏰ Chỉ xem được sau khi chạy
- 🚫 Không real-time
- 💾 Tạo file báo cáo

#### 🎯 Dùng khi:
- Tổng kết kết quả test
- Báo cáo cho manager
- Lưu trữ evidence
- Chia sẻ với team

---

## 📊 BẢNG SO SÁNH NHANH

| 🎯 **Cách chạy** | ⚡ **Tốc độ** | 💾 **RAM** | 🐛 **Debug** | 🎬 **Demo** | 🤖 **CI/CD** |
|------------------|---------------|-------------|--------------|-------------|---------------|
| 🎨 **CÁCH 1: UI Mode** | 🐌 Chậm | 💾💾💾 Cao | ⭐⭐⭐⭐⭐ Xuất sắc | ⭐⭐⭐⭐⭐ Hoàn hảo | ❌ Không |
| 🎬 **CÁCH 2: UI + Slowmo** | 🐌🐌 Rất chậm | 💾💾💾 Cao | ⭐⭐⭐⭐ Tốt | ⭐⭐⭐⭐⭐ Hoàn hảo | ❌ Không |
| 👁️ **CÁCH 3: Headed** | ⚡⚡ Trung bình | 💾💾 Vừa | ⭐⭐ Cơ bản | ⭐⭐⭐ Tốt | ❌ Không |
| ⚡ **CÁCH 4: Headless** | ⚡⚡⚡ Nhanh nhất | 💾 Thấp | ⭐ Khó | ❌ Không | ⭐⭐⭐⭐⭐ Xuất sắc |
| 🎯 **CÁCH 5: Từng file** | ⚡ Tùy file | 💾 Tùy file | ⭐⭐⭐ Tốt | ⭐⭐⭐ Tốt | ⭐⭐⭐ Tốt |
| 📊 **CÁCH 6: HTML Report** | ⚡⚡⚡ Nhanh | 💾 Thấp | ⭐⭐⭐ Tốt | ⭐⭐⭐⭐ Rất tốt | ⭐⭐⭐⭐ Tốt |

---

## 🎯 Khuyến nghị theo tình huống

---

### 🎬 DEMO CHO GIẢNG VIÊN - CÁCH 2
```cmd
set SLOWMO=800 && npx playwright test tests/coupon/admin-coupon-ui.spec.ts --ui
```
> ❌ **Cần Frontend** | 🎯 **Tốt nhất cho presentation**

---

### 🐛 DEBUG LỖI UI - CÁCH 1
```cmd
npx playwright test tests/coupon --ui
```
> ❌ **Cần Frontend** | 🔍 **Time travel debug**

---

### 🐛 DEBUG LỖI API - CÁCH 1
```cmd
npx playwright test tests/coupon/coupon-api.spec.ts --ui
```
> ✅ **Không cần Frontend** | 🚀 **Chạy độc lập**

---

### ⚡ CHẠY TEST NHANH (CHỈ API) - CÁCH 4
```cmd
npx playwright test tests/coupon/coupon-api.spec.ts --project=chromium
```
> ✅ **Không cần Frontend** | ⚡ **20 tests, siêu nhanh**

---

### ⚡ CHẠY TEST NHANH (TẤT CẢ) - CÁCH 4
```cmd
npx playwright test tests/coupon --project=chromium
```
> ❌ **Cần Frontend** | 📊 **43 tests tổng**

---

### 📊 BÁO CÁO API - CÁCH 6
```cmd
npx playwright test tests/coupon/coupon-api.spec.ts
npx playwright show-report
```
> ✅ **Không cần Frontend** | 📈 **Báo cáo đẹp**

---

### 🤖 CI/CD PIPELINE - CÁCH 4
```cmd
npx playwright test tests/coupon/coupon-api.spec.ts --project=chromium --reporter=junit
```
> ✅ **Không cần Frontend** | 🔄 **Tự động hóa**

---

## 🔧 Tùy chỉnh nâng cao

### Thay đổi tốc độ Slowmo
```cmd
REM Chậm hơn (1.5 giây) - CÁCH 2
set SLOWMO=1500 && npx playwright test --ui

REM Nhanh hơn (300ms) - CÁCH 2
set SLOWMO=300 && npx playwright test --ui
```

### Chạy trên browser khác
```cmd
REM Firefox - CÁCH 3, 4, 5
npx playwright test --project=firefox

REM Safari (không hỗ trợ Windows)
REM npx playwright test --project=webkit
```

### Giới hạn số worker (giảm tải)
```cmd
REM Áp dụng cho CÁCH 3, 4, 5
npx playwright test --workers=1
```

---

## 📝 Lưu ý quan trọng

### ❌ **CẦN frontend chạy** (localhost:3000)
- `admin-coupon-ui.spec.ts` - Test giao diện admin (14 tests)
- `sale-page.spec.ts` - Test trang khuyến mãi (9 tests)
- **Tổng**: 23 test cases UI

### ✅ **KHÔNG CẦN frontend** (độc lập hoàn toàn)
- `coupon-api.spec.ts` - Test API thực (20 tests)
- Tự spawn backend, port 3001 phải free
- **Tổng**: 20 test cases API

### 🎭 Tổng cộng 43 test cases
- **23 tests UI**: Cần frontend chạy
- **20 tests API**: Chạy độc lập

---

## 🆘 Troubleshooting

### Lỗi timeout
```cmd
REM Tăng timeout - Áp dụng tất cả cách
npx playwright test --timeout=60000
```

### Port bị chiếm
```cmd
REM Kiểm tra port 3000
netstat -ano | findstr :3000

REM Kiểm tra port 3001  
netstat -ano | findstr :3001
```

### Browser không mở
```cmd
REM Cài lại browser - Áp dụng tất cả cách
npx playwright install chromium
```

---

**🎉 Chúc bạn test thành công trên Windows!**