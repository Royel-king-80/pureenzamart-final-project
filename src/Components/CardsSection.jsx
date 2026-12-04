
import { useMemo, useState } from "react";
import { scoreProducts } from "../searchUtils";
import {
  ShoppingBag,
  Star,
  Leaf,
  Search,
  Wheat,
  Milk,
  Droplets,
  Coffee,
  Flame,
} from "lucide-react";

/* =========================================
   PRODUCT DATABASE
========================================= */

const IMAGE_PRODUCTS = [
  { id: 1, name: "খির কাটারি চাল", category: "rice", image: "/card/singlerice3.jpg", weight: "১ কেজি" },
  { id: 2, name: "মালাই নাজিশা চাল", category: "rice", image: "/card/singlerice2.jpg", weight: "১ কেজি" },
  { id: 3, name: "খির গদম ২৯ চাল", category: "rice", image: "/card/singlerice.jpg", weight: "১ কেজি" },
  { id: 4, name: "খির গদম ২৮ চাল", category: "rice", image: "/card/singlerice4.jpg", weight: "১ কেজি" },
  { id: 5, name: "সরিষার তেল", category: "oil", image: "/card/cardoil.jpg", weight: "১ কেজি" },
  { id: 6, name: "অলিভ অয়েল", category: "oil", image: "/card/oliveoil.jpg", weight: "১ কেজি" },
  { id: 7, name: "কাশ্মীরি মরিচের গুঁড়া", category: "chili", image: "/card/singlechilli.jpg", weight: "৫০০ গ্রাম" },
  { id: 8, name: "হলুদের গুঁড়া", category: "turmeric", image: "/card/singleturmeric.jpg", weight: "৫০০ গ্রাম" },
  { id: 9, name: "মহিষের দুধের ঘি", category: "ghee", image: "/card/singleghee.jpg", weight: "১ লিটার" },
  { id: 10, name: "মহিষের দুধ", category: "milk", image: "/card/bufalomilk.jpg", weight: "৫০০ মিলি" },
  { id: 11, name: "বগুড়ার দই", category: "doi", image: "/card/singledoi.jpg", weight: "১ লিটার" },
  { id: 12, name: "প্রিমিয়াম চা", category: "tea", image: "/card/singletea.jpg", weight: "১ লিটার" },
  
];

export const DUMMY_PRODUCTS = IMAGE_PRODUCTS.map((product) => ({
  ...product,
  originalPrice: 0,
  price: 0,
  rating: "4.8",
  reviewCount: 0,
  brand: "Pure Enza",
  origin: "বাংলাদেশ",
  images: [product.image],
  description: `${product.name} - Pure Enza Natural Foods-এর পণ্য।`,
  features: [
    "বাছাইকৃত উপাদান",
    "যত্নসহকারে প্যাকেজিং",
    "গুণগত মান বজায় রাখার চেষ্টা",
  ],
  usageTable: [],
  storageTips: ["শুকনো ও পরিষ্কার স্থানে সংরক্ষণ করুন।"],
  keywords: [product.category, product.name],
}));

/* =========================================
   CATEGORIES
========================================= */

const CATEGORIES = [
  { id: "all", name: "সব পণ্য", Icon: Leaf },
  { id: "rice", name: "চাল", Icon: Wheat },
  { id: "ghee", name: "ঘি", Icon: Milk },
  { id: "spices", name: "মসলা", Icon: Flame },
  { id: "oil", name: "তেল", Icon: Droplets },
  { id: "milk", name: "দুধ", Icon: Milk },
  { id: "doi", name: "দই", Icon: Milk },
  { id: "tea", name: "চা", Icon: Coffee },
];

/* =========================================
   PRODUCT CARD
========================================= */

