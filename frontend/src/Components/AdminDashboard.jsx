
import { useEffect, useState } from "react";
import { motion } from "framer-motion";

import {
  CalendarDays,
  Users,
  ShoppingBag,
  Wallet,
  TrendingUp,
  ArrowRight,
  Clock3,
  Star,
  Zap,
  ChartNoAxesCombined,
  ChevronDown,
//   MapPin,
  MoreHorizontal,
//   CheckCircle2,
//   CircleAlert,
} from "lucide-react";
import { getAdminDashboard } from "../api/admin";

// ==========================================
// DASHBOARD DATA
// ==========================================

const stats = [
  {
    title: "Total Bookings",
    value: "1,245",
    growth: "+12.5%",
    icon: CalendarDays,
    color: "orange",
    chart: "M0 45 L18 28 L30 34 L48 12 L63 22 L80 7 L100 0",
  },
  {
    title: "Total Vendors",
    value: "532",
    growth: "+8.2%",
    icon: Users,
    color: "blue",
    chart: "M0 48 L17 30 L30 36 L48 15 L63 23 L80 8 L100 0",
  },
  {
    title: "Total Bookings",
    value: "2,342",
    growth: "+16.7%",
    icon: ShoppingBag,
    color: "orange",
    chart: "M0 45 L18 28 L30 34 L48 12 L63 22 L80 7 L100 0",
  },
  {
    title: "Total Revenue",
    value: "₦4,560,000",
    growth: "+18.2%",
    icon: Wallet,
    color: "blue",
    chart: "M0 48 L17 30 L30 36 L48 15 L63 23 L80 8 L100 0",
  },
];

const activities = [
  {
    title: "New vendor registered",
    description: "Emeka's Photography",
    time: "2 mins ago",
    icon: Users,
    color: "blue",
  },
  {
    title: "New booking",
    description: "Zainab's Fashion Hub",
    time: "10 mins ago",
    icon: CalendarDays,
    color: "orange",
  },
  {
    title: "Payment received",
    description: "₦72,000 from Chisom R.",
    time: "25 mins ago",
    icon: Wallet,
    color: "blue",
  },
  {
    title: "Review posted",
    description: "5 stars by Daniel Tunde",
    time: "1 hour ago",
    icon: Star,
    color: "orange",
  },
];

const categories = [
  { name: "Fashion Designers", percentage: 38, color: "#ff790e" },
  { name: "Caterers", percentage: 28, color: "#17466f" },
  { name: "Photographers", percentage: 20, color: "#ffc18c" },
  { name: "Decorators", percentage: 8, color: "#405b7c" },
  { name: "Others", percentage: 6, color: "#dce0e5" },
];

const bookings = [
  {
    name: "Zainab's Fashion Hub",
    service: "Fashion Designer & Tailor",
    date: "May 28, 2025",
    time: "10:00 AM",
    status: "Confirmed",
    image:
      "https://images.unsplash.com/photo-1483985988355-763728e1935b?w=120",
  },
  {
    name: "Tolu Events & Decor",
    service: "Event Photographer",
    date: "May 30, 2025",
    time: "2:00 PM",
    status: "Pending",
    image:
      "https://images.unsplash.com/photo-1516035069371-29a1b244cc32?w=120",
  },
  {
    name: "Emeka's Photography",
    service: "Photographer",
    date: "May 30, 2025",
    time: "4:00 PM",
    status: "Confirmed",
    image:
      "https://images.unsplash.com/photo-1492691527719-9d1e07e534b4?w=120",
  },
];

const vendors = [
  {
    name: "Zainab's Fashion Hub",
    rating: "4.8",
    reviews: "124 reviews",
    growth: "+22%",
    image:
      "https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=120",
  },
  {
    name: "Tolu Events & Decor",
    rating: "4.7",
    reviews: "98 reviews",
    growth: "+18%",
    image:
      "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=120",
  },
  {
    name: "Emeka's Photography",
    rating: "4.8",
    reviews: "87 reviews",
    growth: "+25%",
    image:
      "https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?w=120",
  },
];

