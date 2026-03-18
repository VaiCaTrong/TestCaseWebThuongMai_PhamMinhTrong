/**
 * CI Seed Script — Creates admin user + test orders for Playwright E2E tests.
 *
 * Usage:  MONGODB_URI=mongodb://localhost:27017/baby-bliss-ci node src/seed-ci.js
 *
 * This is separate from seed.js (which seeds products/categories) so CI can
 * run both: seed.js for catalog data, then seed-ci.js for auth + order data.
 */
require('dotenv').config();
const mongoose = require('mongoose');
const User = require('./models/User');
const Order = require('./models/Order');
const Category = require('./models/Category');
const Product = require('./models/Product');

async function seedCI() {
  const uri = process.env.MONGODB_URI;
  if (!uri) {
    console.error('MONGODB_URI is required');
    process.exit(1);
  }

  await mongoose.connect(uri);
  console.log('Connected to MongoDB');

  // ─── 1. Create admin user ────────────────────────────────────────
  let admin = await User.findOne({ email: 'admin@gmail.com' });
  if (!admin) {
    admin = await User.create({
      name: 'admin',
      email: 'admin@gmail.com',
      phone: '0778946511',
      address: 'asdad111312zz223',
      bio: 'asdas',
      password: 'Aa@123456',
      role: 'admin',
    });
    console.log('Created admin user:', admin._id);
  } else {
    console.log('Admin user already exists:', admin._id);
  }

  // ─── 2. Create a category + product (orders need product refs) ───
  let category = await Category.findOne({ name: 'Tã & Bỉm' });
  if (!category) {
    category = await Category.create({
      name: 'Tã & Bỉm',
      description: 'Tã bỉm cao cấp cho bé',
    });
  }

  let product1 = await Product.findOne({ name: 'Tã quần Huggies Dry Pants' });
  if (!product1) {
    product1 = await Product.create({
      name: 'Tã quần Huggies Dry Pants',
      price: 289000,
      quantity: 100,
      category: category._id,
      description: 'Tã quần Huggies Dry Pants siêu thấm hút',
      images: [],
    });
  }

  let product2Category = await Category.findOne({ name: 'Đồ chơi' });
  if (!product2Category) {
    product2Category = await Category.create({
      name: 'Đồ chơi',
      description: 'Đồ chơi an toàn phát triển trí tuệ',
    });
  }

  let product2 = await Product.findOne({ name: 'Thú nhồi bông hình thỏ' });
  if (!product2) {
    product2 = await Product.create({
      name: 'Thú nhồi bông hình thỏ',
      price: 189000,
      quantity: 50,
      category: product2Category._id,
      description: 'Thú nhồi bông mềm mại an toàn cho bé',
      images: [],
    });
  }

  // ─── 3. Create test orders ───────────────────────────────────────
  const order1Exists = await Order.findOne({ orderNumber: 'BB-MMERLD2N-951B' });
  if (!order1Exists) {
    await Order.create({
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
    console.log('Created order BB-MMERLD2N-951B');
  }

  const order2Exists = await Order.findOne({ orderNumber: 'BB-MLYFHL32-147B' });
  if (!order2Exists) {
    await Order.create({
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
    console.log('Created order BB-MLYFHL32-147B');
  }

  console.log('CI seed complete');
  await mongoose.disconnect();
}

seedCI().catch((err) => {
  console.error('Seed failed:', err);
  process.exit(1);
});