function ProductCard({ product, onSelectProduct, onQuickAdd }) {
  const [imageError, setImageError] = useState(false);

  return (
    <article
      className="pe-product-card"
      onClick={() => onSelectProduct?.(product)}
    >
      <div className="pe-product-badge">
        <Leaf size={13} />
        <span>PURE ENZA</span>
      </div>

      <div className="pe-image-area">
        {!imageError ? (
          <img
            src={product.image}
            alt={product.name}
            loading="lazy"
            className="pe-product-image"
            onError={() => setImageError(true)}
          />
        ) : (
          <div className="pe-image-error">
            <Leaf size={30} />
            <span>Image not found</span>
            <small>{product.image}</small>
          </div>
        )}
      </div>

      <div className="pe-product-info">
        <h3>{product.name}</h3>

        <p className="pe-product-weight">{product.weight}</p>

        <div className="pe-product-rating">
          <div className="pe-stars">
            {[1, 2, 3, 4, 5].map((number) => (
              <Star key={number} size={13} fill="currentColor" />
            ))}
          </div>
          <span>{product.rating}</span>
        </div>

        <div className="pe-product-price">
          {product.price > 0 ? (
            <>
              <strong>৳{product.price}</strong>
              {product.originalPrice > product.price && (
                <del>৳{product.originalPrice}</del>
              )}
            </>
          ) : (
            <span className="pe-price-contact">
              দাম জানতে যোগাযোগ করুন
            </span>
          )}
        </div>

        <button
          type="button"
          className="pe-order-button"
          onClick={(event) => {
            event.stopPropagation();

            if (product.price > 0) {
              onQuickAdd?.(product, 1);
            } else {
              onSelectProduct?.(product);
            }
          }}
        >
          <ShoppingBag size={16} />
          <span>
            {product.price > 0 ? "অর্ডার করুন" : "বিস্তারিত দেখুন"}
          </span>
        </button>
      </div>
    </article>
  );
}

/* =========================================
   MAIN COMPONENT
========================================= */

