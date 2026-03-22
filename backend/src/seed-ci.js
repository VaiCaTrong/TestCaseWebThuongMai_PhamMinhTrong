/**
 * CI Seed Script — Creates full test data for Playwright E2E tests.
 *
 * Usage:  MONGODB_URI=mongodb://localhost:27017/baby-bliss-ci node src/seed-ci.js
 *
 * This is separate from seed.js (which seeds products/categories) so CI can
 * run both: seed.js for catalog data, then seed-ci.js for auth + order +
 * coupon + review data.
 *
 * Fixed ObjectIds are used so Playwright tests can hardcode URLs and JWT userId.
 */
require('dotenv').config();
const mongoose = require('mongoose');
const User = require('./models/User');
const Order = require('./models/Order');
const Category = require('./models/Category');
const Product = require('./models/Product');
const Coupon = require('./models/Coupon');
const Review = require('./models/Review');

// ─── Fixed ObjectIds (must match Playwright test expectations) ──────────────
const ADMIN_ID = new mongoose.Types.ObjectId('000000000000000000000001');
const USER_ID = new mongoose.Types.ObjectId('000000000000000000000002');
const ORDER1_ID = new mongoose.Types.ObjectId('69aaaf5ed9c5b420cde00948');
const ORDER2_ID = new mongoose.Types.ObjectId('69aaaf5ed9c5b420cde00949');
const ORDER3_ID = new mongoose.Types.ObjectId('69aaaf5ed9c5b420cde0094a');

