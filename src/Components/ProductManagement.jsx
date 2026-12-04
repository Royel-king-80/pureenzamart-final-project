
import React, { useEffect, useState } from "react";
import {
  Plus, Search, Edit, Trash2, Package,
  Upload, X, Save, Image as ImageIcon
} from "lucide-react";

const initialProducts = [
  { id: 1, name: "খির কাটারি চাল", category: "চাল", price: 450, stock: 35, weight: "৫ কেজি", image: "" },
  { id: 2, name: "গাওয়া ঘি", category: "ঘি", price: 850, stock: 20, weight: "৫০০ গ্রাম", image: "" },
  { id: 3, name: "সরিষার তেল", category: "তেল", price: 320, stock: 15, weight: "১ লিটার", image: "" },
  { id: 4, name: "প্রিমিয়াম চা", category: "চা", price: 280, stock: 40, weight: "৫০০ গ্রাম", image: "" },
];

export default function ProductManagement() {
  const [products, setProducts] = useState(() => {
    try {
      const saved = localStorage.getItem("pureEnzaProducts");
      return saved ? JSON.parse(saved) : initialProducts;
    } catch {
      return initialProducts;
    }
  });

  const [search, setSearch] = useState("");
  const [showForm, setShowForm] = useState(false);
  const [editId, setEditId] = useState(null);
  const [form, setForm] = useState({
    name: "",
    category: "চাল",
    price: "",
    stock: "",
    weight: "",
    image: "",
  });

  useEffect(() => {
    localStorage.setItem("pureEnzaProducts", JSON.stringify(products));
  }, [products]);

  const openAdd = () => {
    setEditId(null);
    setForm({
      name: "",
      category: "চাল",
      price: "",
      stock: "",
      weight: "",
      image: "",
    });
    setShowForm(true);
  };

  const openEdit = (product) => {
    setEditId(product.id);
    setForm({ ...product });
    setShowForm(true);
  };

  const handleImage = (e) => {
    const file = e.target.files?.[0];
    if (!file) return;

    if (!file.type.startsWith("image/")) {
      alert("শুধু ছবির ফাইল নির্বাচন করুন।");
      return;
    }

    if (file.size > 2 * 1024 * 1024) {
      alert("ছবির সাইজ ২ MB-এর কম রাখুন।");
      return;
    }

    const reader = new FileReader();
    reader.onload = () => {
      setForm((prev) => ({
        ...prev,
        image: reader.result,
      }));
    };
    reader.readAsDataURL(file);
  };

  const handleSave = (e) => {
    e.preventDefault();

    if (!form.name.trim() || !form.price || !form.weight) {
      alert("পণ্যের নাম, দাম ও পরিমাণ পূরণ করুন।");
      return;
    }

    const product = {
      ...form,
      id: editId || Date.now(),
      price: Number(form.price),
      stock: Number(form.stock || 0),
    };

    if (editId) {
      setProducts((prev) =>
        prev.map((item) =>
          item.id === editId ? product : item
        )
      );
    } else {
      setProducts((prev) => [product, ...prev]);
    }

    setShowForm(false);
  };

  const handleDelete = (id) => {
    if (window.confirm("আপনি কি এই পণ্যটি মুছে ফেলতে চান?")) {
      setProducts((prev) => prev.filter((item) => item.id !== id));
    }
  };

  const filteredProducts = products.filter((product) =>
    product.name.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="min-h-screen bg-[#fff8eb] p-4 sm:p-6 lg:p-8">
      <div className="mx-auto max-w-[1500px]">

        <div className="mb-7 flex flex-wrap items-center justify-between gap-4">
          <div>
            <h1 className="text-2xl font-extrabold text-[#103d29]">
              পণ্য ব্যবস্থাপনা
            </h1>
            <p className="mt-1 text-sm text-[#887b65]">
              আপনার সকল পণ্য যোগ, সম্পাদনা ও পরিচালনা করুন।
            </p>
          </div>

          <button
            onClick={openAdd}
            className="flex items-center gap-2 rounded-xl bg-[#103d29] px-5 py-3 text-sm font-bold text-white shadow-md transition hover:bg-[#18583b]"
          >
            <Plus size={19} />
            নতুন পণ্য যোগ করুন
          </button>
        </div>

        <div className="mb-6 grid grid-cols-1 gap-4 sm:grid-cols-3">
          <div className="rounded-2xl border border-[#eee1c9] bg-white p-5">
            <p className="text-sm text-[#887b65]">মোট পণ্য</p>
            <h2 className="mt-2 text-3xl font-extrabold text-[#103d29]">
              {products.length}
            </h2>
          </div>

          <div className="rounded-2xl border border-[#eee1c9] bg-white p-5">
            <p className="text-sm text-[#887b65]">স্টকে আছে</p>
            <h2 className="mt-2 text-3xl font-extrabold text-green-700">
              {products.filter((p) => p.stock > 0).length}
            </h2>
          </div>

          <div className="rounded-2xl border border-[#eee1c9] bg-white p-5">
            <p className="text-sm text-[#887b65]">স্টক শেষ</p>
            <h2 className="mt-2 text-3xl font-extrabold text-red-600">
              {products.filter((p) => p.stock <= 0).length}
            </h2>
          </div>
        </div>

        <div className="mb-5 flex items-center gap-3 rounded-xl border border-[#ead9b9] bg-white px-4 py-3">
          <Search size={19} className="text-[#9a8b70]" />
          <input
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="পণ্যের নাম লিখে খুঁজুন..."
            className="w-full bg-transparent text-sm outline-none"
          />
        </div>

        <div className="overflow-hidden rounded-2xl border border-[#eee1c9] bg-white shadow-sm">
          <div className="border-b border-[#f0e7d7] p-5">
            <h3 className="font-extrabold text-[#103d29]">
              সকল পণ্য ({filteredProducts.length})
            </h3>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full min-w-[750px] text-left text-sm">
              <thead className="bg-[#f8efde] text-[#665b47]">
                <tr>
                  <th className="px-5 py-4">পণ্যের ছবি</th>
                  <th className="px-5 py-4">পণ্যের নাম</th>
                  <th className="px-5 py-4">ক্যাটাগরি</th>
                  <th className="px-5 py-4">দাম</th>
                  <th className="px-5 py-4">স্টক</th>
                  <th className="px-5 py-4">অ্যাকশন</th>
                </tr>
              </thead>

              <tbody>
                {filteredProducts.map((product) => (
                  <tr key={product.id} className="border-b border-[#f2eadc]">
                    <td className="px-5 py-4">
                      {product.image ? (
                        <img
                          src={product.image}
                          alt={product.name}
                          className="h-14 w-14 rounded-xl object-cover"
                        />
                      ) : (
                        <div className="flex h-14 w-14 items-center justify-center rounded-xl bg-[#f8efde] text-[#a47d36]">
                          <ImageIcon size={25} />
                        </div>
                      )}
                    </td>

                    <td className="px-5 py-4 font-bold text-[#24432e]">
                      {product.name}
                      <p className="mt-1 text-xs font-normal text-gray-500">
                        {product.weight}
                      </p>
                    </td>

                    <td className="px-5 py-4">{product.category}</td>
                    <td className="px-5 py-4 font-bold">৳ {product.price}</td>

                    <td className="px-5 py-4">
                      <span className={`rounded-full px-3 py-1 text-xs font-bold ${
                        product.stock > 0
                          ? "bg-green-100 text-green-700"
                          : "bg-red-100 text-red-700"
                      }`}>
                        {product.stock > 0 ? `${product.stock} টি` : "স্টক শেষ"}
                      </span>
                    </td>

                    <td className="px-5 py-4">
                      <div className="flex items-center gap-2">
                        <button
                          onClick={() => openEdit(product)}
                          className="rounded-lg bg-blue-50 p-2 text-blue-700 hover:bg-blue-100"
                          title="Edit"
                        >
                          <Edit size={17} />
                        </button>

                        <button
                          onClick={() => handleDelete(product.id)}
                          className="rounded-lg bg-red-50 p-2 text-red-600 hover:bg-red-100"
                          title="Delete"
                        >
                          <Trash2 size={17} />
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}

                {filteredProducts.length === 0 && (
                  <tr>
                    <td colSpan="6" className="py-12 text-center text-gray-500">
                      <Package className="mx-auto mb-2" size={30} />
                      কোনো পণ্য পাওয়া যায়নি।
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>
        </div>

        {showForm && (
          <div className="fixed inset-0 z-[100] flex items-center justify-center overflow-y-auto bg-black/50 p-4">
            <form
              onSubmit={handleSave}
              className="my-auto w-full max-w-xl rounded-2xl bg-[#fffdf8] p-6 shadow-2xl"
            >
              <div className="mb-6 flex items-center justify-between">
                <h2 className="text-xl font-extrabold text-[#103d29]">
                  {editId ? "পণ্য সম্পাদনা" : "নতুন পণ্য যোগ করুন"}
                </h2>
                <button
                  type="button"
                  onClick={() => setShowForm(false)}
                  className="rounded-full p-2 hover:bg-gray-100"
                >
                  <X size={21} />
                </button>
              </div>

              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                <label className="text-sm font-semibold text-[#665b47] sm:col-span-2">
                  পণ্যের নাম *
                  <input
                    required
                    value={form.name}
                    onChange={(e) => setForm({ ...form, name: e.target.value })}
                    placeholder="যেমন: খির কাটারি চাল"
                    className="mt-2 w-full rounded-xl border border-[#ead9b9] bg-white px-4 py-3 outline-none focus:border-[#b58b3b]"
                  />
                </label>

                <label className="text-sm font-semibold text-[#665b47]">
                  ক্যাটাগরি
                  <select
                    value={form.category}
                    onChange={(e) => setForm({ ...form, category: e.target.value })}
                    className="mt-2 w-full rounded-xl border border-[#ead9b9] bg-white px-4 py-3 outline-none"
                  >
                    {["চাল", "তেল", "ঘি", "দুধ", "দই", "মসলা", "চা", "অন্যান্য"].map((c) => (
                      <option key={c}>{c}</option>
                    ))}
                  </select>
                </label>

                <label className="text-sm font-semibold text-[#665b47]">
                  পণ্যের পরিমাণ
                  <input
                    required
                    value={form.weight}
                    onChange={(e) => setForm({ ...form, weight: e.target.value })}
                    placeholder="যেমন: ৫ কেজি"
                    className="mt-2 w-full rounded-xl border border-[#ead9b9] bg-white px-4 py-3 outline-none"
                  />
                </label>

                <label className="text-sm font-semibold text-[#665b47]">
                  দাম (৳)
                  <input
                    required
                    type="number"
                    min="0"
                    value={form.price}
                    onChange={(e) => setForm({ ...form, price: e.target.value })}
                    placeholder="450"
                    className="mt-2 w-full rounded-xl border border-[#ead9b9] bg-white px-4 py-3 outline-none"
                  />
                </label>

                <label className="text-sm font-semibold text-[#665b47]">
                  স্টক পরিমাণ
                  <input
                    type="number"
                    min="0"
                    value={form.stock}
                    onChange={(e) => setForm({ ...form, stock: e.target.value })}
                    placeholder="20"
                    className="mt-2 w-full rounded-xl border border-[#ead9b9] bg-white px-4 py-3 outline-none"
                  />
                </label>

                <div className="sm:col-span-2">
                  <label className="mb-2 block text-sm font-semibold text-[#665b47]">
                    পণ্যের ছবি (সর্বোচ্চ ২ MB)
                  </label>
                  <label className="flex cursor-pointer items-center justify-center gap-3 rounded-xl border-2 border-dashed border-[#d7c39b] bg-[#fff9ed] p-5 text-sm font-semibold text-[#80652e] hover:bg-[#f8efde]">
                    <Upload size={21} />
                    ছবি নির্বাচন করুন
                    <input
                      type="file"
                      accept="image/*"
                      onChange={handleImage}
                      className="hidden"
                    />
                  </label>

                  {form.image && (
                    <div className="mt-3 flex items-center gap-3">
                      <img
                        src={form.image}
                        alt="Preview"
                        className="h-16 w-16 rounded-lg object-cover"
                      />
                      <button
                        type="button"
                        onClick={() => setForm({ ...form, image: "" })}
                        className="text-sm font-semibold text-red-600"
                      >
                        ছবি সরান
                      </button>
                    </div>
                  )}
                </div>
              </div>

              <div className="mt-7 flex justify-end gap-3">
                <button
                  type="button"
                  onClick={() => setShowForm(false)}
                  className="rounded-xl border border-[#ead9b9] px-5 py-3 text-sm font-bold text-[#665b47]"
                >
                  বাতিল
                </button>
                <button
                  type="submit"
                  className="flex items-center gap-2 rounded-xl bg-[#103d29] px-6 py-3 text-sm font-bold text-white hover:bg-[#18583b]"
                >
                  <Save size={17} />
                  {editId ? "আপডেট করুন" : "পণ্য সংরক্ষণ করুন"}
                </button>
              </div>
            </form>
          </div>
        )}
      </div>
    </div>
  );
}