export default function CardsSection({
  searchQuery = "",
  setSearchQuery,
  selectedCategory = "all",
  setSelectedCategory,
  onSelectProduct,
  onQuickAdd,
}) {
  const [localCategory, setLocalCategory] = useState("all");

  const activeCategory = setSelectedCategory
    ? selectedCategory
    : localCategory;

  const activeSearch = searchQuery || "";

  const updateCategory = (value) => {
    if (setSelectedCategory) {
      setSelectedCategory(value);
    } else {
      setLocalCategory(value);
    }
  };

  const filteredProducts = useMemo(() => {
    // বাংলা / Banglish / বানান ভুল / সম্পর্কিত শব্দ — সবই ধরে
    const scores = scoreProducts(DUMMY_PRODUCTS, activeSearch);

    const list = DUMMY_PRODUCTS.filter((product) => {
      const matchesCategory =
        !!scores || // সার্চ করলে ক্যাটাগরি ফিল্টার বাদ — সব পণ্যের মধ্যে খোঁজে
        activeCategory === "all" ||
        product.category === activeCategory ||
        (activeCategory === "spices" && ["chili", "turmeric"].includes(product.category));

      const matchesSearch = !scores || scores.has(product.id);

      return matchesCategory && matchesSearch;
    });

    // সবচেয়ে মিল থাকা পণ্য আগে
    return scores
      ? [...list].sort((a, b) => (scores.get(b.id) || 0) - (scores.get(a.id) || 0))
      : list;
  }, [activeCategory, activeSearch]);

  return (
    <section className="pe-products-section" id="products">
      <style>{`

        .pe-products-section {
          width: 100%;
          padding: 38px 0 65px;
          background: linear-gradient(180deg, #fffaf0, #fff1d9);
        }

        .pe-container {
          max-width: 1600px;
          width: 100%;
          padding: 0 28px;
          margin: auto;
        }

        /* SECTION HEADING */

        .pe-section-heading {
          text-align: center;
          margin-bottom: 28px;
        }

        .pe-heading-decoration {
          display: flex;
          align-items: center;
          justify-content: center;
          gap: 15px;
          color: #b88a31;
          margin-bottom: 10px;
        }

        .pe-heading-decoration span {
          width: 70px;
          height: 1px;
          background: #d9b66e;
        }

        .pe-section-heading h2 {
          color: #073d28;
          font-size: clamp(21px, 2.2vw, 29px);
          font-weight: 500;
          letter-spacing: .3px;
        }

        .pe-section-heading h2 span {
          color: #b68a31;
          font-weight: 500;
        }

        .pe-section-heading p {
          margin-top: 7px;
          color: #817052;
          font-size: 12px;
          font-weight: 400;
        }

        /* CATEGORY FILTER */

        .pe-category-list {
          display: flex;
          justify-content: center;
          flex-wrap: wrap;
          gap: 10px;
          margin: 25px 0 32px;
        }

        .pe-category-button {
          display: flex;
          align-items: center;
          gap: 7px;
          padding: 10px 17px;
          border: 1px solid #dfc27e;
          border-radius: 30px;
          background: #fffdf8;
          color: #725b31;
          font-size: 13px;
          font-weight: 600;
          cursor: pointer;
          transition: .25s ease;
        }

        .pe-category-button:hover,
        .pe-category-button.active {
          background: #c79b45;
          color: #fffaf0;
          border-color: #b58a38;
        }

        /* PRODUCT GRID */

        .pe-product-grid {
          display: grid;
          grid-template-columns: repeat(4, minmax(0, 1fr));
          gap: 20px;
          align-items: stretch;
        }

        /* PRODUCT CARD */

        .pe-product-card {
          position: relative;
          display: flex;
          flex-direction: column;
          min-width: 0;
          padding: 11px;
          background: transparent;
          border: none;
          border-radius: 0;
          box-shadow: none;
          cursor: pointer;
          transition: transform .3s ease;
        }

        .pe-product-card:hover {
          transform: translateY(-3px);
          box-shadow: none;
        }

        /* GOLDEN BRAND BADGE */

        .pe-product-badge {
          display: flex;
          align-items: center;
          gap: 5px;
          width: fit-content;
          padding: 6px 12px;
          margin-bottom: 9px;
          border: 1px solid #c49a4b;
          border-radius: 30px;
          background: linear-gradient(
            135deg,
            #f8e7b7,
            #e5c477
          );
          color: #60451c;
          font-size: 10px;
          font-weight: 700;
          letter-spacing: .5px;
          box-shadow: 0 2px 7px rgba(145, 103, 36, .10);
        }

        .pe-product-badge svg {
          color: #8c672b;
        }

        /* PRODUCT IMAGE */

        .pe-image-area {
          width: 100%;
          height: 270px;
          display: flex;
          align-items: center;
          justify-content: center;
          padding: 0;
          background: transparent;
          border-radius: 0;
          overflow: hidden;
        }

        .pe-product-image {
          display: block;
          width: 100%;
          height: 100%;
          object-fit: contain;
          object-position: center;
          transform: scale(1.10);
          transition: transform .35s ease;
        }

        .pe-product-card:hover .pe-product-image {
          transform: scale(1.14);
        }

        .pe-image-error {
          width: 100%;
          height: 100%;
          display: flex;
          flex-direction: column;
          align-items: center;
          justify-content: center;
          gap: 8px;
          color: #a47d3b;
          text-align: center;
          font-size: 12px;
          overflow-wrap: anywhere;
        }

        .pe-image-error small {
          padding: 0 5px;
          font-size: 9px;
        }

        /* PRODUCT INFO */

        .pe-product-info {
          display: flex;
          flex-direction: column;
          flex: 1;
          text-align: center;
        }

        .pe-product-info h3 {
          min-height: 43px;
          display: flex;
          align-items: center;
          justify-content: center;
          margin-top: 9px;
          color: #49391f;
          font-size: 17px;
          font-weight: 600;
          line-height: 1.4;
        }

        .pe-product-weight {
          color: #92794e;
          font-size: 11px;
          margin-top: 2px;
        }

        .pe-product-rating {
          display: flex;
          justify-content: center;
          align-items: center;
          gap: 6px;
          margin: 8px 0;
          color: #817052;
          font-size: 11px;
        }

        .pe-stars {
          display: flex;
          gap: 1px;
          color: #d6a52e;
        }

        .pe-product-price {
          min-height: 39px;
          display: flex;
          align-items: center;
          justify-content: center;
          gap: 7px;
          border-top: 1px solid #e7c77e;
          padding-top: 7px;
        }

        .pe-product-price strong {
          color: #75531f;
          font-size: 23px;
          font-weight: 800;
        }

        .pe-product-price del {
          color: #9c988b;
          font-size: 12px;
        }

        .pe-price-contact {
          color: #8a6c37;
          font-size: 11px;
          font-weight: 600;
        }

        /* GOLDEN DETAILS BUTTON */

        .pe-order-button {
          display: flex;
          align-items: center;
          justify-content: center;
          gap: 7px;
          width: 100%;
          min-height: 39px;
          margin-top: 9px;
          padding: 7px 5px;
          border: 1px solid #bd9140;
          border-radius: 30px;
          background: linear-gradient(
            110deg,
            #d4aa5a,
            #f1d99c,
            #d4aa5a
          );
          color: #513916;
          font-size: 12px;
          font-weight: 700;
          cursor: pointer;
          box-shadow: 0 3px 9px rgba(151, 109, 42, .12);
          transition: .25s ease;
        }

        .pe-order-button:hover {
          background: linear-gradient(
            110deg,
            #b88732,
            #d9b15f
          );
          color: #fffaf0;
          border-color: #a7792d;
          box-shadow: 0 5px 13px rgba(151, 109, 42, .20);
        }

        .pe-order-button:active {
          transform: scale(.98);
        }

        /* EMPTY STATE */

        .pe-empty-state {
          padding: 55px 20px;
          text-align: center;
          border: 1px solid #e3c783;
          border-radius: 18px;
          background: #fffaf0;
          color: #60451c;
        }

        /* TABLET */

        @media (max-width: 1200px) {
          .pe-product-grid {
            grid-template-columns: repeat(3, minmax(0, 1fr));
          }

          .pe-image-area {
            height: 235px;
          }
        }

        @media (max-width: 900px) {
          .pe-product-grid {
            grid-template-columns: repeat(3, minmax(0, 1fr));
          }

          .pe-container {
            padding: 0 17px;
          }
        }

        /* MOBILE */

        @media (max-width: 600px) {
          .pe-products-section {
            padding: 27px 0 45px;
          }

          .pe-container {
            padding: 0 10px;
          }

          .pe-product-grid {
            grid-template-columns: repeat(2, minmax(0, 1fr));
            gap: 10px;
          }

          .pe-product-card {
            padding: 8px;
          }

          .pe-product-badge {
            font-size: 8px;
            padding: 5px 7px;
          }

          .pe-image-area {
            height: 190px;
          }

          .pe-product-info h3 {
            min-height: 39px;
            font-size: 14px;
          }

          .pe-product-weight {
            font-size: 10px;
          }

          .pe-product-rating {
            gap: 4px;
            font-size: 9px;
            margin: 6px 0;
          }

          .pe-stars svg {
            width: 11px;
            height: 11px;
          }

          .pe-product-price {
            gap: 4px;
            min-height: 34px;
          }

          .pe-product-price strong {
            font-size: 19px;
          }

          .pe-product-price del {
            font-size: 10px;
          }

          .pe-price-contact {
            font-size: 9px;
          }

          .pe-order-button {
            min-height: 36px;
            margin-top: 7px;
            font-size: 11px;
            gap: 4px;
          }

          .pe-category-list {
            justify-content: flex-start;
            flex-wrap: nowrap;
            overflow-x: auto;
            padding: 3px 1px 10px;
            margin: 18px 0 22px;
            scrollbar-width: none;
          }

          .pe-category-list::-webkit-scrollbar {
            display: none;
          }

          .pe-category-button {
            flex-shrink: 0;
            padding: 9px 13px;
            font-size: 11px;
          }

          .pe-section-heading h2 {
            font-size: 25px;
          }

          .pe-section-heading p {
            font-size: 12px;
          }

          .pe-heading-decoration span {
            width: 42px;
          }
        }

        @media (max-width: 360px) {
          .pe-image-area {
            height: 165px;
          }

          .pe-product-info h3 {
            font-size: 12px;
          }
        }

      `}</style>

      <div className="pe-container">

        {/* SECTION HEADING */}

        <div className="pe-section-heading">
          <div className="pe-heading-decoration">
            <span />
            <Leaf size={25} />
            <span />
          </div>

          <h2>
            PURE ENZA <span>COLLECTION</span>
          </h2>

          <p>
            প্রাকৃতিক স্বাদ ও গুণগত মানের বিশ্বস্ত ঠিকানা
          </p>
        </div>

        {/* CATEGORY FILTER */}

        <div className="pe-category-list">
          {CATEGORIES.map(({ id, name, Icon }) => (
            <button
              type="button"
              key={id}
              className={`pe-category-button ${
                activeCategory === id ? "active" : ""
              }`}
              onClick={() => updateCategory(id)}
            >
              <Icon size={15} />
              {name}
            </button>
          ))}
        </div>

        {/* PRODUCT COUNT */}

        <p className="mb-4 text-sm text-[#725b31] font-medium">
          মোট {filteredProducts.length}টি পণ্য
        </p>

        {/* PRODUCT GRID */}

        {filteredProducts.length > 0 ? (
          <div className="pe-product-grid">
            {filteredProducts.map((product) => (
              <ProductCard
                key={product.id}
                product={product}
                onSelectProduct={onSelectProduct}
                onQuickAdd={onQuickAdd}
              />
            ))}
          </div>
        ) : (
          <div className="pe-empty-state">
            <Search size={35} className="mx-auto mb-3" />

            <h3 className="text-lg font-bold">
              কোনো পণ্য পাওয়া যায়নি
            </h3>

            <p className="mt-2 text-sm">
              অন্য ক্যাটাগরি দিয়ে চেষ্টা করুন।
            </p>

            <button
              type="button"
              className="mt-5 rounded-full bg-[#d4aa5a] px-6 py-2 text-[#513916]"
              onClick={() => updateCategory("all")}
            >
              সব পণ্য দেখুন
            </button>
          </div>
        )}

      </div>
    </section>
  );
}
