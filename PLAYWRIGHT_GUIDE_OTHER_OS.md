# 🎭 Playwright Commands for Linux/Mac/PowerShell

> 📝 **Lưu ý**: File này chứa các lệnh cho Linux, Mac và PowerShell. File chính dành cho Windows CMD là `PLAYWRIGHT_GUIDE_WINDOWS.md`

## 🐧 Linux/Mac Commands

### UI Mode + Slowmo - CÁCH 2
```bash
# Linux/Mac
SLOWMO=800 npx playwright test tests/coupon/admin-coupon-ui.spec.ts --ui --project=chromium
```

### Thay đổi tốc độ Slowmo - CÁCH 2
```bash
# Chậm hơn (1.5 giây)
SLOWMO=1500 npx playwright test --ui

# Nhanh hơn (300ms)  
SLOWMO=300 npx playwright test --ui
```

### Khuyến nghị theo tình huống
```bash
# Demo cho giảng viên - CÁCH 2
SLOWMO=800 npx playwright test tests/coupon/admin-coupon-ui.spec.ts --ui

# Debug lỗi API - CÁCH 1  
npx playwright test tests/coupon/coupon-api.spec.ts --ui

# Chạy test nhanh (chỉ API) - CÁCH 4
npx playwright test tests/coupon/coupon-api.spec.ts --project=chromium

# Báo cáo API - CÁCH 6
npx playwright test tests/coupon/coupon-api.spec.ts
npx playwright show-report
```

## 💙 PowerShell Commands

### UI Mode + Slowmo - CÁCH 2
```powershell
# Windows PowerShell
$env:SLOWMO=800; npx playwright test tests/coupon/admin-coupon-ui.spec.ts --ui --project=chromium
```

### Thay đổi tốc độ Slowmo - CÁCH 2
```powershell
# Chậm hơn (1.5 giây)
$env:SLOWMO=1500; npx playwright test --ui

# Nhanh hơn (300ms)
$env:SLOWMO=300; npx playwright test --ui
```

### Khuyến nghị theo tình huống
```powershell
# Demo cho giảng viên - CÁCH 2
$env:SLOWMO=800; npx playwright test tests/coupon/admin-coupon-ui.spec.ts --ui

# Debug lỗi API - CÁCH 1
npx playwright test tests/coupon/coupon-api.spec.ts --ui

# Chạy test nhanh (chỉ API) - CÁCH 4
npx playwright test tests/coupon/coupon-api.spec.ts --project=chromium

# Báo cáo API - CÁCH 6
npx playwright test tests/coupon/coupon-api.spec.ts
npx playwright show-report
```

## 🍎 macOS Specific

### Safari Testing (chỉ macOS) - CÁCH 3, 4, 5
```bash
# Safari (chỉ macOS hỗ trợ)
npx playwright test --project=webkit
```

## 📋 Environment Variables

### Linux/Mac
```bash
export SLOWMO=800
export PLAYWRIGHT_BROWSERS_PATH=/custom/path
```

### PowerShell
```powershell
$env:SLOWMO=800
$env:PLAYWRIGHT_BROWSERS_PATH="C:\custom\path"
```

## 🎯 Tham chiếu các cách

- **CÁCH 1**: UI Mode - Giao diện đồ họa
- **CÁCH 2**: UI + Slowmo - Demo cho giảng viên  
- **CÁCH 3**: Headed Mode - Thấy browser chạy
- **CÁCH 4**: Headless Mode - Nhanh nhất
- **CÁCH 5**: Chạy từng file riêng
- **CÁCH 6**: HTML Report - Báo cáo đẹp

---

**💡 Tip**: Sử dụng file này khi cần chạy trên môi trường khác Windows CMD. Chi tiết đầy đủ xem trong `PLAYWRIGHT_GUIDE_WINDOWS.md`