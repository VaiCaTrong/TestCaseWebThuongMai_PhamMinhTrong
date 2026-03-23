# 📋 Thông tin Test Cases - Playwright Coupon Tests

> 📝 **Mô tả**: Chi tiết 43 test cases trong 3 file test khuyến mãi

---

## 🎯 TỔNG QUAN

| **File Test** | **Số Test Cases** | **Yêu cầu** | **Loại Test** |
|---------------|-------------------|-------------|---------------|
| `admin-coupon-ui.spec.ts` | **14 tests** | ❌ Cần Frontend | 🎨 Mock API - UI Test |
| `sale-page.spec.ts` | **9 tests** | ❌ Cần Frontend | 🎨 Mock API - UI Test |
| `coupon-api.spec.ts` | **20 tests** | ✅ Không cần Frontend | 🚀 Backend thực - API Test |
| **TỔNG CỘNG** | **43 tests** | - | - |

---

## 1️⃣ FILE: admin-coupon-ui.spec.ts

### 📊 Thông tin chung:
- **Số test cases**: 14 tests
- **Yêu cầu**: ❌ Cần Frontend chạy ở localhost:3000
- **Loại test**: UI Test với Mock API
- **Mục đích**: Test giao diện Admin quản lý khuyến mãi (CRUD)
- **Đường dẫn**: `playwright/tests/coupon/admin-coupon-ui.spec.ts`

### 📝 Danh sách Test Cases:

#### **TC-ADMIN-01**: Trang /admin/coupons hiển thị danh sách mã khuyến mãi
- Kiểm tra trang admin coupons load thành công
- Hiển thị tiêu đề "Quản lý khuyến mãi"
- Hiển thị danh sách mã GIAM10, FREESHIP

#### **TC-ADMIN-02**: Bảng hiển thị đủ các cột thông tin
- Kiểm tra bảng có đủ các cột: Mã, Tên, Loại, Giá trị, Đã dùng, Trạng thái, Thao tác

#### **TC-ADMIN-03**: Hiển thị badge trạng thái "Hoạt động" và "Tắt"
- Kiểm tra badge trạng thái hiển thị đúng
- GIAM10 (isActive:true) → "Hoạt động"
- FREESHIP (isActive:false) → "Tắt"

#### **TC-ADMIN-04**: Nút "+ Tạo mã khuyến mãi" mở modal tạo mới
- Click nút "Tạo mã khuyến mãi"
- Modal xuất hiện với tiêu đề "Tạo mã khuyến mãi mới"
- Có các field: code, name, type

#### **TC-ADMIN-05**: Tạo mã khuyến mãi mới thành công
- Điền form tạo mã mới (BABYBLISS20, 20%, max 100k)
- Submit form
- Modal đóng sau khi thành công

#### **TC-ADMIN-06**: Validate form - không thể submit khi thiếu mã và tên
- Bỏ qua native HTML5 validation
- Submit form trống
- Hiển thị lỗi "Vui lòng nhập mã và tên khuyến mãi"

#### **TC-ADMIN-07**: Nút "Sửa" mở modal edit với dữ liệu cũ điền sẵn
- Click nút "Sửa" của GIAM10
- Modal edit xuất hiện
- Field được điền sẵn dữ liệu cũ

#### **TC-ADMIN-08**: Cập nhật mã khuyến mãi thành công
- Sửa tên coupon GIAM10
- Submit form
- Modal đóng sau khi cập nhật

#### **TC-ADMIN-09**: Nút "Xóa" mở modal xác nhận xóa
- Click nút "Xóa" của GIAM10
- Modal xác nhận xuất hiện
- Hiển thị cảnh báo "Hành động này không thể hoàn tác"

#### **TC-ADMIN-10**: Xác nhận xóa thành công
- Click nút "Xóa" trong modal xác nhận
- Modal đóng sau khi xóa thành công

#### **TC-ADMIN-11**: Nhấn Hủy trong modal xóa không xóa coupon
- Click nút "Hủy" trong modal xóa
- Modal đóng
- Coupon vẫn còn trong bảng

#### **TC-ADMIN-12**: Nhấn ESC đóng modal tạo mới
- Mở modal tạo mới
- Nhấn phím ESC
- Modal đóng

#### **TC-ADMIN-13**: Sidebar có link "Khuyến mãi" → /admin/coupons
- Kiểm tra sidebar có link "Khuyến mãi"
- Click link
- Điều hướng đến /admin/coupons

