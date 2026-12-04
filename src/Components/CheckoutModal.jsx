import { useState } from "react";
import { CheckCircle, X } from "lucide-react";
import { API_URL } from "../api";

export default function CheckoutModal({ isOpen, onClose, cartItems = [], totalPrice = 0, onOrderSuccess }) {
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [address, setAddress] = useState("");
  const [loading, setLoading] = useState(false);
  const [successMsg, setSuccessMsg] = useState("");
  const [errorMsg, setErrorMsg] = useState("");
  const delivery = cartItems.length > 0 ? 60 : 0;
  // দাম ঠিক করা না থাকলে ফোনে জানানো হবে
  const needsPrice = cartItems.some((item) => !Number(item.price));

  if (!isOpen) return null;

  const handleConfirmOrder = async (e) => {
    e.preventDefault();
    setErrorMsg("");
    if (cartItems.length === 0) {
      setErrorMsg("ব্যাগ খালি। আগে পণ্য যোগ করুন।");
      return;
    }
    if (!/^(\+?88)?01[3-9]\d{8}$/.test(phone.replace(/[\s-]/g, ""))) {
      setErrorMsg("সঠিক মোবাইল নম্বর দিন (ইংরেজি সংখ্যায়, যেমন 017XXXXXXXX)।");
      return;
    }
    setLoading(true);

    try {
      const response = await fetch(`${API_URL}/api/orders/confirm`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          customerName: name,
          phone,
          address,
          cartItems,
          totalPrice: totalPrice + delivery
        }),
      });

      const data = await response.json();
      if (data.success) {
        setSuccessMsg("আপনার অর্ডারটি সফলভাবে কনফার্ম হয়েছে! ধন্যবাদ।");
        setTimeout(() => {
          setSuccessMsg("");
          setName("");
          setPhone("");
          setAddress("");
          onOrderSuccess?.();
        }, 2000);
      } else {
        setErrorMsg("অর্ডার সম্পন্ন হয়নি। আবার চেষ্টা করুন।");
      }
    } catch {
      setErrorMsg("সার্ভারে সংযোগ হয়নি। একটু পরে আবার চেষ্টা করুন।");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="fixed inset-0 z-[120] bg-black/60 backdrop-blur-sm flex items-center justify-center p-4">
      <div className="bg-white rounded-3xl max-w-md w-full p-6 relative shadow-2xl">
        <button onClick={onClose} className="absolute top-5 right-5 text-slate-400 hover:text-slate-600">
          <X className="w-6 h-6" />
        </button>

        <h2 className="text-xl font-black text-slate-900 mb-1">অর্ডার কনফার্ম করুন</h2>
        <p className="text-xs text-slate-500 mb-6">আপনার ঠিকানা ও মোবাইল নম্বর দিন</p>

        {successMsg ? (
          <div className="bg-emerald-50 border border-emerald-200 text-emerald-800 p-6 rounded-2xl text-center flex flex-col items-center gap-2">
            <CheckCircle className="w-10 h-10 text-emerald-600" />
            <p className="font-bold text-sm">{successMsg}</p>
          </div>
        ) : (
          <form onSubmit={handleConfirmOrder} className="space-y-4">
            <div>
              <label className="block text-xs font-bold text-slate-700 mb-1">আপনার নাম</label>
              <input
                type="text"
                required
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="যেমন: আব্দুর রহিম"
                className="w-full bg-slate-50 border border-slate-200 rounded-xl px-4 py-2.5 text-sm focus:outline-none focus:border-emerald-600"
              />
            </div>

            <div>
              <label className="block text-xs font-bold text-slate-700 mb-1">মোবাইল নম্বর</label>
              <input
                type="text"
                required
                value={phone}
                onChange={(e) => setPhone(e.target.value)}
                placeholder="যেমন: 017xxxxxxxx"
                className="w-full bg-slate-50 border border-slate-200 rounded-xl px-4 py-2.5 text-sm focus:outline-none focus:border-emerald-600"
              />
            </div>

            <div>
              <label className="block text-xs font-bold text-slate-700 mb-1">পূর্ণ ঠিকানা (বাসা, রোড, এলাকা)</label>
              <textarea
                required
                value={address}
                onChange={(e) => setAddress(e.target.value)}
                placeholder="যেমন: শেরপুর, বগুড়া"
                rows="2"
                className="w-full bg-slate-50 border border-slate-200 rounded-xl px-4 py-2.5 text-sm focus:outline-none focus:border-emerald-600"
              ></textarea>
            </div>

            <div className="bg-slate-50 p-4 rounded-xl flex items-center justify-between text-sm font-bold text-slate-800">
              <span>মোট প্রদেয় টাকা:</span>
              <span className="text-emerald-700 text-lg">
                {needsPrice ? "ফোনে জানানো হবে" : `৳${totalPrice + delivery}`}
              </span>
            </div>

            {errorMsg && (
              <p role="alert" className="text-xs font-bold text-rose-600">{errorMsg}</p>
            )}

            <button
              type="submit"
              disabled={loading}
              className="w-full bg-emerald-600 hover:bg-emerald-700 text-white font-bold py-3.5 rounded-xl shadow-lg shadow-emerald-600/20 transition"
            >
              {loading ? "অর্ডার প্রসেসিং হচ্ছে..." : "কনফার্ম অর্ডার করুন"}
            </button>
          </form>
        )}
      </div>
    </div>
  );
}