async function seedCI() {
  const uri = process.env.MONGODB_URI;
  if (!uri) {
    console.error('MONGODB_URI is required');
    process.exit(1);
  }

  await mongoose.connect(uri);
  console.log('Connected to MongoDB');

  // ─── 1. Users ────────────────────────────────────────────────────
  // Idempotent: check by email first, reconcile _id if needed
  let admin = await User.findOne({ email: 'admin@gmail.com' });
  if (admin && !admin._id.equals(ADMIN_ID)) {
    await User.deleteOne({ _id: admin._id });
    admin = null;
  }
  if (!admin) {
    admin = await User.create({
      _id: ADMIN_ID,
      name: 'admin',
      email: 'admin@gmail.com',
      phone: '0778946511',
      address: '123 Nguyễn Huệ, Quận 1, TP.HCM',
      bio: 'Quản trị viên hệ thống Baby Bliss',
      password: 'Aa@123456',
      role: 'admin',
    });
    console.log('Created admin user:', admin._id);
  } else {
    console.log('Admin user already exists:', admin._id);
  }

  let regularUser = await User.findOne({ email: 'user@gmail.com' });
  if (regularUser && !regularUser._id.equals(USER_ID)) {
    await User.deleteOne({ _id: regularUser._id });
    regularUser = null;
  }
  if (!regularUser) {
    regularUser = await User.create({
      _id: USER_ID,
      name: 'Nguyễn Thị Lan',
      email: 'user@gmail.com',
      phone: '0901234567',
      address: '456 Lê Lợi, Quận 3, TP.HCM',
      bio: '',
      password: 'Aa@123456',
      role: 'user',
    });
    console.log('Created regular user:', regularUser._id);
  } else {
    console.log('Regular user already exists:', regularUser._id);
  }

  // ─── 2. Categories + Products ────────────────────────────────────
  let catTaBim = await Category.findOne({ name: 'Tã & Bỉm' });
  if (!catTaBim) {
    catTaBim = await Category.create({
      name: 'Tã & Bỉm',
      description: 'Tã bỉm cao cấp cho bé',
    });
  }

  let catDoChoi = await Category.findOne({ name: 'Đồ chơi' });
  if (!catDoChoi) {
    catDoChoi = await Category.create({
      name: 'Đồ chơi',
      description: 'Đồ chơi an toàn phát triển trí tuệ',
    });
  }

  let catBinhSua = await Category.findOne({ name: 'Bình sữa' });
  if (!catBinhSua) {
    catBinhSua = await Category.create({
      name: 'Bình sữa',
      description: 'Bình sữa và phụ kiện cho bé bú',
    });
  }

  let catQuanAo = await Category.findOne({ name: 'Quần áo' });
  if (!catQuanAo) {
    catQuanAo = await Category.create({
      name: 'Quần áo',
      description: 'Quần áo cho bé từ sơ sinh đến 5 tuổi',
    });
  }

  let product1 = await Product.findOne({ name: 'Tã quần Huggies Dry Pants' });
  if (!product1) {
    product1 = await Product.create({
      name: 'Tã quần Huggies Dry Pants',
      price: 289000,
      quantity: 100,
      category: catTaBim._id,
      description: 'Tã quần Huggies Dry Pants siêu thấm hút, co giãn linh hoạt cho bé vận động.',
      images: [],
    });
  }

  let product2 = await Product.findOne({ name: 'Thú nhồi bông hình thỏ' });
  if (!product2) {
    product2 = await Product.create({
      name: 'Thú nhồi bông hình thỏ',
      price: 189000,
      quantity: 50,
      category: catDoChoi._id,
      description: 'Thú nhồi bông mềm mại an toàn cho bé, chất liệu cotton organic.',
      images: [],
    });
  }

  let product3 = await Product.findOne({
    name: 'Bình sữa chống đầy hơi Pigeon',
  });
  if (!product3) {
    product3 = await Product.create({
      name: 'Bình sữa chống đầy hơi Pigeon',
      price: 189000,
      quantity: 80,
      category: catBinhSua._id,
      description: 'Van chống đầy hơi giúp bé bú êm, giảm sặc và đau bụng.',
      images: [],
    });
  }

  let product4 = await Product.findOne({
    name: 'Bộ quần áo Cotton Organic cho bé sơ sinh',
  });
  if (!product4) {
    product4 = await Product.create({
      name: 'Bộ quần áo Cotton Organic cho bé sơ sinh',
      price: 299000,
      quantity: 50,
      category: catQuanAo._id,
      description: 'Chất liệu cotton organic mềm mịn, thấm hút tốt, an toàn cho da nhạy cảm.',
      images: [],
    });
  }

  // ─── 3. Orders ───────────────────────────────────────────────────
  // Idempotent: check by orderNumber first, reconcile _id if needed
  // Order 1: Delivered (used by order-detail.spec.ts via hardcoded _id)
  let order1 = await Order.findOne({ orderNumber: 'BB-MMERLD2N-951B' });
  if (order1 && !order1._id.equals(ORDER1_ID)) {
    await Order.deleteOne({ _id: order1._id });
    order1 = null;
  }
  if (!order1) {
    await Order.create({
      _id: ORDER1_ID,
      orderNumber: 'BB-MMERLD2N-951B',
      publicAccessToken: 'ci-token-order-001',
      user: admin._id,
      items: [
        {
          product: product1._id,
          productName: 'Tã quần Huggies Dry Pants',
          productPrice: 289000,
          quantity: 1,
          image: '',
        },
      ],
      subtotal: 289000,
      shippingFee: 30000,
      discountAmount: 0,
      total: 319000,
      customerInfo: {
        fullName: 'admin',
        phone: '0778946513',
        province: 'TP. Hồ Chí Minh',
        district: 'Quận 1',
        ward: 'Phường Bến Nghé',
        address: '123 Nguyễn Huệ',
        notes: 'Giao giờ hành chính',
      },
      paymentMethod: 'cod',
      status: 'delivered',
      statusHistory: [
        { to: 'pending', changedAt: new Date('2026-03-15T10:00:00.000Z') },
        {
          from: 'pending',
          to: 'paid',
          changedAt: new Date('2026-03-15T10:05:00.000Z'),
        },
        {
          from: 'paid',
          to: 'processing',
          changedAt: new Date('2026-03-15T11:00:00.000Z'),
        },
        {
          from: 'processing',
          to: 'shipped',
          changedAt: new Date('2026-03-16T08:00:00.000Z'),
        },
        {
          from: 'shipped',
          to: 'delivered',
          changedAt: new Date('2026-03-17T14:00:00.000Z'),
        },
      ],
    });
    console.log('Created order BB-MMERLD2N-951B (delivered)');
  }

  // Order 2: Pending (used by order-history.spec.ts)
  let order2 = await Order.findOne({ orderNumber: 'BB-MLYFHL32-147B' });
  if (order2 && !order2._id.equals(ORDER2_ID)) {
    await Order.deleteOne({ _id: order2._id });
    order2 = null;
  }
  if (!order2) {
    await Order.create({
      _id: ORDER2_ID,
      orderNumber: 'BB-MLYFHL32-147B',
      publicAccessToken: 'ci-token-order-002',
      user: admin._id,
      items: [
        {
          product: product2._id,
          productName: 'Thú nhồi bông hình thỏ',
          productPrice: 189000,
          quantity: 1,
          image: '',
        },
      ],
      subtotal: 189000,
      shippingFee: 30000,
      discountAmount: 0,
      total: 219000,
      customerInfo: {
        fullName: 'admin',
        phone: '0778946513',
        province: 'TP. Hồ Chí Minh',
        district: 'Quận 1',
        ward: 'Phường Bến Nghé',
        address: '456 Lê Lợi',
        notes: '',
      },
      paymentMethod: 'momo',
      status: 'pending',
      statusHistory: [{ to: 'pending', changedAt: new Date('2026-03-10T14:30:00.000Z') }],
    });
    console.log('Created order BB-MLYFHL32-147B (pending)');
  }

  // Order 3: Cancelled (tests order state machine + cancelled status display)
  let order3 = await Order.findOne({ orderNumber: 'BB-CANCELLED-001' });
  if (order3 && !order3._id.equals(ORDER3_ID)) {
    await Order.deleteOne({ _id: order3._id });
    order3 = null;
  }
  if (!order3) {
    await Order.create({
      _id: ORDER3_ID,
      orderNumber: 'BB-CANCELLED-001',
      publicAccessToken: 'ci-token-order-003',
      user: admin._id,
      items: [
        {
          product: product3._id,
          productName: 'Bình sữa chống đầy hơi Pigeon',
          productPrice: 189000,
          quantity: 2,
          image: '',
        },
      ],
      subtotal: 378000,
      shippingFee: 30000,
      discountAmount: 0,
      total: 408000,
      customerInfo: {
        fullName: 'admin',
        phone: '0778946513',
        province: 'TP. Hồ Chí Minh',
        district: 'Quận 1',
        ward: 'Phường Bến Nghé',
        address: '789 Hai Bà Trưng',
        notes: 'Đơn hàng test bị hủy',
      },
      paymentMethod: 'cod',
      status: 'cancelled',
      statusHistory: [
        { to: 'pending', changedAt: new Date('2026-03-12T09:00:00.000Z') },
        {
          from: 'pending',
          to: 'cancelled',
          changedAt: new Date('2026-03-12T10:00:00.000Z'),
        },
      ],
    });
    console.log('Created order BB-CANCELLED-001 (cancelled)');
  }

  // Order 4: Guest order (no user, tests publicAccessToken flow)
  const order4Exists = await Order.findOne({
    orderNumber: 'BB-GUEST-ORDER-01',
  });
  if (!order4Exists) {
    await Order.create({
      orderNumber: 'BB-GUEST-ORDER-01',
      publicAccessToken: 'ci-guest-token-004',
      user: null,
      items: [
        {
          product: product4._id,
          productName: 'Bộ quần áo Cotton Organic cho bé sơ sinh',
          productPrice: 299000,
          quantity: 1,
          image: '',
        },
      ],
      subtotal: 299000,
      shippingFee: 30000,
      discountAmount: 0,
      total: 329000,
      customerInfo: {
        fullName: 'Khách vãng lai',
        phone: '0987654321',
        province: 'Hà Nội',
        district: 'Quận Hoàn Kiếm',
        ward: 'Phường Tràng Tiền',
        address: '1 Tràng Tiền',
        notes: '',
      },
      paymentMethod: 'cod',
      status: 'processing',
      statusHistory: [
        { to: 'pending', changedAt: new Date('2026-03-20T08:00:00.000Z') },
        {
          from: 'pending',
          to: 'processing',
          changedAt: new Date('2026-03-20T09:00:00.000Z'),
        },
      ],
    });
    console.log('Created guest order BB-GUEST-ORDER-01 (processing)');
  }

  // Order 5: Regular user order (tests non-admin order history)
  const order5Exists = await Order.findOne({ orderNumber: 'BB-USER-ORDER-01' });
  if (!order5Exists) {
    await Order.create({
      orderNumber: 'BB-USER-ORDER-01',
      publicAccessToken: 'ci-user-token-005',
      user: regularUser._id,
      items: [
        {
          product: product1._id,
          productName: 'Tã quần Huggies Dry Pants',
          productPrice: 289000,
          quantity: 2,
          image: '',
        },
        {
          product: product3._id,
          productName: 'Bình sữa chống đầy hơi Pigeon',
          productPrice: 189000,
          quantity: 1,
          image: '',
        },
      ],
      subtotal: 767000,
      shippingFee: 0,
      couponCode: 'FREESHIP',
      discountAmount: 30000,
      total: 737000,
      customerInfo: {
        fullName: 'Nguyễn Thị Lan',
        phone: '0901234567',
        province: 'TP. Hồ Chí Minh',
        district: 'Quận 3',
        ward: 'Phường 1',
        address: '456 Lê Lợi',
        notes: 'Giao cuối tuần',
      },
      paymentMethod: 'cod',
      status: 'shipped',
      statusHistory: [
        { to: 'pending', changedAt: new Date('2026-03-18T10:00:00.000Z') },
        {
          from: 'pending',
          to: 'processing',
          changedAt: new Date('2026-03-18T11:00:00.000Z'),
        },
        {
          from: 'processing',
          to: 'shipped',
          changedAt: new Date('2026-03-19T08:00:00.000Z'),
        },
      ],
    });
    console.log('Created user order BB-USER-ORDER-01 (shipped)');
  }

  // ─── 4. Coupons ──────────────────────────────────────────────────
  const coupon1Exists = await Coupon.findOne({ code: 'GIAM10' });
  if (!coupon1Exists) {
    await Coupon.create({
      code: 'GIAM10',
      name: 'Giảm 10% đơn đầu tiên',
      description: 'Áp dụng cho khách hàng mới, giảm tối đa 50.000đ',
      discountType: 'percentage',
      discountValue: 10,
      maximumDiscount: 50000,
      minimumOrderAmount: 200000,
      usageLimit: 100,
      usageCount: 0,
      perUserLimit: 1,
      isActive: true,
      validFrom: new Date('2026-01-01T00:00:00.000Z'),
      validUntil: new Date('2026-12-31T23:59:59.000Z'),
      createdBy: admin._id,
    });
    console.log('Created coupon GIAM10 (percentage)');
  }

  const coupon2Exists = await Coupon.findOne({ code: 'FREESHIP' });
  if (!coupon2Exists) {
    await Coupon.create({
      code: 'FREESHIP',
      name: 'Miễn phí vận chuyển',
      description: 'Miễn phí giao hàng toàn quốc, không giới hạn đơn hàng',
      discountType: 'free_shipping',
      discountValue: 0,
      maximumDiscount: null,
      minimumOrderAmount: 0,
      usageLimit: null,
      usageCount: 1,
      usedBy: [regularUser._id],
      perUserLimit: 5,
      isActive: true,
      validFrom: null,
      validUntil: null,
      createdBy: admin._id,
    });
    console.log('Created coupon FREESHIP (free_shipping)');
  }

  const coupon3Exists = await Coupon.findOne({ code: 'SALE50K' });
  if (!coupon3Exists) {
    await Coupon.create({
      code: 'SALE50K',
      name: 'Giảm 50.000đ',
      description: 'Áp dụng cho đơn hàng từ 300.000đ trở lên',
      discountType: 'fixed_amount',
      discountValue: 50000,
      maximumDiscount: null,
      minimumOrderAmount: 300000,
      usageLimit: 50,
      usageCount: 0,
      perUserLimit: 1,
      isActive: true,
      validFrom: new Date('2026-01-01T00:00:00.000Z'),
      validUntil: new Date('2026-12-31T23:59:59.000Z'),
      createdBy: admin._id,
    });
    console.log('Created coupon SALE50K (fixed_amount)');
  }

  const coupon4Exists = await Coupon.findOne({ code: 'EXPIRED2025' });
  if (!coupon4Exists) {
    await Coupon.create({
      code: 'EXPIRED2025',
      name: 'Khuyến mãi hết hạn',
      description: 'Mã đã hết hạn — dùng để test validation',
      discountType: 'percentage',
      discountValue: 20,
      maximumDiscount: 100000,
      minimumOrderAmount: 0,
      usageLimit: 100,
      usageCount: 0,
      perUserLimit: 1,
      isActive: true,
      validFrom: new Date('2025-01-01T00:00:00.000Z'),
      validUntil: new Date('2025-12-31T23:59:59.000Z'),
      createdBy: admin._id,
    });
    console.log('Created coupon EXPIRED2025 (expired)');
  }

  const coupon5Exists = await Coupon.findOne({ code: 'MAXEDOUT' });
  if (!coupon5Exists) {
    await Coupon.create({
      code: 'MAXEDOUT',
      name: 'Đã dùng hết lượt',
      description: 'Mã đã hết lượt sử dụng — dùng để test validation',
      discountType: 'fixed_amount',
      discountValue: 30000,
      maximumDiscount: null,
      minimumOrderAmount: 0,
      usageLimit: 10,
      usageCount: 10,
      perUserLimit: 1,
      isActive: true,
      validFrom: new Date('2026-01-01T00:00:00.000Z'),
      validUntil: new Date('2026-12-31T23:59:59.000Z'),
      createdBy: admin._id,
    });
    console.log('Created coupon MAXEDOUT (usage exhausted)');
  }

  const coupon6Exists = await Coupon.findOne({ code: 'INACTIVE' });
  if (!coupon6Exists) {
    await Coupon.create({
      code: 'INACTIVE',
      name: 'Mã bị vô hiệu hóa',
      description: 'Mã bị admin tắt — dùng để test isActive=false',
      discountType: 'percentage',
      discountValue: 15,
      maximumDiscount: null,
      minimumOrderAmount: 0,
      usageLimit: 100,
      usageCount: 0,
      perUserLimit: 1,
      isActive: false,
      validFrom: null,
      validUntil: null,
      createdBy: admin._id,
    });
    console.log('Created coupon INACTIVE (disabled)');
  }

  // ─── 5. Reviews ──────────────────────────────────────────────────
  const review1Exists = await Review.findOne({
    product: product1._id,
    user: regularUser._id,
  });
  if (!review1Exists) {
    await Review.create({
      product: product1._id,
      user: regularUser._id,
      rating: 5,
      comment: 'Tã quần Huggies rất thấm hút, bé mặc thoải mái cả đêm không bị tràn.',
    });
    console.log('Created review for Tã quần Huggies (5 stars)');
  }

  const review2Exists = await Review.findOne({
    product: product2._id,
    user: regularUser._id,
  });
  if (!review2Exists) {
    await Review.create({
      product: product2._id,
      user: regularUser._id,
      rating: 4,
      comment: 'Thú bông rất mềm mại, bé thích ôm ngủ. Đường may chắc chắn, an toàn.',
    });
    console.log('Created review for Thú nhồi bông (4 stars)');
  }

  const review3Exists = await Review.findOne({
    product: product3._id,
    user: admin._id,
  });
  if (!review3Exists) {
    await Review.create({
      product: product3._id,
      user: admin._id,
      rating: 5,
      comment: 'Bình sữa Pigeon chống đầy hơi rất tốt, bé bú không bị sặc. Highly recommend!',
    });
    console.log('Created review for Bình sữa Pigeon (5 stars)');
  }

  const review4Exists = await Review.findOne({
    product: product4._id,
    user: regularUser._id,
  });
  if (!review4Exists) {
    await Review.create({
      product: product4._id,
      user: regularUser._id,
      rating: 3,
      comment:
        'Quần áo cotton chất lượng ổn, nhưng size hơi nhỏ so với mô tả. Nên đặt lớn hơn 1 size.',
    });
    console.log('Created review for Bộ quần áo Cotton (3 stars)');
  }

  // ─── 6. Update product review stats ──────────────────────────────
  // Reviews are inserted directly, so we must recompute denormalized stats
  const reviewedProducts = [product1, product2, product3, product4];
  for (const prod of reviewedProducts) {
    const result = await Review.aggregate([
      { $match: { product: prod._id } },
      { $group: { _id: null, avgRating: { $avg: '$rating' }, reviewCount: { $sum: 1 } } },
    ]);
    const stats = result[0] || { avgRating: 0, reviewCount: 0 };
    await Product.findByIdAndUpdate(prod._id, {
      avgRating: Math.round(stats.avgRating * 10) / 10,
      reviewCount: stats.reviewCount,
    });
  }
  console.log('Updated product review stats');

  console.log('CI seed complete');
  await mongoose.disconnect();
}

seedCI().catch((err) => {
  console.error('Seed failed:', err);
  process.exit(1);
});