const weeklyActivity = [
  { day: "May 22", value: 180 },
  { day: "May 23", value: 140 },
  { day: "May 24", value: 205 },
  { day: "May 25", value: 255 },
  { day: "May 26", value: 220 },
  { day: "May 27", value: 180 },
  { day: "May 28", value: 220 },
];

// ==========================================
// ANIMATION VARIANTS
// ==========================================

const containerVariants = {
  hidden: {},
  visible: {
    transition: {
      staggerChildren: 0.08,
    },
  },
};

const itemVariants = {
  hidden: {
    opacity: 0,
    y: 20,
  },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.45,
      ease: "easeOut",
    },
  },
};

// ==========================================
// REUSABLE SECTION HEADING
// ==========================================

const SectionHeading = ({ icon: Icon, title, action = "View all" }) => {
  return (
    <div className="mb-5 flex items-center justify-between gap-3">
      <div className="flex min-w-0 items-center gap-2.5">
        <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-orange-50 text-orange-500">
          <Icon size={19} />
        </div>

        <h2 className="truncate text-sm font-extrabold tracking-tight text-[#102b50] sm:text-base">
          {title}
        </h2>
      </div>

      {action && (
        <button
          type="button"
          className="flex shrink-0 items-center gap-1 text-xs font-bold text-orange-500 transition hover:text-orange-700"
        >
          {action}
          <ArrowRight size={15} />
        </button>
      )}
    </div>
  );
};

// ==========================================
// STATISTICS CARD
// ==========================================

const StatCard = ({ item }) => {
  const Icon = item.icon;

  return (
    <motion.div
      variants={itemVariants}
      whileHover={{ y: -5 }}
      transition={{ duration: 0.2 }}
      className="relative flex min-h-[125px] items-center gap-3 overflow-hidden rounded-2xl border border-orange-100/80 bg-white p-4 shadow-sm transition-shadow hover:shadow-lg hover:shadow-orange-100/50 sm:gap-4 sm:p-5"
    >
      <div
        className={`relative z-10 flex h-12 w-12 shrink-0 items-center justify-center rounded-full text-white sm:h-14 sm:w-14 ${
          item.color === "orange"
            ? "bg-gradient-to-br from-orange-400 to-orange-600"
            : "bg-gradient-to-br from-[#164c79] to-[#092b4d]"
        }`}
      >
        <Icon size={23} />
      </div>

      <div className="relative z-10 min-w-0">
        <p className="text-xs font-semibold text-gray-600">
          {item.title}
        </p>

        <h3 className="mt-1 truncate text-xl font-extrabold tracking-tight text-[#102b50] sm:text-2xl">
          {item.value}
        </h3>

        <p className="mt-1 flex items-center gap-1 text-xs font-bold text-green-600">
          <TrendingUp size={14} />
          {item.growth}
        </p>
      </div>

      <svg
        viewBox="0 0 100 55"
        className="absolute bottom-3 right-2 h-12 w-[28%] opacity-80"
        preserveAspectRatio="none"
      >
        <path
          d={item.chart}
          fill="none"
          stroke={item.color === "orange" ? "#ff790e" : "#174c80"}
          strokeWidth="2.5"
          strokeLinecap="round"
        />
      </svg>
    </motion.div>
  );
};

// ==========================================
// BOOKINGS OVERVIEW
// ==========================================

