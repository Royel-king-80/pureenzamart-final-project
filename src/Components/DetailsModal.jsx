import { useState, useRef } from "react";
import {
  X,
  Calendar,
  ShoppingBag,
  CheckCircle2,
  Package,
  Zap,
  Plus,
  Minus,
  PhoneCall,
  MessageCircle,
  Star,
  MapPin,
  ShieldCheck,
  UploadCloud,
} from "lucide-react";
import { DUMMY_PRODUCTS } from "./CardsSection";

export default function DetailsModal({
  product,
  onClose,
  onSelectProduct,
  onAddToCart,
  onDirectOrder,
  onWhatsAppOrder,
  reviews = [],
  onSubmitReview,
}) {
  const [modalQty, setModalQty] = useState(1);
  const [reviewName, setReviewName] = useState("");
  const [reviewRating, setReviewRating] = useState("5");
  const [reviewComment, setReviewComment] = useState("");
  const [reviewImages, setReviewImages] = useState([]);
  const [isDraggingImages, setIsDraggingImages] = useState(false);
  const fileInputRef = useRef(null);

  if (!product) return null;

  const relatedProducts = DUMMY_PRODUCTS.filter((p) => p.id !== product.id);

  const savePercent =
    product.originalPrice && product.originalPrice > product.price
      ? Math.round(
          ((product.originalPrice - product.price) / product.originalPrice) * 100
        )
      : 0;

  const processSelectedImageFiles = (filesList) => {
    const validFiles = Array.from(filesList || []).filter((f) =>
      f.type.startsWith("image/")
    );
    if (validFiles.length === 0) return;

    const remainingSlots = 3 - reviewImages.length;
    const filesToRead = validFiles.slice(0, Math.max(0, remainingSlots));

    filesToRead.forEach((file) => {
      const reader = new FileReader();
      reader.onload = () => {
        if (typeof reader.result === "string") {
          setReviewImages((prev) =>
            prev.length < 3 ? [...prev, reader.result] : prev
          );
        }
      };
      reader.readAsDataURL(file);
    });
  };

  const handleReviewImageChange = (e) => {
    processSelectedImageFiles(e.target.files);
    e.target.value = "";
  };

  const handleDropImages = (e) => {
    e.preventDefault();
    setIsDraggingImages(false);
    processSelectedImageFiles(e.dataTransfer.files);
  };

  const handleRemovePreviewImage = (idxToRemove) => {
    setReviewImages((prev) => prev.filter((_, idx) => idx !== idxToRemove));
  };

  const handleFormSubmit = (e) => {
    e.preventDefault();
    if (!reviewComment.trim() && reviewImages.length === 0) return;

    onSubmitReview(product.id, {
      id: Date.now().toString(),
      author: reviewName.trim() || "সম্মানিত ক্রেতা",
      rating: Number(reviewRating) || 5,
      comment: reviewComment.trim(),
      images: reviewImages,
      date: "এইমাত্র",
    });

    setReviewName("");
    setReviewRating("5");
    setReviewComment("");
    setReviewImages([]);
  };

  return (
    <div
      className="fixed inset-0 z-[120] flex items-center justify-center p-3 sm:p-6 bg-slate-950/80 backdrop-blur-md"
      style={{ perspective: "1500px" }}
      onClick={onClose}
    >
      <div
        onClick={(e) => e.stopPropagation()}
        className="popup-detail-card relative w-full max-w-4xl max-h-[92vh] overflow-y-auto rounded-3xl bg-gradient-to-b from-white via-[#f9fcf8] to-amber-50 border-2 border-amber-300/85 shadow-[0_36px_100px_-15px_rgba(2,6,23,0.9),0_0_40px_rgba(251,191,36,0.38)]"
      >
        <div className="sticky top-0 z-30 h-2 w-full bg-gradient-to-r from-emerald-700 via-amber-400 to-emerald-600" />

        <button
          type="button"
          onClick={onClose}
          aria-label="বন্ধ করুন"
          className="sticky top-4 float-right mr-4 mt-2 z-30 w-11 h-11 rounded-full bg-slate-900/90 hover:bg-rose-600 text-white flex items-center justify-center shadow-lg transition cursor-pointer"
        >
          <X className="w-5 h-5" />
        </button>

        {/* Top Showcase & Purchase Controls */}
        <div className="grid grid-cols-1 md:grid-cols-12 gap-6 sm:gap-8 p-5 sm:p-8 items-start">
          <div className="md:col-span-5">
            <div className="rounded-3xl h-72 sm:h-80 overflow-hidden">
              <img
                src={product.image}
                alt={product.name}
                className="w-full h-full object-cover select-none"
              />
            </div>
          </div>

          <div className="md:col-span-7 flex flex-col space-y-4">
            <div className="flex flex-wrap items-center gap-2">
              <span className="inline-flex items-center gap-1.5 bg-emerald-900 text-amber-300 text-xs sm:text-sm font-extrabold px-3.5 py-1.5 rounded-full border border-amber-300/45 shadow">
                <CheckCircle2 className="w-4 h-4" />
                ১০০% খাঁটি • {product.weight}
              </span>
              {savePercent > 0 && (
                <span className="inline-flex items-center bg-emerald-600 text-white text-xs font-extrabold px-3 py-1.5 rounded-full shadow">
                  Save {savePercent}%
                </span>
              )}
            </div>

            <h2 className="text-2xl sm:text-3xl font-black text-slate-950 leading-snug">
              {product.name}
            </h2>

            <div className="flex flex-wrap items-baseline gap-3">
              <span className="text-3xl font-black text-amber-600">
                {product.price > 0 ? `৳${product.price}` : "দাম জানতে যোগাযোগ করুন"}
              </span>
              {product.originalPrice > 0 && (
                <span className="text-base text-slate-400 line-through font-semibold">
                  ৳{product.originalPrice}
                </span>
              )}
            </div>

            {product.mfgDate && product.expDate && (
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs sm:text-sm font-bold">
              <div className="bg-emerald-100/90 text-emerald-950 px-4 py-2.5 rounded-2xl border border-emerald-300/70">
                <div className="text-xs text-emerald-700 flex items-center gap-1.5">
                  <Calendar className="w-4 h-4" />
                  উৎপাদনের তারিখ
                </div>
                <div className="mt-0.5 text-base font-black">{product.mfgDate}</div>
              </div>

              <div className="bg-amber-100/90 text-amber-950 px-4 py-2.5 rounded-2xl border border-amber-300/80">
                <div className="text-xs text-amber-800 flex items-center gap-1.5">
                  <Calendar className="w-4 h-4" />
                  মেয়াদের তারিখ
                </div>
                <div className="mt-0.5 text-base font-black">{product.expDate}</div>
              </div>
            </div>
            )}

            <div className="flex items-center gap-4 pt-1">
              <span className="text-sm font-extrabold text-slate-800">পরিমাণ:</span>
              <div className="flex items-center bg-white rounded-2xl border border-slate-300 px-2 py-1 shadow-2xs">
                <button
                  type="button"
                  onClick={() => setModalQty((q) => Math.max(1, q - 1))}
                  aria-label="পরিমাণ কমান"
                  className="w-8 h-8 rounded-xl hover:bg-emerald-50 text-slate-800 flex items-center justify-center transition cursor-pointer"
                >
                  <Minus className="w-4 h-4" />
                </button>
                <span className="px-4 text-base font-black text-slate-900">
                  {modalQty}
                </span>
                <button
                  type="button"
                  onClick={() => setModalQty((q) => q + 1)}
                  aria-label="পরিমাণ বাড়ান"
                  className="w-8 h-8 rounded-xl hover:bg-emerald-50 text-slate-800 flex items-center justify-center transition cursor-pointer"
                >
                  <Plus className="w-4 h-4" />
                </button>
              </div>
              <span className="text-xs font-bold text-slate-500 flex items-center gap-1">
                <Package className="w-4 h-4 text-emerald-700" />
                প্যাকেজ: {product.weight}
              </span>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-2">
              <button
                type="button"
                onClick={() => onAddToCart(product, modalQty)}
                className="inline-flex items-center justify-center gap-2 bg-gradient-to-r from-amber-500 to-amber-400 hover:from-amber-400 hover:to-yellow-400 text-slate-950 text-sm font-black px-5 py-3.5 rounded-2xl shadow-md transition-all duration-300 cursor-pointer"
              >
                <ShoppingBag className="w-4 h-4" />
                কার্টে যোগ করুন
              </button>

              <button
                type="button"
                onClick={() => onDirectOrder(product, modalQty)}
                className="inline-flex items-center justify-center gap-2 bg-slate-950 hover:bg-emerald-900 text-white text-sm font-black px-5 py-3.5 rounded-2xl shadow-lg transition-all duration-300 cursor-pointer"
              >
                <Zap className="w-4 h-4 text-amber-300" />
                অর্ডার করুন
              </button>

              <button
                type="button"
                onClick={() => onWhatsAppOrder(product, modalQty)}
                className="inline-flex items-center justify-center gap-2 bg-emerald-600 hover:bg-emerald-700 text-white text-sm font-extrabold px-5 py-3 rounded-2xl shadow transition cursor-pointer"
              >
                <MessageCircle className="w-4 h-4" />
                WhatsApp অর্ডার
              </button>

              <a
                href="tel:+8801711773290"
                className="inline-flex items-center justify-center gap-2 bg-indigo-900 hover:bg-indigo-950 text-white text-sm font-extrabold px-5 py-3 rounded-2xl shadow transition"
              >
                <PhoneCall className="w-4 h-4" />
                কল করে অর্ডার
              </a>
            </div>

            <div className="flex flex-wrap items-center gap-3 pt-2 text-xs font-bold text-slate-700">
              <span className="bg-white px-3.5 py-2 rounded-xl border border-slate-200 shadow-2xs">
                ব্র্যান্ড: <strong className="text-emerald-900">{product.brand}</strong>
              </span>
              <span className="inline-flex items-center gap-1 bg-white px-3.5 py-2 rounded-xl border border-slate-200 shadow-2xs">
                <MapPin className="w-3.5 h-3.5 text-emerald-700" />
                উৎস: {product.origin}
              </span>
            </div>
          </div>
        </div>

        {/* Detailed Sections */}
        <div className="px-5 sm:px-8 pb-8 space-y-6 border-t border-amber-200/80 pt-6">
          <div className="bg-white rounded-2xl p-5 sm:p-6 border border-slate-200/80 shadow-2xs">
            <h3 className="text-lg sm:text-xl font-black text-slate-950 pb-2 border-b-2 border-amber-400 inline-block mb-3">
              পণ্যের বিস্তারিত বিবরণ
            </h3>
            <p className="text-sm sm:text-base text-slate-700 leading-relaxed">
              {product.description}
            </p>
          </div>

          <div className="bg-white rounded-2xl p-5 sm:p-6 border border-slate-200/80 shadow-2xs">
            <h3 className="text-lg sm:text-xl font-black text-slate-950 mb-3 flex items-center gap-2">
              <ShieldCheck className="w-5 h-5 text-emerald-700" />
              মূল বৈশিষ্ট্য
            </h3>
            <ul className="list-disc pl-5 space-y-2 text-sm sm:text-base text-slate-700 font-medium">
              {product.features?.map((feat, i) => (
                <li key={i}>{feat}</li>
              ))}
            </ul>
          </div>

          <div className="bg-white rounded-2xl p-5 sm:p-6 border border-slate-200/80 shadow-2xs overflow-x-auto">
            <h3 className="text-lg sm:text-xl font-black text-slate-950 mb-3">
              ব্যবহারের নিয়মাবলি
            </h3>
            <table className="w-full border-collapse text-left text-sm">
              <thead>
                <tr className="bg-emerald-50 text-slate-900">
                  <th className="border border-slate-200 px-4 py-2.5 font-extrabold w-1/3">
                    ক্ষেত্রে ব্যবহার
                  </th>
                  <th className="border border-slate-200 px-4 py-2.5 font-extrabold">
                    সঠিক ব্যবহার নির্দেশনা
                  </th>
                </tr>
              </thead>
              <tbody>
                {product.usageTable?.map((row, idx) => (
                  <tr key={idx} className="odd:bg-white even:bg-slate-50/60">
                    <td className="border border-slate-200 px-4 py-2.5 font-bold text-slate-900">
                      {row.purpose}
                    </td>
                    <td className="border border-slate-200 px-4 py-2.5 text-slate-700">
                      {row.guide}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          <div className="bg-white rounded-2xl p-5 sm:p-6 border border-slate-200/80 shadow-2xs">
            <h3 className="text-lg sm:text-xl font-black text-slate-950 mb-3">
              সংরক্ষণ নির্দেশিকা
            </h3>
            <ul className="list-disc pl-5 space-y-2 text-sm sm:text-base text-slate-700">
              {product.storageTips?.map((tip, idx) => (
                <li key={idx}>{tip}</li>
              ))}
            </ul>
            <p className="mt-4 text-sm font-extrabold text-emerald-900">
              উৎপত্তিস্থল: {product.origin}
            </p>
          </div>

          {/* Customer Reviews & Submit Form */}
          <div className="bg-white rounded-2xl p-5 sm:p-6 border border-slate-200/80 shadow-2xs space-y-5">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <h3 className="text-lg sm:text-xl font-black text-slate-950">
                ক্রেতা রিভিউ ({reviews.length})
              </h3>
              <div className="flex items-center gap-1 text-amber-500">
                {[1, 2, 3, 4, 5].map((n) => (
                  <Star key={n} className="w-4 h-4 fill-amber-400 text-amber-400" />
                ))}
              </div>
            </div>

            <div className="space-y-3">
              {reviews.length === 0 ? (
                <p className="text-sm text-slate-500">
                  এই পণ্যটির প্রথম রিভিউটি আপনিই দিন।
                </p>
              ) : (
                reviews.map((rev) => (
                  <div
                    key={rev.id}
                    className="p-4 rounded-xl bg-emerald-50/50 border border-emerald-200/60 space-y-2.5"
                  >
                    <div className="flex items-center justify-between text-xs font-bold text-slate-600">
                      <span className="text-slate-900 font-extrabold text-sm">
                        {rev.author} ({rev.rating}★)
                      </span>
                      <span>{rev.date}</span>
                    </div>

                    {rev.comment && (
                      <p className="text-sm text-slate-700">{rev.comment}</p>
                    )}

                    {rev.images && rev.images.length > 0 && (
                      <div className="flex flex-wrap gap-2.5 pt-1">
                        {rev.images.map((imgSrc, imgIdx) => (
                          <img
                            key={imgIdx}
                            src={imgSrc}
                            alt={`রিভিউ ছবি ${imgIdx + 1}`}
                            className="w-20 h-20 sm:w-24 sm:h-24 object-cover rounded-xl border border-amber-300/80 shadow-xs"
                          />
                        ))}
                      </div>
                    )}
                  </div>
                ))
              )}
            </div>

            <form
              onSubmit={handleFormSubmit}
              className="space-y-4 pt-3 border-t border-slate-200"
            >
              <h4 className="font-extrabold text-slate-900 text-base">
                আপনার মতামত ও ছবি দিন
              </h4>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <input
                  type="text"
                  value={reviewName}
                  onChange={(e) => setReviewName(e.target.value)}
                  placeholder="আপনার নাম"
                  className="w-full rounded-xl border border-slate-300 px-3.5 py-2.5 text-sm focus:outline-none focus:border-emerald-600"
                />
                <select
                  value={reviewRating}
                  onChange={(e) => setReviewRating(e.target.value)}
                  className="w-full rounded-xl border border-slate-300 px-3.5 py-2.5 text-sm bg-white focus:outline-none focus:border-emerald-600"
                >
                  <option value="5">৫ স্টার — অসাধারণ</option>
                  <option value="4">৪ স্টার — খুব ভালো</option>
                  <option value="3">৩ স্টার — মোটামুটি</option>
                  <option value="2">২ স্টার — কম ভালো</option>
                  <option value="1">১ স্টার — খারাপ</option>
                </select>
              </div>

              <textarea
                rows={3}
                value={reviewComment}
                onChange={(e) => setReviewComment(e.target.value)}
                placeholder="পণ্য সম্পর্কে আপনার অভিজ্ঞতা লিখুন..."
                className="w-full rounded-xl border border-slate-300 px-3.5 py-2.5 text-sm focus:outline-none focus:border-emerald-600"
              />

              <div className="space-y-2">
                <label className="block text-sm font-bold text-slate-800">
                  ছবি যুক্ত করুন (ঐচ্ছিক - সর্বোচ্চ ৩টি)
                </label>

                <input
                  ref={fileInputRef}
                  type="file"
                  accept="image/*"
                  multiple
                  onChange={handleReviewImageChange}
                  className="hidden"
                />

                <div
                  onClick={() =>
                    reviewImages.length < 3 && fileInputRef.current?.click()
                  }
                  onDragOver={(e) => {
                    e.preventDefault();
                    setIsDraggingImages(true);
                  }}
                  onDragLeave={() => setIsDraggingImages(false)}
                  onDrop={handleDropImages}
                  className={`rounded-2xl border-2 border-dashed p-6 text-center transition ${
                    reviewImages.length >= 3
                      ? "border-slate-200 bg-slate-50 opacity-60 cursor-not-allowed"
                      : isDraggingImages
                      ? "border-emerald-600 bg-emerald-50/70 cursor-pointer"
                      : "border-slate-300 hover:border-emerald-500 bg-slate-50/60 cursor-pointer"
                  }`}
                >
                  <div className="w-11 h-11 mx-auto rounded-full bg-sky-100 text-sky-600 flex items-center justify-center mb-2">
                    <UploadCloud className="w-6 h-6" />
                  </div>
                  <p className="text-sm font-extrabold text-slate-800">
                    ছবি এখানে ড্র্যাগ ও ড্রপ করুন
                  </p>
                  <p className="text-xs text-slate-500 mt-1">
                    অথবা ফাইল ব্রাউজ করতে ক্লিক করুন ({reviewImages.length}/3)
                  </p>
                </div>

                {reviewImages.length > 0 && (
                  <div className="flex flex-wrap gap-3 pt-2">
                    {reviewImages.map((imgSrc, idx) => (
                      <div key={idx} className="relative group">
                        <img
                          src={imgSrc}
                          alt={`প্রিভিউ ${idx + 1}`}
                          className="w-20 h-20 object-cover rounded-xl border-2 border-emerald-400 shadow-sm"
                        />
                        <button
                          type="button"
                          onClick={() => handleRemovePreviewImage(idx)}
                          aria-label="ছবি সরান"
                          className="absolute -top-2 -right-2 w-6 h-6 rounded-full bg-rose-600 text-white flex items-center justify-center shadow cursor-pointer"
                        >
                          <X className="w-3.5 h-3.5" />
                        </button>
                      </div>
                    ))}
                  </div>
                )}
              </div>

              <button
                type="submit"
                className="bg-slate-800 hover:bg-emerald-800 text-white text-xs sm:text-sm font-extrabold px-6 py-3 rounded-xl transition cursor-pointer shadow"
              >
                রিভিউ জমা দিন
              </button>
            </form>
          </div>

          {/* Related Products */}
          <div className="bg-white rounded-2xl p-5 sm:p-6 border border-slate-200/80 shadow-2xs">
            <h3 className="text-lg sm:text-xl font-black text-slate-950 mb-4">
              সংশ্লিষ্ট অন্যান্য পণ্য
            </h3>
            <div className="grid grid-cols-2 sm:grid-cols-3 gap-4">
              {relatedProducts.map((rel) => (
                <div
                  key={rel.id}
                  onClick={() => onSelectProduct(rel)}
                  className="rounded-2xl border border-slate-200 hover:border-amber-400 p-3 bg-slate-50/50 hover:bg-amber-50/40 transition cursor-pointer flex flex-col justify-between"
                >
                  <div className="h-28 rounded-xl overflow-hidden">
                    <img
                      src={rel.image}
                      alt={rel.name}
                      className="w-full h-full object-cover"
                    />
                  </div>
                  <div className="mt-2.5">
                    <h4 className="font-extrabold text-xs sm:text-sm text-slate-900 line-clamp-2">
                      {rel.name}
                    </h4>
                    <p className="text-sm font-black text-amber-600 mt-1">
                      {rel.price > 0 ? `৳${rel.price}` : "দাম জানতে যোগাযোগ করুন"}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
