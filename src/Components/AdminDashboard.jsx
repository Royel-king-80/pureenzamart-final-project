
import React, { useState } from "react";
import ProductManagement from "./ProductManagement";

import {
  LayoutDashboard,
  ShoppingBag,
  Package,
  Tags,
  Users,
  Star,
  Warehouse,
  TicketPercent,
  Image,
  ChartNoAxesCombined,
  FileText,
  Settings,
  Menu,
  Search,
  Bell,
  CalendarDays,
  ChevronDown,
  ShoppingCart,
  TrendingUp,
  Box,
  UserRound,
  Leaf,
  MoreHorizontal,
  LogOut,
  X,
} from "lucide-react";

import {
  ResponsiveContainer,
  AreaChart,
  Area,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
} from "recharts";

// Sales chart data
const salesData = [
  { month: "জানু", sales: 20000 },
  { month: "ফেব্রু", sales: 35000 },
  { month: "মার্চ", sales: 35000 },
  { month: "এপ্রিল", sales: 48000 },
  { month: "মে", sales: 42000 },
  { month: "জুন", sales: 55000 },
  { month: "জুলাই", sales: 52000 },
  { month: "আগস্ট", sales: 65000 },
  { month: "সেপ্টে", sales: 63000 },
  { month: "অক্টো", sales: 76000 },
  { month: "নভে", sales: 71000 },
  { month: "ডিসে", sales: 85000 },
];

// Demo orders
const orders = [
  {
    id: "#PE1284",
    name: "মোঃ আরিফুল ইসলাম",
    amount: "৳ ২,৪৫০",
    payment: "ক্যাশ অন ডেলিভারি",
    status: "প্রক্রিয়াধীন",
  },
  {
    id: "#PE1283",
    name: "নুসরাত জাহান",
    amount: "৳ ১,৭৫০",
    payment: "বিকাশ",
    status: "নিশ্চিত",
  },
  {
    id: "#PE1282",
    name: "সাইফুল রহমান",
    amount: "৳ ৩,২০০",
    payment: "ক্যাশ অন ডেলিভারি",
    status: "পাঠানো হয়েছে",
  },
  {
    id: "#PE1281",
    name: "তানিয়া আক্তার",
    amount: "৳ ১,১০০",
    payment: "নগদ",
    status: "ডেলিভারি হয়েছে",
  },
];

// Best selling products (demo)
const bestProducts = [
  {
    name: "খির কাটারি চাল (৫ কেজি)",
    sold: "৪৮টি বিক্রি",
    percent: "82%",
    image: "🍚",
  },
  {
    name: "গাওয়া ঘি (৫০০ গ্রাম)",
    sold: "৩৬টি বিক্রি",
    percent: "68%",
    image: "🫙",
  },
  {
    name: "সরিষার তেল (১ লিটার)",
    sold: "২৮টি বিক্রি",
    percent: "55%",
    image: "🫒",
  },
];

// Sidebar menu
const menuItems = [
  { name: "ড্যাশবোর্ড", icon: LayoutDashboard },
  { name: "অর্ডারসমূহ", icon: ShoppingBag, count: "২৮" },
  { name: "পণ্য ব্যবস্থাপনা", icon: Package },
  { name: "ক্যাটাগরি ব্যবস্থাপনা", icon: Tags },
  { name: "গ্রাহকসমূহ", icon: Users },
  { name: "রিভিউসমূহ", icon: Star },
  { name: "স্টক / মজুদ", icon: Warehouse },
  { name: "কুপন ও অফার", icon: TicketPercent },
  { name: "ব্যানার ব্যবস্থাপনা", icon: Image },
  { name: "বিক্রয় প্রতিবেদন", icon: ChartNoAxesCombined },
  { name: "ওয়েবসাইট কনটেন্ট", icon: FileText },
  { name: "সেটিংস", icon: Settings },
];

// Dashboard stat card
function StatCard({ title, value, growth, icon: Icon, color }) {
  return (
    <div className="rounded-2xl border border-[#eee1c9] bg-[#fffdf8] p-4 shadow-sm transition hover:-translate-y-1 hover:shadow-md">
      <div className="flex items-center justify-between gap-2">
        <div>
          <p className="text-sm font-semibold text-[#665b47]">
            {title}
          </p>

          <h3 className="mt-2 text-2xl font-extrabold text-[#183d2a]">
            {value}
          </h3>

          {growth && (
            <p className="mt-2 flex items-center gap-1 text-xs font-bold text-green-700">
              <TrendingUp size={14} />
              {growth} এই মাসে
            </p>
          )}
        </div>

        <div
          className={`flex h-12 w-12 shrink-0 items-center justify-center rounded-full ${color}`}
        >
          <Icon size={24} />
        </div>
      </div>
    </div>
  );
}