const BookingsOverview = () => {
  const [period, setPeriod] = useState("This Month");

  const values = [
    45, 155, 137, 235, 185, 232,
    194, 296, 244, 292, 210, 334,
  ];

  const points = values
    .map((value, index) => `${25 + index * 61},${390 - value}`)
    .join(" ");

  return (
    <motion.section
      variants={itemVariants}
      className="rounded-2xl border border-orange-100 bg-white p-4 shadow-sm sm:p-5"
    >
      <div className="mb-5 flex flex-wrap items-center justify-between gap-3">
        <div className="flex items-center gap-2.5">
          <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-orange-50 text-orange-500">
            <ChartNoAxesCombined size={19} />
          </div>

          <h2 className="text-sm font-extrabold text-[#102b50] sm:text-base">
            Bookings Overview
          </h2>
        </div>

        <label className="flex items-center gap-2 rounded-full border border-gray-100 px-3 py-2 text-xs font-bold text-[#102b50] shadow-sm">
          <select
            value={period}
            onChange={(e) => setPeriod(e.target.value)}
            className="max-w-[105px] cursor-pointer appearance-none bg-transparent outline-none"
          >
            <option>This Month</option>
            <option>Last Month</option>
            <option>This Year</option>
          </select>

          <ChevronDown size={15} />
        </label>
      </div>

      <div className="relative h-[220px] w-full pl-8 sm:h-[235px]">
        <div className="absolute bottom-6 left-0 top-0 flex flex-col justify-between text-[10px] font-bold text-[#183354] sm:text-xs">
          <span>400</span>
          <span>300</span>
          <span>200</span>
          <span>100</span>
          <span>0</span>
        </div>

        <svg
          viewBox="0 0 720 430"
          preserveAspectRatio="none"
          className="h-full w-full overflow-visible"
        >
          <defs>
            <linearGradient
              id="orangeArea"
              x1="0"
              x2="0"
              y1="0"
              y2="1"
            >
              <stop offset="0%" stopColor="#ff790e" stopOpacity=".28" />
              <stop offset="100%" stopColor="#ff790e" stopOpacity="0" />
            </linearGradient>
          </defs>

          {[35, 120, 205, 290, 375].map((y) => (
            <line
              key={y}
              x1="20"
              x2="700"
              y1={y}
              y2={y}
              stroke="#e9edf1"
              strokeWidth="1"
            />
          ))}

          {[25, 149, 273, 397, 521, 645].map((x) => (
            <line
              key={x}
              x1={x}
              x2={x}
              y1="35"
              y2="375"
              stroke="#e9edf1"
              strokeWidth="1"
            />
          ))}

          <polygon
            points={`${points} 696,375 25,375`}
            fill="url(#orangeArea)"
          />

          <polyline
            points={points}
            fill="none"
            stroke="#ff7209"
            strokeWidth="4"
            strokeLinecap="round"
            strokeLinejoin="round"
          />

          {values.map((value, index) => (
            <circle
              key={index}
              cx={25 + index * 61}
              cy={390 - value}
              r="6"
              fill="white"
              stroke="#ff7209"
              strokeWidth="4"
            />
          ))}
        </svg>
      </div>

      <div className="mt-2 flex justify-between pl-8 pr-2 text-[10px] font-bold text-[#183354] sm:text-xs">
        {[1, 5, 10, 15, 20, 25, 30].map((day) => (
          <span key={day}>{day}</span>
        ))}
      </div>

      <div className="mt-3 flex justify-end">
        <span className="rounded-full bg-orange-50 px-3 py-2 text-xs font-bold text-[#102b50]">
          <span className="mr-2 inline-block h-2.5 w-2.5 rounded-full bg-orange-500" />
          342 Bookings
        </span>
      </div>
    </motion.section>
  );
};

// ==========================================
// RECENT ACTIVITIES
// ==========================================

const RecentActivities = () => {
  return (
    <motion.section
      variants={itemVariants}
      className="rounded-2xl border border-orange-100 bg-white p-4 shadow-sm sm:p-5"
    >
      <SectionHeading
        icon={Zap}
        title="Recent Activities"
      />

      <div className="space-y-1">
        {activities.map((activity, index) => {
          const Icon = activity.icon;

          return (
            <motion.div
              key={activity.title}
              initial={{ opacity: 0, x: 15 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: index * 0.1 }}
              className="flex items-center gap-3 border-b border-gray-100 py-3 last:border-0"
            >
              <div
                className={`flex h-11 w-11 shrink-0 items-center justify-center rounded-full ${
                  activity.color === "orange"
                    ? "bg-orange-50 text-orange-500"
                    : "bg-blue-50 text-[#17466f]"
                }`}
              >
                <Icon size={21} />
              </div>

              <div className="min-w-0 flex-1">
                <h4 className="truncate text-xs font-bold text-[#102b50]">
                  {activity.title}
                </h4>

                <p className="mt-1 truncate text-xs text-gray-500">
                  {activity.description}
                </p>
              </div>

              <span className="shrink-0 text-[10px] text-gray-500">
                {activity.time}
              </span>
            </motion.div>
          );
        })}
      </div>
    </motion.section>
  );
};