#### **TC-ADMIN-14**: Non-admin bị redirect khỏi /admin/coupons
- Mock user thường (không phải admin)
- Truy cập /admin/coupons
- Bị redirect ra khỏi trang admin

---

## 2️⃣ FILE: sale-page.spec.ts

### 📊 Thông tin chung:
- **Số test cases**: 9 tests
- **Yêu cầu**: ❌ Cần Frontend chạy ở localhost:3000
- **Loại test**: UI Test với Mock API
- **Mục đích**: Test trang khuyến mãi người dùng (/sale)
- **Đường dẫn**: `playwright/tests/coupon/sale-page.spec.ts`

### 📝 Danh sách Test Cases:

#### **TC-SALE-01**: Trang /sale tải thành công và hiển thị tiêu đề
- Truy cập /sale
- Hiển thị tiêu đề chứa "khuyến mãi"
- Hiển thị text "Ưu đãi đặc biệt"

#### **TC-SALE-02**: Hiển thị đúng số lượng mã khuyến mãi
- Đợi spinner biến mất
- Hiển thị "3 mã khuyến mãi đang hoạt động"
- Hiển thị 3 mã: GIAM10, FREESHIP, SALE50K

#### **TC-SALE-03**: Hiển thị đúng loại và giá trị giảm giá
- Badge "-10%" cho coupon percentage
- Badge "Free Ship" cho free shipping
- Badge "-50.000đ" cho fixed amount

#### **TC-SALE-04**: Hiển thị điều kiện sử dụng mã
- Đơn tối thiểu: 200.000đ
- Giảm tối đa: 50.000đ
- Còn lại: 80 lượt (100 - 20)

#### **TC-SALE-05**: Nút Sao chép copy mã vào clipboard
- Click nút "Sao chép" đầu tiên (GIAM10)
- Nút đổi sang "✓ Đã sao chép"
- Clipboard chứa "GIAM10" (chỉ test trên Chromium)

#### **TC-SALE-06**: Hiển thị empty state khi không có mã khuyến mãi
- Mock API trả về mảng rỗng
- Hiển thị "Hiện chưa có mã khuyến mãi nào"
- Hiển thị "Hãy quay lại sau để nhận ưu đãi mới nhé!"

#### **TC-SALE-07**: Nút "Mua sắm ngay" điều hướng đến /products
- Click link "Mua sắm ngay"
- Điều hướng đến /products

#### **TC-SALE-08**: Header có link điều hướng đến /sale
- Kiểm tra header có link "Khuyến mãi"
- Link href="/sale"

#### **TC-SALE-09**: Trang hiển thị đúng trên mobile (375px)
- Set viewport 375x812
- Trang hiển thị responsive
- Nút "Sao chép" vẫn hiển thị

---

## 3️⃣ FILE: coupon-api.spec.ts

### 📊 Thông tin chung:
- **Số test cases**: 20 tests
- **Yêu cầu**: ✅ Không cần Frontend (tự spawn backend)
- **Loại test**: API Test với Backend thực
- **Mục đích**: Test API CRUD coupon và validation
- **Đường dẫn**: `playwright/tests/coupon/coupon-api.spec.ts`
- **Đặc biệt**: Tự khởi động backend ở port 3001, chỉ chạy trên Chromium

### 📝 Danh sách Test Cases:

#### **TC-API-01**: Khởi tạo - lấy JWT admin và đăng ký user thường
- Lấy JWT_SECRET từ .env
- Tạo JWT token cho admin
- Đăng ký user thường mới
- Đăng nhập và lấy cookie

#### **TC-API-02**: Admin tạo mã khuyến mãi mới (percentage)
- POST /api/coupons với data percentage 15%
- Response 201 Created
- Coupon được tạo thành công

#### **TC-API-03**: Admin tạo mã trùng code → 422 lỗi
- POST /api/coupons với code đã tồn tại
- Response 422 Unprocessable Entity
- Message chứa "already exists"

#### **TC-API-04**: Admin lấy danh sách tất cả coupon
- GET /api/coupons với admin cookie
- Response 200 OK
- Trả về mảng coupons
- Coupon vừa tạo có trong danh sách

