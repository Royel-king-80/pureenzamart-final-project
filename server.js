import express from 'express';
import mongoose from 'mongoose';
import cors from 'cors';
import dotenv from 'dotenv';

dotenv.config();

const app = express();
app.use(express.json());
app.use(cors());

// ১. MongoDB ডেটাবেস কানেকশন
mongoose.connect(process.env.MONGO_URI || 'mongodb://localhost:27017/purebazar')
  .then(() => console.log('MongoDB Connected successfully!'))
  .catch(err => console.log('DB Connection Error:', err));

// ২. ডাটাবেস স্কিমা (Order & Developer Wallet)
const orderSchema = new mongoose.Schema({
  customerName: String,
  phone: String,
  address: String,
  cartItems: Array,
  totalPrice: Number,
  status: { type: String, default: 'Confirmed' },
  createdAt: { type: Date, default: Date.now }
});

const walletSchema = new mongoose.Schema({
  developerId: { type: String, default: "MAIN_DEV" },
  totalBalance: { type: Number, default: 0 }, // প্রতি অর্ডারে ১ টাকা করে বাড়বে
  totalOrders: { type: Number, default: 0 }
});

const Order = mongoose.model('Order', orderSchema);
const Wallet = mongoose.model('Wallet', walletSchema);

// Admin key যাচাই (.env ফাইলে ADMIN_KEY দিন)
const requireAdmin = (req, res, next) => {
  const key = process.env.ADMIN_KEY;
  if (!key || req.get('x-admin-key') !== key) {
    return res.status(401).json({ success: false, error: 'Unauthorized' });
  }
  next();
};

app.get('/api/admin/check', requireAdmin, (req, res) => res.json({ success: true }));

// ৩. অর্ডার কনফার্মেশন API (যেখানে আপনার অ্যাকাউন্টে ১ টাকা জমা হবে)
app.post('/api/orders/confirm', async (req, res) => {
  try {
    const { customerName, phone, address, cartItems, totalPrice } = req.body;

    if (!customerName || !phone || !address || !Array.isArray(cartItems) || cartItems.length === 0) {
      return res.status(400).json({ success: false, error: 'Missing order details' });
    }

    const newOrder = new Order({
      customerName,
      phone,
      address,
      cartItems,
      totalPrice
    });
    await newOrder.save();

    let wallet = await Wallet.findOne({ developerId: "MAIN_DEV" });
    if (!wallet) {
      wallet = new Wallet({ developerId: "MAIN_DEV", totalBalance: 0, totalOrders: 0 });
    }

    wallet.totalBalance += 1; // প্রতি কনফার্ম অর্ডারে ১ টাকা প্লাস
    wallet.totalOrders += 1;
    await wallet.save();

    res.status(201).json({
      success: true,
      message: "Order confirmed successfully! 1 BDT added to developer wallet.",
      orderId: newOrder._id
    });

  } catch (error) {
    res.status(500).json({ success: false, error: error.message });
  }
});

// ৪. আপনার ওয়ালেট ব্যালেন্স দেখার API
app.get('/api/developer/wallet', requireAdmin, async (req, res) => {
  try {
    let wallet = await Wallet.findOne({ developerId: "MAIN_DEV" });
    if (!wallet) {
      wallet = { totalBalance: 0, totalOrders: 0 };
    }
    res.json({ success: true, wallet });
  } catch (error) {
    res.status(500).json({ success: false, error: error.message });
  }
});

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => console.log(`Server running on port ${PORT}`));