// ==========================================
// TOP CATEGORIES
// ==========================================

const TopCategories = () => {
  const gradient = categories.reduce(
    (result, category, index) => {
      const previous = index === 0
        ? 0
        : categories
            .slice(0, index)
            .reduce((sum, item) => sum + item.percentage, 0);

      const next = previous + category.percentage;

      result.push(
        `${category.color} ${previous}% ${next}%`
      );

      return result;
    },
    []
  );

  return (
    <motion.section
      variants={itemVariants}
      className="rounded-2xl border border-orange-100 bg-white p-4 shadow-sm sm:p-5"
    >
      <SectionHeading
        icon={ShoppingBag}
        title="Top Categories"
      />

      <div className="flex flex-col items-center justify-between gap-6 py-3 sm:flex-row">
        <div
          className="relative flex h-44 w-44 shrink-0 items-center justify-center rounded-full"
          style={{
            background: `conic-gradient(${gradient.join(", ")})`,
          }}
        >
          <div className="flex h-[58%] w-[58%] flex-col items-center justify-center rounded-full bg-white">
            <h3 className="text-2xl font-extrabold text-[#102b50]">
              2,342
            </h3>

            <span className="text-xs font-semibold text-[#102b50]">
              Bookings
            </span>
          </div>
        </div>

        <div className="w-full flex-1 space-y-4">
          {categories.map((category) => (
            <div
              key={category.name}
              className="flex items-center gap-2"
            >
              <span
                className="h-3 w-3 shrink-0 rounded-full"
                style={{ backgroundColor: category.color }}
              />

              <span className="flex-1 text-[11px] font-semibold text-[#183354]">
                {category.name}
              </span>

              <span className="text-xs font-bold text-[#102b50]">
                {category.percentage}%
              </span>
            </div>
          ))}
        </div>
      </div>
    </motion.section>
  );
};

// ==========================================
// RECENT BOOKINGS
// ==========================================

const RecentBookings = () => {
  return (
    <motion.section
      variants={itemVariants}
      className="min-w-0 rounded-2xl border border-orange-100 bg-white p-4 shadow-sm sm:p-5"
    >
      <SectionHeading
        icon={CalendarDays}
        title="Recent Bookings"
      />

      <div className="space-y-1">
        {bookings.map((booking, index) => (
          <motion.div
            key={booking.name}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: index * 0.1 }}
            className="flex flex-wrap items-center gap-3 border-b border-gray-100 py-3 last:border-0"
          >
            <img
              src={booking.image}
              alt={booking.name}
              className="h-12 w-12 shrink-0 rounded-xl object-cover"
            />

            <div className="min-w-[130px] flex-1">
              <h4 className="truncate text-xs font-bold text-[#102b50]">
                {booking.name}
              </h4>

              <p className="mt-1 truncate text-[11px] text-gray-500">
                {booking.service}
              </p>
            </div>

            <div className="flex items-center gap-1 text-[10px] text-[#183354]">
              <CalendarDays size={13} />
              {booking.date}
            </div>

            <div className="flex items-center gap-1 text-[10px] text-[#183354]">
              <Clock3 size={13} />
              {booking.time}
            </div>

            <span
              className={`rounded-full px-3 py-1.5 text-[10px] font-bold ${
                booking.status === "Confirmed"
                  ? "bg-green-100 text-green-700"
                  : "bg-orange-100 text-orange-600"
              }`}
            >
              {booking.status}
            </span>

            <button
              type="button"
              aria-label={`More options for ${booking.name}`}
              className="rounded-lg p-1 text-gray-400 transition hover:bg-orange-50 hover:text-orange-500"
            >
              <MoreHorizontal size={18} />
            </button>
          </motion.div>
        ))}
      </div>
    </motion.section>
  );
};