#### **TC-API-05**: Admin lấy chi tiết coupon theo ID
- GET /api/coupons/:id với admin cookie
- Response 200 OK
- Trả về đúng coupon theo ID

#### **TC-API-06**: Public lấy danh sách coupon khả dụng (không cần auth)
- GET /api/coupons/available không cần cookie
- Response 200 OK
- Trả về mảng coupons đang hoạt động

#### **TC-API-07**: Admin cập nhật tên và giá trị coupon
- PUT /api/coupons/:id với data mới
- Response 200 OK
- Coupon được cập nhật thành công

#### **TC-API-08**: Admin vô hiệu hóa coupon (isActive: false)
- PUT /api/coupons/:id với isActive: false
- Response 200 OK
- Coupon.isActive = false

#### **TC-API-09**: Admin kích hoạt lại coupon (isActive: true)
- PUT /api/coupons/:id với isActive: true
- Response 200 OK
- Coupon.isActive = true

#### **TC-API-10**: User validate mã hợp lệ → trả về discountAmount
- POST /api/coupons/validate với code và subtotal
- Response 200 OK
- Trả về valid: true và discountAmount

#### **TC-API-11**: Validate đơn hàng dưới mức tối thiểu → 422 lỗi
- POST /api/coupons/validate với subtotal < minimumOrderAmount
- Response 422 Unprocessable Entity
- Message chứa "tối thiểu"

#### **TC-API-12**: Validate mã không tồn tại → 422 lỗi
- POST /api/coupons/validate với code không tồn tại
- Response 422 Unprocessable Entity
- Message chứa "không tồn tại"

#### **TC-API-13**: Validate mã đã vô hiệu hóa → 422 lỗi
- Tắt coupon trước (isActive: false)
- POST /api/coupons/validate
- Response 422 Unprocessable Entity
- Message chứa "vô hiệu hóa"

#### **TC-API-14**: Non-admin bị từ chối (403) khi tạo coupon
- POST /api/coupons với user cookie (không phải admin)
- Response 403 Forbidden

#### **TC-API-15**: Non-admin bị từ chối (403) khi sửa coupon
- PUT /api/coupons/:id với user cookie
- Response 403 Forbidden

#### **TC-API-16**: Non-admin bị từ chối (403) khi xóa coupon
- DELETE /api/coupons/:id với user cookie
- Response 403 Forbidden

#### **TC-API-17**: Non-admin bị từ chối (403) khi lấy danh sách admin
- GET /api/coupons với user cookie
- Response 403 Forbidden

#### **TC-API-18**: Unauthenticated bị từ chối (401) khi validate coupon
- POST /api/coupons/validate không có cookie
- Response 401 Unauthorized

#### **TC-API-19**: Admin xóa coupon chưa được dùng
- DELETE /api/coupons/:id với admin cookie
- Response 200 OK
- Coupon bị xóa thành công

#### **TC-API-20**: Coupon đã xóa không còn trong danh sách
- GET /api/coupons
- Coupon đã xóa không có trong response

---

## 📊 PHÂN LOẠI TEST CASES

### Theo yêu cầu Frontend:
- **Cần Frontend** (23 tests): admin-coupon-ui.spec.ts + sale-page.spec.ts
- **Không cần Frontend** (20 tests): coupon-api.spec.ts

### Theo loại test:
- **UI Test** (23 tests): Mock API, test giao diện
- **API Test** (20 tests): Backend thực, test logic nghiệp vụ

### Theo chức năng:
- **CRUD Admin** (14 tests): Tạo, đọc, sửa, xóa coupon
- **UI User** (9 tests): Hiển thị, copy mã, responsive
- **API Logic** (20 tests): Validation, RBAC, business logic

---

## 🎯 COVERAGE

### Chức năng được test:
- ✅ CRUD coupon (Create, Read, Update, Delete)
- ✅ Validation form (client-side)
- ✅ Validation API (server-side)
- ✅ RBAC (Role-Based Access Control)
- ✅ UI/UX (Modal, Badge, Button, Link)
- ✅ Responsive design (Mobile 375px)
- ✅ Clipboard API (Copy mã)
- ✅ Empty state
- ✅ Error handling

### Loại coupon được test:
- ✅ Percentage discount (giảm theo %)
- ✅ Fixed amount (giảm cố định)
- ✅ Free shipping (miễn phí vận chuyển)

---

**📝 Cập nhật**: 21/03/2026