// Main Admin Dashboard
export default function AdminDashboard() {
  const [activeMenu, setActiveMenu] = useState("ড্যাশবোর্ড");
  const [sidebarOpen, setSidebarOpen] = useState(false);

  const handleMenuClick = (menu) => {
    setActiveMenu(menu);
    setSidebarOpen(false);
  };

  const isProductPage = activeMenu === "পণ্য ব্যবস্থাপনা";

  return (
    <div className="min-h-screen bg-[#fff8eb] text-[#26352b]">

      {/* Mobile overlay */}
      {sidebarOpen && (
        <div
          className="fixed inset-0 z-40 bg-black/40 lg:hidden"
          onClick={() => setSidebarOpen(false)}
        />
      )}

      <div className="flex min-h-screen">

        {/* Sidebar */}
        <aside
          className={`fixed inset-y-0 left-0 z-50 flex w-[270px] flex-col bg-[#103d29] text-white transition-transform duration-300 lg:static lg:translate-x-0 ${
            sidebarOpen ? "translate-x-0" : "-translate-x-full"
          }`}
        >

          {/* Brand */}
          <div className="relative flex items-center justify-between border-b border-white/10 px-6 py-6">
            <div className="w-full text-center">
              <div className="mb-1 flex justify-center text-[#e6bd60]">
                <Leaf size={34} />
              </div>

              <h2 className="text-2xl font-black tracking-wider">
                PURE ENZA
              </h2>

              <p className="text-xs tracking-[5px] text-[#e9c66f]">
                MART
              </p>

              <span className="mt-4 inline-block rounded-md bg-[#d9ad4d] px-6 py-1 text-sm font-bold text-[#173a27]">
                প্রশাসনিক প্যানেল
              </span>
            </div>

            <button
              className="absolute right-4 top-4 lg:hidden"
              onClick={() => setSidebarOpen(false)}
            >
              <X size={22} />
            </button>
          </div>

          {/* Sidebar navigation */}
          <nav className="flex-1 space-y-1 overflow-y-auto px-3 py-5">
            {menuItems.map((item) => {
              const Icon = item.icon;
              const active = activeMenu === item.name;

              return (
                <button
                  key={item.name}
                  onClick={() => handleMenuClick(item.name)}
                  className={`flex w-full items-center justify-between rounded-xl px-4 py-3 text-left text-sm font-semibold transition ${
                    active
                      ? "bg-gradient-to-r from-[#f3d27c] to-[#d9a93e] text-[#173b29] shadow-md"
                      : "text-white/90 hover:bg-white/10"
                  }`}
                >
                  <span className="flex items-center gap-3">
                    <Icon size={19} />
                    {item.name}
                  </span>

                  {item.count && (
                    <span
                      className={`rounded-full px-2 py-0.5 text-xs ${
                        active
                          ? "bg-white/50"
                          : "bg-[#e7b94e] text-[#173b29]"
                      }`}
                    >
                      {item.count}
                    </span>
                  )}
                </button>
              );
            })}
          </nav>

          {/* Admin profile */}
          <div className="border-t border-white/10 p-5">
            <div className="flex items-center gap-3">
              <div className="flex h-10 w-10 items-center justify-center rounded-full bg-[#f1d48c] text-[#17432c]">
                <UserRound size={22} />
              </div>

              <div className="flex-1">
                <p className="text-sm font-bold">প্রশাসক</p>
                <p className="text-xs text-[#d9bd79]">
                  সুপার অ্যাডমিন
                </p>
              </div>

              <LogOut size={19} className="cursor-pointer text-white/80" />
            </div>
          </div>
        </aside>

        {/* Main area */}
        <main className="min-w-0 flex-1">

          {/* Topbar */}
          <header className="sticky top-0 z-30 flex h-[76px] items-center justify-between border-b border-[#eee2cd] bg-[#fffdf8]/95 px-4 backdrop-blur-md sm:px-7">
            <div className="flex items-center gap-3">
              <button
                className="rounded-lg p-2 hover:bg-[#f4ead8] lg:hidden"
                onClick={() => setSidebarOpen(true)}
              >
                <Menu size={23} />
              </button>

              <div>
                <h1 className="text-lg font-extrabold text-[#173e2b] sm:text-xl">
                  পিউর এনজা মার্ট
                </h1>

                <p className="hidden text-xs text-[#8b806c] sm:block">
                  প্রশাসনিক ব্যবস্থাপনা ব্যবস্থা
                </p>
              </div>
            </div>

            <div className="hidden w-full max-w-xs items-center gap-2 rounded-full border border-[#ead9b9] bg-white px-4 py-2 md:flex">
              <Search size={17} className="text-[#9a8b70]" />
              <input
                className="w-full bg-transparent text-sm outline-none"
                placeholder="পণ্য, অর্ডার বা গ্রাহক খুঁজুন..."
              />
            </div>

            <div className="flex items-center gap-3 sm:gap-5">
              <button className="relative rounded-full p-2 hover:bg-[#f4ead8]">
                <Bell size={21} />
                <span className="absolute right-1 top-1 h-2 w-2 rounded-full bg-red-500" />
              </button>

              <button className="flex items-center gap-2">
                <div className="flex h-9 w-9 items-center justify-center rounded-full bg-[#17442d] text-[#f4d47e]">
                  <UserRound size={20} />
                </div>

                <span className="hidden text-sm font-bold sm:block">
                  প্রশাসক
                </span>

                <ChevronDown size={15} />
              </button>
            </div>
          </header>

          {/* Page content */}
          {isProductPage ? (

            /* Product Management Page */
            <ProductManagement />

          ) : activeMenu === "ড্যাশবোর্ড" ? (

            /* Dashboard Page */
            <div className="space-y-6 p-4 pb-24 sm:p-6 lg:p-8">

              {/* Welcome */}
              <section className="flex flex-wrap items-center justify-between gap-4">
                <div>
                  <h2 className="text-2xl font-extrabold text-[#183d2a]">
                    সুপ্রভাত, প্রশাসক 👋
                  </h2>

                  <p className="mt-1 text-sm text-[#887b65]">
                    আজ আপনার ব্যবসার সার্বিক অবস্থা এক নজরে দেখুন।
                  </p>
                </div>

                <button className="flex items-center gap-2 rounded-xl border border-[#ead8b6] bg-white px-4 py-2.5 text-sm font-semibold shadow-sm">
                  <CalendarDays size={17} className="text-[#17442d]" />
                  ১ ডিসেম্বর – ৩১ ডিসেম্বর, ২০২৬
                  <ChevronDown size={15} />
                </button>
              </section>

              {/* Stats */}
              <section className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
                <StatCard
                  title="মোট বিক্রয়"
                  value="৳ ৮৫,৪৫০"
                  growth="+১২.৫%"
                  icon={ShoppingCart}
                  color="bg-[#e4f0df] text-[#27733c]"
                />

                <StatCard
                  title="মোট অর্ডার"
                  value="১২৮"
                  growth="+৮.২%"
                  icon={ShoppingBag}
                  color="bg-[#fff0d1] text-[#c18a18]"
                />

                <StatCard
                  title="মোট গ্রাহক"
                  value="৯৬"
                  growth="+৫.৬%"
                  icon={Users}
                  color="bg-[#e4f0df] text-[#27733c]"
                />

                <StatCard
                  title="মোট পণ্য"
                  value="৪৫"
                  icon={Box}
                  color="bg-[#fff0d1] text-[#c18a18]"
                />
              </section>

              {/* Sales chart and brand card */}
              <section className="grid grid-cols-1 gap-5 xl:grid-cols-[1.7fr_1fr]">
                <div className="rounded-2xl border border-[#eee1c9] bg-[#fffdf8] p-4 shadow-sm sm:p-5">
                  <div className="mb-5 flex flex-wrap items-center justify-between gap-2">
                    <div>
                      <h3 className="font-extrabold text-[#24432e]">
                        মাসিক বিক্রয়ের চিত্র
                      </h3>

                      <p className="mt-1 text-xs text-[#95866e]">
                        বছরজুড়ে বিক্রয়ের পরিসংখ্যান
                      </p>
                    </div>

                    <button className="rounded-lg border border-[#ead9b9] px-3 py-1.5 text-xs font-semibold">
                      এই বছর <ChevronDown className="ml-1 inline" size={13} />
                    </button>
                  </div>

                  <div className="h-[260px] w-full">
                    <ResponsiveContainer width="100%" height="100%">
                      <AreaChart
                        data={salesData}
                        margin={{ top: 10, right: 10, left: -15, bottom: 0 }}
                      >
                        <defs>
                          <linearGradient
                            id="salesGradient"
                            x1="0"
                            y1="0"
                            x2="0"
                            y2="1"
                          >
                            <stop
                              offset="0%"
                              stopColor="#32834a"
                              stopOpacity={0.28}
                            />
                            <stop
                              offset="100%"
                              stopColor="#32834a"
                              stopOpacity={0.02}
                            />
                          </linearGradient>
                        </defs>

                        <CartesianGrid
                          stroke="#eee7d9"
                          strokeDasharray="4 4"
                          vertical={false}
                        />

                        <XAxis
                          dataKey="month"
                          tick={{ fontSize: 11, fill: "#887b65" }}
                          axisLine={false}
                          tickLine={false}
                        />

                        <YAxis
                          tick={{ fontSize: 11, fill: "#887b65" }}
                          axisLine={false}
                          tickLine={false}
                        />

                        <Tooltip
                          formatter={(value) => [
                            `৳ ${Number(value).toLocaleString("bn-BD")}`,
                            "বিক্রয়",
                          ]}
                        />

                        <Area
                          type="monotone"
                          dataKey="sales"
                          stroke="#17663b"
                          strokeWidth={3}
                          fill="url(#salesGradient)"
                        />
                      </AreaChart>
                    </ResponsiveContainer>
                  </div>
                </div>

                <div className="flex min-h-[300px] flex-col justify-between overflow-hidden rounded-2xl border border-[#eee1c9] bg-gradient-to-br from-[#fffdf7] to-[#f8ebd1] p-5 shadow-sm">
                  <div>
                    <span className="rounded-full bg-[#e6f0df] px-3 py-1 text-xs font-bold text-[#24653a]">
                      পিউর এনজা ন্যাচারাল ফুডস
                    </span>

                    <h3 className="mt-4 text-xl font-extrabold text-[#24432e]">
                      প্রকৃতির বিশুদ্ধতা, আপনার প্রতিদিনের খাবারে
                    </h3>

                    <p className="mt-2 text-sm leading-6 text-[#81745d]">
                      বিশুদ্ধ চাল, ঘি, তেল ও প্রাকৃতিক খাবারের বিশ্বস্ত ঠিকানা।
                    </p>
                  </div>

                  <div className="mt-5 flex items-end justify-center gap-3 text-6xl">
                    <span>🌾</span>
                    <span>🫒</span>
                    <span>🍯</span>
                  </div>
                </div>
              </section>

              {/* Orders and best sellers */}
              <section className="grid grid-cols-1 gap-5 xl:grid-cols-[1.7fr_1fr]">
                <div className="overflow-hidden rounded-2xl border border-[#eee1c9] bg-[#fffdf8] shadow-sm">
                  <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[#f0e7d7] p-4 sm:p-5">
                    <h3 className="font-extrabold text-[#24432e]">
                      সাম্প্রতিক অর্ডারসমূহ
                    </h3>

                    <button
                      onClick={() => handleMenuClick("অর্ডারসমূহ")}
                      className="text-sm font-bold text-[#a97920] hover:underline"
                    >
                      সব অর্ডার দেখুন →
                    </button>
                  </div>

                  <div className="overflow-x-auto">
                    <table className="w-full min-w-[680px] text-left text-sm">
                      <thead className="bg-[#f8efde] text-xs text-[#6d604a]">
                        <tr>
                          <th className="px-4 py-3">অর্ডার নং</th>
                          <th className="px-4 py-3">গ্রাহকের নাম</th>
                          <th className="px-4 py-3">মোট মূল্য</th>
                          <th className="px-4 py-3">পেমেন্ট</th>
                          <th className="px-4 py-3">অবস্থা</th>
                        </tr>
                      </thead>

                      <tbody>
                        {orders.map((order) => (
                          <tr
                            key={order.id}
                            className="border-b border-[#f2eadc] last:border-0 hover:bg-[#fffaf0]"
                          >
                            <td className="px-4 py-4 font-bold text-[#226039]">
                              {order.id}
                            </td>

                            <td className="whitespace-nowrap px-4 py-4">
                              {order.name}
                            </td>

                            <td className="whitespace-nowrap px-4 py-4 font-bold">
                              {order.amount}
                            </td>

                            <td className="whitespace-nowrap px-4 py-4 text-xs">
                              {order.payment}
                            </td>

                            <td className="whitespace-nowrap px-4 py-4">
                              <span
                                className={`rounded-full px-2.5 py-1 text-xs font-bold ${
                                  order.status === "ডেলিভারি হয়েছে"
                                    ? "bg-green-100 text-green-700"
                                    : order.status === "প্রক্রিয়াধীন"
                                    ? "bg-purple-100 text-purple-700"
                                    : order.status === "নিশ্চিত"
                                    ? "bg-blue-100 text-blue-700"
                                    : "bg-amber-100 text-amber-800"
                                }`}
                              >
                                {order.status}
                              </span>
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                </div>

                <div className="rounded-2xl border border-[#eee1c9] bg-[#fffdf8] p-4 shadow-sm sm:p-5">
                  <div className="mb-5 flex items-center justify-between">
                    <h3 className="font-extrabold text-[#24432e]">
                      সর্বাধিক বিক্রিত পণ্য
                    </h3>

                    <MoreHorizontal
                      size={20}
                      className="text-[#887b65]"
                    />
                  </div>

                  <div className="space-y-5">
                    {bestProducts.map((product) => (
                      <div
                        key={product.name}
                        className="flex items-center gap-3"
                      >
                        <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-[#f8efde] text-3xl">
                          {product.image}
                        </div>

                        <div className="min-w-0 flex-1">
                          <div className="flex flex-wrap justify-between gap-1">
                            <p className="text-sm font-bold text-[#344332]">
                              {product.name}
                            </p>

                            <span className="text-xs text-[#8a7d67]">
                              {product.sold}
                            </span>
                          </div>

                          <div className="mt-2 h-2 overflow-hidden rounded-full bg-[#f0e5d0]">
                            <div
                              className="h-full rounded-full bg-[#26733d]"
                              style={{ width: product.percent }}
                            />
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </section>

              <footer className="pb-3 text-center text-xs text-[#998b72]">
                © ২০২৬ পিউর এনজা মার্ট। সর্বস্বত্ব সংরক্ষিত।
              </footer>
            </div>

          ) : (

            /* Other menu placeholder */
            <div className="flex min-h-[65vh] flex-col items-center justify-center p-6 text-center">
              <div className="mb-4 flex h-20 w-20 items-center justify-center rounded-full bg-[#e6f0df] text-[#176239]">
                <Settings size={36} />
              </div>

              <h2 className="text-2xl font-extrabold text-[#183d2a]">
                {activeMenu}
              </h2>

              <p className="mt-2 max-w-md text-sm text-[#887b65]">
                এই বিভাগটি এখনো তৈরি করা হয়নি। পরবর্তী ধাপে এই ফিচারটি চালু করা হবে।
              </p>

              <button
                onClick={() => handleMenuClick("ড্যাশবোর্ড")}
                className="mt-6 rounded-xl bg-[#103d29] px-6 py-3 text-sm font-bold text-white hover:bg-[#18583b]"
              >
                ড্যাশবোর্ডে ফিরে যান
              </button>
            </div>
          )}

        </main>
      </div>

      {/* Mobile bottom navigation */}
      <nav className="fixed bottom-0 left-0 right-0 z-30 grid grid-cols-5 border-t border-[#eadfc9] bg-[#fffdf8] px-2 py-2 shadow-[0_-5px_20px_rgba(0,0,0,0.06)] lg:hidden">
        {[
          { name: "ড্যাশবোর্ড", icon: LayoutDashboard, target: "ড্যাশবোর্ড" },
          { name: "অর্ডার", icon: ShoppingBag, target: "অর্ডারসমূহ" },
          { name: "পণ্য", icon: Package, target: "পণ্য ব্যবস্থাপনা" },
          { name: "রিপোর্ট", icon: ChartNoAxesCombined, target: "বিক্রয় প্রতিবেদন" },
          { name: "আরও", icon: MoreHorizontal, target: "সেটিংস" },
        ].map((item) => {
          const Icon = item.icon;
          const active = activeMenu === item.target;

          return (
            <button
              key={item.name}
              onClick={() => handleMenuClick(item.target)}
              className={`flex flex-col items-center gap-1 text-[10px] font-semibold ${
                active ? "text-[#176239]" : "text-[#827761]"
              }`}
            >
              <Icon size={20} />
              {item.name}
            </button>
          );
        })}
      </nav>
    </div>
  );
}