// ==========================================
// TOP PERFORMING VENDORS
// ==========================================

const TopVendors = () => {
  return (
    <motion.section
      variants={itemVariants}
      className="rounded-2xl border border-orange-100 bg-white p-4 shadow-sm sm:p-5"
    >
      <SectionHeading
        icon={Star}
        title="Top Performing Vendors"
      />

      <div className="space-y-1">
        {vendors.map((vendor) => (
          <motion.div
            key={vendor.name}
            whileHover={{ x: 4 }}
            className="flex items-center gap-3 border-b border-gray-100 py-3 last:border-0"
          >
            <img
              src={vendor.image}
              alt={vendor.name}
              className="h-12 w-12 shrink-0 rounded-full object-cover"
            />

            <div className="min-w-0 flex-1">
              <h4 className="truncate text-xs font-bold text-[#102b50]">
                {vendor.name}
              </h4>

              <p className="mt-1 flex items-center gap-1 text-xs text-orange-500">
                <Star size={13} fill="currentColor" />

                <b>{vendor.rating}</b>

                <span className="truncate text-gray-500">
                  ({vendor.reviews})
                </span>
              </p>
            </div>

            <span className="flex shrink-0 items-center gap-1 rounded-full bg-orange-50 px-2 py-2 text-[10px] font-bold text-orange-600">
              <TrendingUp size={12} />
              {vendor.growth}
            </span>
          </motion.div>
        ))}
      </div>
    </motion.section>
  );
};

// ==========================================
// ACTIVITY CHART
// ==========================================

const ActivityChart = () => {
  const [period, setPeriod] = useState("Last 7 days");

  return (
    <motion.section
      variants={itemVariants}
      className="rounded-2xl border border-orange-100 bg-white p-4 shadow-sm sm:p-5"
    >
      <div className="mb-6 flex flex-wrap items-center justify-between gap-2">
        <div className="flex items-center gap-2">
          <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-orange-50 text-orange-500">
            <ChartNoAxesCombined size={19} />
          </div>

          <h2 className="text-sm font-extrabold text-[#102b50]">
            Activity Chart
          </h2>
        </div>

        <label className="flex items-center gap-1 rounded-full border border-gray-100 px-2 py-2 text-[10px] font-bold text-[#102b50]">
          <select
            value={period}
            onChange={(e) => setPeriod(e.target.value)}
            className="max-w-[95px] appearance-none bg-transparent outline-none"
          >
            <option>Last 7 days</option>
            <option>Last 30 days</option>
          </select>

          <ChevronDown size={14} />
        </label>
      </div>

      <div className="flex h-[165px] gap-3">
        <div className="flex flex-col justify-between pb-7 text-[10px] font-bold text-[#183354]">
          <span>300</span>
          <span>200</span>
          <span>100</span>
          <span>0</span>
        </div>

        <div className="relative flex flex-1 items-end justify-around gap-2">
          <div className="pointer-events-none absolute inset-0 bottom-7 flex flex-col justify-between">
            {[1, 2, 3, 4].map((item) => (
              <div
                key={item}
                className="border-t border-gray-100"
              />
            ))}
          </div>

          {weeklyActivity.map((item, index) => (
            <div
              key={item.day}
              className="relative z-10 flex h-full flex-1 flex-col items-center justify-end gap-2"
            >
              <motion.div
                initial={{ height: 0 }}
                animate={{
                  height: `${(item.value / 300) * 80}%`,
                }}
                transition={{
                  duration: 0.7,
                  delay: index * 0.08,
                  ease: "easeOut",
                }}
                className="w-full max-w-[28px] rounded-t-md bg-gradient-to-b from-orange-500 to-orange-200"
              />

              <span className="whitespace-nowrap text-[9px] font-bold text-[#183354]">
                {item.day}
              </span>
            </div>
          ))}
        </div>
      </div>
    </motion.section>
  );
};

// ==========================================
// MAIN ADMIN DASHBOARD
// ==========================================

const AdminDashboard = () => {
  const [dateRange, setDateRange] = useState("Last 7 days");
  const [summary, setSummary] = useState(null);
  const [summaryError, setSummaryError] = useState("");

  useEffect(() => {
    getAdminDashboard().then(setSummary).catch((error) => setSummaryError(error.message));
  }, []);

  const liveStats = summary
    ? [
      { ...stats[0], title: "Service Requests", value: String(summary.totalRequests) },
      { ...stats[1], title: "Total Artisans", value: String(summary.totalArtisans) },
      { ...stats[2], title: "Total Users", value: String(summary.totalUsers) },
      { ...stats[3], title: "Pending Requests", value: String(summary.pendingRequests) },
    ]
    : stats;

  return (
    <div className="min-h-screen bg-[#fff8f2]">

      <main className="mx-auto max-w-[1800px] space-y-5 p-4 sm:p-6 lg:p-7">

        {/* PAGE HEADER */}
        <motion.div
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end"
        >
          <div>
            <h1 className="text-2xl font-extrabold tracking-tight text-[#102b50] sm:text-3xl">
              Dashboard Overview
            </h1>

            <p className="mt-1 text-sm text-[#526a87] sm:text-base">
              Welcome back, Admin! 👋
            </p>
          </div>

          <label className="flex w-fit items-center gap-3 rounded-full border border-orange-100 bg-white px-4 py-3 shadow-sm">
            <CalendarDays size={19} className="text-[#102b50]" />

            <select
              value={dateRange}
              onChange={(e) => setDateRange(e.target.value)}
              className="cursor-pointer appearance-none bg-transparent text-xs font-bold text-[#102b50] outline-none"
            >
              <option>Last 7 days</option>
              <option>Last 30 days</option>
              <option>Last 90 days</option>
              <option>This year</option>
            </select>

            <ChevronDown size={16} />
          </label>
        </motion.div>

        {summaryError && (
          <p className="rounded-xl bg-red-50 px-4 py-3 text-sm text-red-700">
            {summaryError}
          </p>
        )}

        {/* STATISTICS CARDS */}
        <motion.section
          variants={containerVariants}
          initial="hidden"
          animate="visible"
          className="grid grid-cols-1 gap-3 sm:grid-cols-2 xl:grid-cols-4"
        >
          {liveStats.map((item, index) => (
            <StatCard
              key={`${item.title}-${index}`}
              item={item}
            />
          ))}
        </motion.section>

        {/* FIRST DASHBOARD ROW */}
        <motion.section
          variants={containerVariants}
          initial="hidden"
          animate="visible"
          className="grid grid-cols-1 gap-4 xl:grid-cols-[1.45fr_1.1fr_1fr]"
        >
          <BookingsOverview />

          <RecentActivities />

          <TopCategories />
        </motion.section>

        {/* SECOND DASHBOARD ROW */}
        <motion.section
          variants={containerVariants}
          initial="hidden"
          animate="visible"
          className="grid grid-cols-1 gap-4 xl:grid-cols-[1.45fr_1.05fr_1fr]"
        >
          <RecentBookings />

          <TopVendors />

          <ActivityChart />
        </motion.section>

        {/* FOOTER */}
        <footer className="flex flex-col items-center justify-between gap-2 border-t border-orange-100 py-5 text-xs text-gray-400 sm:flex-row">
          <p>
            © {new Date().getFullYear()} <span className="text-orange-500">CRAFTINET</span>. All rights reserved.
          </p>

          <p>Admin Dashboard</p>
        </footer>

      </main>
    </div>
  );
};

export default AdminDashboard;
