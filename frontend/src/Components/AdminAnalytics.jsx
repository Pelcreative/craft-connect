
import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  Users,
  Store,
  CalendarDays,
  Wallet,
  TrendingUp,
  BarChart3,
  PieChart,
  Trophy,
  Zap,
  ArrowRight,
  ChevronDown,
  Search,
  Camera,
  Utensils,
  Flower2,
  Star,
  Shirt,
  CreditCard,
  Sparkles,
  CalendarCheck,
  X,
} from "lucide-react";

// ==========================================
// ANIMATION SETTINGS
// ==========================================

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.08,
    },
  },
};

const itemVariants = {
  hidden: { opacity: 0, y: 20 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.45 },
  },
};

// ==========================================
// DASHBOARD DATA
// ==========================================

const stats = [
  {
    title: "Total Users",
    value: "12,480",
    growth: "+14.2%",
    icon: Users,
    color: "#ff7900",
    bg: "#fff0e2",
    points: "0,43 15,29 28,35 43,17 58,24 73,10 88,18 105,3",
  },
  {
    title: "Total Vendors",
    value: "2,340",
    growth: "+12.8%",
    icon: Store,
    color: "#07386b",
    bg: "#eaf2fa",
    points: "0,43 15,32 28,37 43,20 58,25 73,10 88,18 105,3",
  },
  {
    title: "Total Bookings",
    value: "8,920",
    growth: "+16.5%",
    icon: CalendarDays,
    color: "#ff7900",
    bg: "#fff0e2",
    points: "0,43 15,27 28,33 43,17 58,23 73,8 88,17 105,3",
  },
  {
    title: "Total Revenue",
    value: "₦4,860,000",
    growth: "+18.3%",
    icon: Wallet,
    color: "#07386b",
    bg: "#eaf2fa",
    points: "0,43 15,31 28,37 43,20 58,25 73,9 88,17 105,3",
  },
];

const services = [
  {
    name: "Fashion Design Services",
    amount: "₦1,250,000",
    growth: "+25%",
    icon: Shirt,
    color: "#e93454",
  },
  {
    name: "Event Catering",
    amount: "₦980,000",
    growth: "+18%",
    icon: Utensils,
    color: "#ff7900",
  },
  {
    name: "Photography Services",
    amount: "₦870,000",
    growth: "+16%",
    icon: Camera,
    color: "#222222",
  },
  {
    name: "Event Decoration",
    amount: "₦720,000",
    growth: "+12%",
    icon: Flower2,
    color: "#e58b13",
  },
  {
    name: "Makeup Services",
    amount: "₦540,000",
    growth: "+10%",
    icon: Sparkles,
    color: "#a35a36",
  },
];

const categories = [
  { name: "Fashion Design", percent: 34, color: "#ff7900" },
  { name: "Catering", percent: 26, color: "#07386b" },
  { name: "Photography", percent: 20, color: "#ffc18e" },
  { name: "Decorations", percent: 12, color: "#50688e" },
  { name: "Others", percent: 8, color: "#e5e8eb" },
];

const insights = [
  {
    title: "Bookings increased by 16.5%",
    description: "Compared to last month",
    icon: BarChart3,
    color: "#ff7900",
    bg: "#fff1e3",
  },
  {
    title: "Revenue grew by 18.3%",
    description: "Reaching ₦4.86M this month",
    icon: CreditCard,
    color: "#0875d1",
    bg: "#eaf5ff",
  },
  {
    title: "New users are up by 14.2%",
    description: "With 1,743 new signups",
    icon: Users,
    color: "#ff7900",
    bg: "#fff1e3",
  },
  {
    title: "Top category: Fashion Design",
    description: "34% of total revenue",
    icon: Star,
    color: "#ff7900",
    bg: "#fff1e3",
  },
];

const chartData = {
  Bookings: {
    current: [2.4, 3.3, 4.3, 5.2, 4.8, 6.2, 5.6, 7.0, 5.9, 6.3, 7.1, 7.0, 8.2],
    previous: [0.9, 2.2, 2.6, 3.2, 3.0, 3.9, 4.0, 4.8, 4.1, 5.0, 5.1, 5.4, 5.9],
    total: "8,920",
    unit: "Bookings",
  },
  Revenue: {
    current: [1.5, 2.8, 3.4, 4.0, 3.8, 4.9, 4.6, 5.8, 5.1, 6.3, 6.0, 7.3, 8.1],
    previous: [0.8, 1.6, 2.2, 2.5, 2.7, 3.1, 3.4, 4.0, 3.8, 4.3, 4.5, 5.0, 5.4],
    total: "₦4.86M",
    unit: "Revenue",
  },
  Users: {
    current: [1.2, 2.0, 2.7, 3.1, 3.9, 4.2, 4.9, 5.4, 5.8, 6.4, 7.0, 7.4, 8.0],
    previous: [0.6, 1.1, 1.8, 2.2, 2.5, 3.0, 3.2, 3.7, 4.0, 4.5, 4.9, 5.3, 5.8],
    total: "12,480",
    unit: "Users",
  },
};

const performanceData = [
  { day: "Mon", current: 4.8, previous: 3.7 },
  { day: "Tue", current: 5.3, previous: 4.3 },
  { day: "Wed", current: 5.7, previous: 4.6 },
  { day: "Thu", current: 6.3, previous: 5.5 },
  { day: "Fri", current: 6.8, previous: 6.2 },
  { day: "Sat", current: 7.2, previous: 6.5 },
  { day: "Sun", current: 7.8, previous: 7.0 },
];

// ==========================================
// REUSABLE COMPONENTS
// ==========================================

// Small animated line chart
const MiniChart = ({ points, color }) => (
  <svg
    viewBox="0 0 110 50"
    style={{ width: "100%", height: 52, overflow: "visible" }}
  >
    <defs>
      <linearGradient id={`gradient-${color.replace("#", "")}`} x1="0" y1="0" x2="0" y2="1">
        <stop offset="0%" stopColor={color} stopOpacity="0.2" />
        <stop offset="100%" stopColor={color} stopOpacity="0" />
      </linearGradient>
    </defs>

    <polyline
      points={`0,50 ${points} 105,50`}
      fill={`url(#gradient-${color.replace("#", "")})`}
      stroke="none"
    />

    <motion.polyline
      points={points}
      fill="none"
      stroke={color}
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      initial={{ pathLength: 0 }}
      animate={{ pathLength: 1 }}
      transition={{ duration: 1.4 }}
    />

    <circle cx="105" cy="3" r="3" fill={color} />
  </svg>
);

// Analytics stat card
const StatCard = ({ item }) => {
  const Icon = item.icon;

  return (
    <motion.div
      variants={itemVariants}
      whileHover={{ y: -5, boxShadow: "0 12px 30px rgba(8,42,85,0.09)" }}
      style={{
        ...styles.statCard,
        borderTop: `3px solid ${item.color}`,
      }}
    >
      <div
        style={{
          ...styles.statIcon,
          background: item.color,
        }}
      >
        <Icon size={29} color="#fff" strokeWidth={2.3} />
      </div>

      <div style={styles.statInfo}>
        <span style={styles.statTitle}>{item.title}</span>
        <h2 style={styles.statValue}>{item.value}</h2>

        <span style={styles.growth}>
          <TrendingUp size={16} strokeWidth={2.5} />
          {item.growth}
        </span>
      </div>

      <div style={styles.miniChart}>
        <MiniChart points={item.points} color={item.color} />
      </div>
    </motion.div>
  );
};

// ==========================================
// GROWTH OVERVIEW CHART
// ==========================================

const GrowthChart = ({ activeTab }) => {
  const data = chartData[activeTab];

  const width = 700;
  const height = 190;
  const maxValue = 10;

  const getCoordinates = (values) =>
    values
      .map((value, index) => {
        const x = (index / (values.length - 1)) * width;
        const y = height - (value / maxValue) * height;

        return `${x},${y}`;
      })
      .join(" ");

  const currentPoints = getCoordinates(data.current);
  const previousPoints = getCoordinates(data.previous);

  const currentLast = data.current[data.current.length - 1];
  const currentLastY = height - (currentLast / maxValue) * height;

  return (
    <div style={styles.growthChartContainer}>
      <svg
        viewBox={`-32 -10 ${width + 45} ${height + 45}`}
        preserveAspectRatio="none"
        style={{
          width: "100%",
          height: "100%",
          overflow: "visible",
        }}
      >
        <defs>
          <linearGradient id="growthFill" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#ff7900" stopOpacity="0.2" />
            <stop offset="100%" stopColor="#ff7900" stopOpacity="0.01" />
          </linearGradient>
        </defs>

        {[0, 2, 4, 6, 8, 10].map((value) => {
          const y = height - (value / maxValue) * height;

          return (
            <g key={value}>
              <line
                x1="0"
                y1={y}
                x2={width}
                y2={y}
                stroke="#e9edf2"
                strokeDasharray="3 3"
              />

              <text
                x="-12"
                y={y + 4}
                fontSize="12"
                fill="#16345d"
                textAnchor="end"
              >
                {value === 0 ? "0" : `${value}K`}
              </text>
            </g>
          );
        })}

        {[0, 1, 2, 3, 4, 5].map((value) => {
          const x = (value / 5) * width;

          return (
            <line
              key={value}
              x1={x}
              y1="0"
              x2={x}
              y2={height}
              stroke="#edf0f4"
            />
          );
        })}

        <polygon
          points={`0,${height} ${currentPoints} ${width},${height}`}
          fill="url(#growthFill)"
        />

        <motion.polyline
          points={previousPoints}
          fill="none"
          stroke="#07386b"
          strokeWidth="2.5"
          strokeLinecap="round"
          strokeLinejoin="round"
          initial={{ pathLength: 0 }}
          animate={{ pathLength: 1 }}
          transition={{ duration: 1.2 }}
        />

        <motion.polyline
          points={currentPoints}
          fill="none"
          stroke="#ff7900"
          strokeWidth="3"
          strokeLinecap="round"
          strokeLinejoin="round"
          initial={{ pathLength: 0 }}
          animate={{ pathLength: 1 }}
          transition={{ duration: 1.4 }}
        />

        {data.current.map((value, index) => {
          const x = (index / (data.current.length - 1)) * width;
          const y = height - (value / maxValue) * height;

          return (
            <motion.circle
              key={index}
              cx={x}
              cy={y}
              r="3.5"
              fill="#fff"
              stroke="#ff7900"
              strokeWidth="2"
              initial={{ scale: 0 }}
              animate={{ scale: 1 }}
              transition={{ delay: index * 0.04 }}
            />
          );
        })}

        <circle
          cx={width}
          cy={currentLastY}
          r="6"
          fill="#ff7900"
          stroke="#fff"
          strokeWidth="2"
        />

        {["May 1", "May 7", "May 14", "May 21", "May 30"].map(
          (label, index) => (
            <text
              key={label}
              x={(index / 4) * width}
              y={height + 25}
              textAnchor="middle"
              fontSize="12"
              fill="#18375f"
              fontWeight="500"
            >
              {label}
            </text>
          )
        )}
      </svg>

      <motion.div
        key={activeTab}
        initial={{ opacity: 0, scale: 0.8 }}
        animate={{ opacity: 1, scale: 1 }}
        style={styles.chartTooltip}
      >
        <strong>{data.total}</strong>
        <span>May 30</span>
      </motion.div>
    </div>
  );
};

// ==========================================
// REVENUE DONUT CHART
// ==========================================

const RevenueChart = () => {
  const radius = 76;
  const circumference = 2 * Math.PI * radius;
  const segments = categories.reduce((result, category) => {
    const length = (category.percent / 100) * circumference;
    const offset = result.length
      ? result[result.length - 1].offset + result[result.length - 1].length
      : 0;
    return [...result, { category, length, offset }];
  }, []);

  return (
    <div style={styles.donutWrapper}>
      <div style={styles.donutChart}>
        <svg viewBox="0 0 200 200" style={{ width: "100%", height: "100%" }}>
          <circle
            cx="100"
            cy="100"
            r={radius}
            fill="none"
            stroke="#f1f2f4"
            strokeWidth="28"
          />

          {segments.map(({ category, length, offset }, index) => {
            return (
              <motion.circle
                key={category.name}
                cx="100"
                cy="100"
                r={radius}
                fill="none"
                stroke={category.color}
                strokeWidth="28"
                strokeDasharray={`${length} ${circumference - length}`}
                strokeDashoffset={-offset}
                transform="rotate(-90 100 100)"
                initial={{ strokeDasharray: `0 ${circumference}` }}
                animate={{
                  strokeDasharray: `${length} ${circumference - length}`,
                }}
                transition={{ duration: 1, delay: index * 0.12 }}
              />
            );
          })}
        </svg>

        <div style={styles.donutCenter}>
          <strong>₦4.86M</strong>
          <span>Total Revenue</span>
        </div>
      </div>

      <div style={styles.categoryLegend}>
        {categories.map((category) => (
          <motion.div
            key={category.name}
            variants={itemVariants}
            style={styles.legendItem}
          >
            <span
              style={{
                ...styles.legendDot,
                background: category.color,
              }}
            />

            <span style={styles.legendName}>{category.name}</span>
            <strong style={styles.legendPercent}>
              {category.percent}%
            </strong>
          </motion.div>
        ))}
      </div>
    </div>
  );
};

// ==========================================
// TOP PERFORMING SERVICES
// ==========================================

const TopServices = () => {
  const [showAll, setShowAll] = useState(false);

  const displayedServices = showAll
    ? [...services, {
        name: "Event Planning",
        amount: "₦420,000",
        growth: "+9%",
        icon: CalendarCheck,
        color: "#07386b",
      }]
    : services;

  return (
    <motion.div
      variants={itemVariants}
      style={styles.panel}
    >
      <div style={styles.panelHeader}>
        <div style={styles.panelTitle}>
          <Trophy size={25} color="#ff7900" fill="#ff7900" />
          <h3>Top Performing Services</h3>
        </div>

        <button
          onClick={() => setShowAll(!showAll)}
          style={styles.viewAllButton}
        >
          {showAll ? "Show Less" : "View All"}
          <ArrowRight size={16} />
        </button>
      </div>

      <div style={styles.serviceList}>
        {displayedServices.map((service, index) => {
          const Icon = service.icon;

          return (
            <motion.div
              key={service.name}
              initial={{ opacity: 0, x: -15 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: index * 0.07 }}
              whileHover={{ backgroundColor: "#fff8f1" }}
              style={styles.serviceRow}
            >
              <span style={styles.serviceRank}>{index + 1}</span>

              <div
                style={{
                  ...styles.serviceIcon,
                  color: service.color,
                }}
              >
                <Icon size={25} strokeWidth={2.2} />
              </div>

              <span style={styles.serviceName}>{service.name}</span>

              <strong style={styles.serviceAmount}>
                {service.amount}
              </strong>

              <span style={styles.serviceGrowth}>
                <TrendingUp size={14} />
                {service.growth}
              </span>
            </motion.div>
          );
        })}
      </div>
    </motion.div>
  );
};

// ==========================================
// PLATFORM PERFORMANCE
// ==========================================

const PlatformPerformance = () => {
  const [activeTab, setActiveTab] = useState("Bookings");

  const tabs = ["Bookings", "Revenue"];

  return (
    <motion.div variants={itemVariants} style={styles.panel}>
      <div style={styles.panelHeader}>
        <div style={styles.panelTitle}>
          <TrendingUp size={26} color="#ff7900" strokeWidth={3} />
          <h3>Platform Performance</h3>
        </div>

        <div style={styles.smallTabs}>
          {tabs.map((tab) => (
            <button
              key={tab}
              onClick={() => setActiveTab(tab)}
              style={{
                ...styles.smallTab,
                ...(activeTab === tab ? styles.activeSmallTab : {}),
              }}
            >
              {tab}
            </button>
          ))}
        </div>
      </div>

      <div style={styles.performanceLegend}>
        <span>
          <i style={{ background: "#ff7900" }} />
          This Month
        </span>
        <span>
          <i style={{ background: "#07386b" }} />
          Last Month
        </span>
      </div>

      <div style={styles.barChart}>
        <div style={styles.barYAxis}>
          {[8, 6, 4, 2, 0].map((number) => (
            <span key={number}>{number === 0 ? "0" : `${number}K`}</span>
          ))}
        </div>

        <div style={styles.barChartContent}>
          {performanceData.map((item, index) => {
            const current =
              activeTab === "Bookings"
                ? item.current
                : item.current * 0.85;

            const previous =
              activeTab === "Bookings"
                ? item.previous
                : item.previous * 0.85;

            return (
              <div key={item.day} style={styles.barGroup}>
                <div style={styles.barPair}>
                  <motion.div
                    initial={{ height: 0 }}
                    animate={{ height: `${(current / 8) * 100}%` }}
                    transition={{ duration: 0.7, delay: index * 0.08 }}
                    style={{
                      ...styles.bar,
                      background: "#ff7900",
                    }}
                    title={`${current.toFixed(1)}K`}
                  />

                  <motion.div
                    initial={{ height: 0 }}
                    animate={{ height: `${(previous / 8) * 100}%` }}
                    transition={{ duration: 0.7, delay: index * 0.08 }}
                    style={{
                      ...styles.bar,
                      background: "#07386b",
                    }}
                    title={`${previous.toFixed(1)}K`}
                  />
                </div>

                <span style={styles.barLabel}>{item.day}</span>
              </div>
            );
          })}
        </div>
      </div>
    </motion.div>
  );
};

// ==========================================
// KEY INSIGHTS
// ==========================================

const KeyInsights = () => (
  <motion.div variants={itemVariants} style={styles.panel}>
    <div style={styles.panelHeader}>
      <div style={styles.panelTitle}>
        <Zap size={25} color="#ff7900" fill="#ff7900" />
        <h3>Key Insights</h3>
      </div>
    </div>

    <div style={styles.insightList}>
      {insights.map((insight, index) => {
        const Icon = insight.icon;

        return (
          <motion.div
            key={insight.title}
            initial={{ opacity: 0, x: 15 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: index * 0.1 }}
            style={styles.insightItem}
          >
            <div
              style={{
                ...styles.insightIcon,
                background: insight.bg,
                color: insight.color,
              }}
            >
              <Icon size={23} strokeWidth={2.5} />
            </div>

            <div style={styles.insightText}>
              <strong>{insight.title}</strong>
              <span>{insight.description}</span>
            </div>
          </motion.div>
        );
      })}
    </div>
  </motion.div>
);

// ==========================================
// MAIN ADMIN ANALYTICS COMPONENT
// ==========================================

const AdminAnalytics = () => {
  const [activeGrowthTab, setActiveGrowthTab] = useState("Bookings");
  const [dateRange, setDateRange] = useState("Last 30 days");
  const [search, setSearch] = useState("");
  const [showDateOptions, setShowDateOptions] = useState(false);

  const dateOptions = [
    "Last 7 days",
    "Last 30 days",
    "Last 90 days",
    "This year",
  ];

  const filteredStats = stats.filter((item) =>
    item.title.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div style={styles.page}>
      <style>{`
        * {
          box-sizing: border-box;
        }

        .analytics-scroll {
          scrollbar-width: thin;
          scrollbar-color: #e7eaf0 transparent;
        }

        .analytics-search:focus {
          outline: none;
          border-color: #ff7900 !important;
          box-shadow: 0 0 0 3px rgba(255,121,0,0.08);
        }

        .analytics-tab {
          border: none;
          cursor: pointer;
          transition: all 0.25s ease;
        }

        .analytics-tab:hover {
          color: #ff7900;
        }

        .analytics-date-option:hover {
          background: #fff1e5 !important;
          color: #ff7900 !important;
        }

        .analytics-page button {
          font-family: inherit;
        }

        @media (max-width: 1250px) {
          .analytics-stats {
            grid-template-columns: repeat(2, minmax(0, 1fr)) !important;
          }

          .analytics-middle {
            grid-template-columns: 1fr !important;
          }

          .analytics-bottom {
            grid-template-columns: repeat(2, minmax(0, 1fr)) !important;
          }

          .analytics-insights {
            grid-column: 1 / -1;
          }
        }

        @media (max-width: 850px) {
          .analytics-top {
            align-items: flex-start !important;
            flex-direction: column !important;
          }

          .analytics-main-grid {
            grid-template-columns: 1fr !important;
          }

          .analytics-bottom {
            grid-template-columns: 1fr !important;
          }

          .analytics-insights {
            grid-column: auto;
          }

          .analytics-search {
            width: 100% !important;
          }
        }

        @media (max-width: 600px) {
          .analytics-page {
            padding: 18px 12px !important;
          }

          .analytics-stats {
            grid-template-columns: 1fr !important;
          }

          .analytics-heading {
            font-size: 23px !important;
          }

          .analytics-panel {
            padding: 15px !important;
          }

          .analytics-panel-header {
            flex-wrap: wrap;
            gap: 12px;
          }

          .analytics-stat-value {
            font-size: 20px !important;
          }

          .analytics-service-row {
            grid-template-columns: 22px 30px minmax(90px, 1fr) !important;
            gap: 8px !important;
          }

          .analytics-service-amount,
          .analytics-service-growth {
            grid-column: 3;
            justify-self: start;
          }

          .analytics-service-growth {
            grid-column: 3;
          }

          .analytics-donut-wrapper {
            flex-direction: column !important;
          }

          .analytics-donut {
            width: 175px !important;
          }

          .analytics-chart {
            min-height: 220px !important;
          }

          .analytics-bar-chart {
            overflow-x: auto;
          }

          .analytics-bar-content {
            min-width: 300px;
          }
        }
      `}</style>

      <div className="analytics-page" style={styles.pageContent}>
        {/* TOP HEADER */}

        <motion.div
          initial={{ opacity: 0, y: -15 }}
          animate={{ opacity: 1, y: 0 }}
          style={styles.topHeader}
          className="analytics-top"
        >
          <div style={styles.headerLeft}>
            <div style={styles.pageLabel}>
              ANALYTICS
              <span />
            </div>

            <h1 style={styles.pageHeading} className="analytics-heading">
              Platform Analytics
            </h1>

            <p style={styles.pageDescription}>
              Track performance, growth and key metrics.
            </p>
          </div>

          <div style={styles.headerActions}>
            <div style={styles.searchWrapper}>
              <Search size={21} color="#123766" />

              <input
                className="analytics-search"
                type="text"
                placeholder="Search analytics..."
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                style={styles.searchInput}
              />

              {search && (
                <button
                  onClick={() => setSearch("")}
                  style={styles.clearSearch}
                  aria-label="Clear search"
                >
                  <X size={15} />
                </button>
              )}
            </div>

            <div style={styles.dateWrapper}>
              <button
                onClick={() => setShowDateOptions(!showDateOptions)}
                style={styles.dateButton}
              >
                <CalendarDays size={19} color="#07386b" />
                {dateRange}
                <ChevronDown size={17} />
              </button>

              <AnimatePresence>
                {showDateOptions && (
                  <motion.div
                    initial={{ opacity: 0, y: -8 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -8 }}
                    style={styles.dateDropdown}
                  >
                    {dateOptions.map((option) => (
                      <button
                        key={option}
                        className="analytics-date-option"
                        onClick={() => {
                          setDateRange(option);
                          setShowDateOptions(false);
                        }}
                        style={{
                          ...styles.dateOption,
                          color:
                            dateRange === option ? "#ff7900" : "#17345e",
                        }}
                      >
                        {option}
                      </button>
                    ))}
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          </div>
        </motion.div>

        {/* STATISTICS CARDS */}

        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate="visible"
          className="analytics-stats"
          style={styles.statsGrid}
        >
          {filteredStats.length > 0 ? (
            filteredStats.map((item, index) => (
              <StatCard
                key={item.title}
                item={item}
                index={index}
              />
            ))
          ) : (
            <div style={styles.emptySearch}>
              No analytics metrics found.
            </div>
          )}
        </motion.div>

        {/* MIDDLE ANALYTICS SECTION */}

        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate="visible"
          className="analytics-main-grid analytics-middle"
          style={styles.middleGrid}
        >
          {/* GROWTH OVERVIEW */}

          <motion.div
            variants={itemVariants}
            style={styles.panel}
            className="analytics-panel"
          >
            <div style={styles.panelHeader} className="analytics-panel-header">
              <div style={styles.panelTitle}>
                <BarChart3 size={25} color="#ff7900" strokeWidth={3} />
                <h3>Growth Overview</h3>
              </div>

              <div style={styles.growthTabs}>
                {["Bookings", "Revenue", "Users"].map((tab) => (
                  <button
                    key={tab}
                    className="analytics-tab"
                    onClick={() => setActiveGrowthTab(tab)}
                    style={{
                      ...styles.growthTab,
                      ...(activeGrowthTab === tab
                        ? styles.activeGrowthTab
                        : {}),
                    }}
                  >
                    {tab}
                    {activeGrowthTab === tab && (
                      <ChevronDown size={13} />
                    )}
                  </button>
                ))}
              </div>
            </div>

            <div style={styles.chartLegend}>
              <span>
                <i style={{ background: "#ff7900" }} />
                This Period
              </span>

              <span>
                <i style={{ background: "#07386b" }} />
                Last Period
              </span>
            </div>

            <div
              style={styles.growthChart}
              className="analytics-chart"
            >
              <GrowthChart activeTab={activeGrowthTab} />
            </div>
          </motion.div>

          {/* REVENUE BY CATEGORY */}

          <motion.div
            variants={itemVariants}
            style={styles.panel}
            className="analytics-panel"
          >
            <div style={styles.panelHeader}>
              <div style={styles.panelTitle}>
                <PieChart
                  size={26}
                  color="#ff7900"
                  fill="#ff7900"
                />
                <h3>Revenue by Category</h3>
              </div>
            </div>

            <div
              style={styles.donutWrapper}
              className="analytics-donut-wrapper"
            >
              <div
                style={styles.donutChart}
                className="analytics-donut"
              >
                <RevenueChart />
              </div>

              <div style={styles.categoryLegend}>
                {categories.map((category) => (
                  <div
                    key={category.name}
                    style={styles.legendItem}
                  >
                    <span
                      style={{
                        ...styles.legendDot,
                        background: category.color,
                      }}
                    />

                    <span style={styles.legendName}>
                      {category.name}
                    </span>

                    <strong style={styles.legendPercent}>
                      {category.percent}%
                    </strong>
                  </div>
                ))}
              </div>
            </div>
          </motion.div>
        </motion.div>

        {/* BOTTOM ANALYTICS SECTION */}

        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate="visible"
          className="analytics-bottom"
          style={styles.bottomGrid}
        >
          <TopServices />
          <PlatformPerformance />

          <div className="analytics-insights">
            <KeyInsights />
          </div>
        </motion.div>
      </div>
    </div>
  );
};

// ==========================================
// INLINE STYLES
// ==========================================

const styles = {
  page: {
    width: "100%",
    minHeight: "100%",
    background: "#fffaf6",
    color: "#092a61",
    fontFamily: "'Inter', 'Segoe UI', sans-serif",
    overflowX: "hidden",
  },

  pageContent: {
    width: "100%",
    maxWidth: "1800px",
    margin: "0 auto",
    padding: "24px 20px 35px",
  },

  topHeader: {
    display: "flex",
    justifyContent: "space-between",
    alignItems: "flex-end",
    gap: "20px",
    marginBottom: "22px",
  },

  headerLeft: {
    minWidth: 0,
  },

  pageLabel: {
    display: "flex",
    alignItems: "center",
    gap: "9px",
    color: "#ff7900",
    fontSize: "13px",
    fontWeight: 800,
    marginBottom: "4px",
    letterSpacing: "0.4px",
  },

  pageHeading: {
    fontSize: "29px",
    fontWeight: 800,
    color: "#092a61",
    margin: "0 0 3px",
    letterSpacing: "-0.8px",
  },

  pageDescription: {
    fontSize: "15px",
    color: "#31547b",
    margin: 0,
  },

  headerActions: {
    display: "flex",
    alignItems: "center",
    gap: "14px",
    flexWrap: "wrap",
  },

  searchWrapper: {
    display: "flex",
    alignItems: "center",
    gap: "11px",
    background: "#fff",
    border: "1px solid #e9eaf0",
    borderRadius: "30px",
    padding: "0 16px",
    height: "45px",
    width: "230px",
  },

  searchInput: {
    width: "100%",
    minWidth: 0,
    border: "none",
    outline: "none",
    background: "transparent",
    color: "#092a61",
    fontSize: "13px",
  },

  clearSearch: {
    border: "none",
    background: "transparent",
    color: "#718096",
    cursor: "pointer",
    display: "flex",
  },

  dateWrapper: {
    position: "relative",
  },

  dateButton: {
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    gap: "10px",
    background: "#fff",
    color: "#092a61",
    border: "1px solid #f0e8e0",
    borderRadius: "30px",
    padding: "12px 16px",
    fontSize: "13px",
    fontWeight: 700,
    cursor: "pointer",
    boxShadow: "0 3px 12px rgba(0,0,0,0.03)",
    whiteSpace: "nowrap",
  },

  dateDropdown: {
    position: "absolute",
    top: "52px",
    right: 0,
    width: "170px",
    background: "#fff",
    border: "1px solid #eee",
    borderRadius: "13px",
    padding: "7px",
    zIndex: 20,
    boxShadow: "0 10px 30px rgba(0,0,0,0.12)",
  },

  dateOption: {
    display: "block",
    width: "100%",
    border: "none",
    background: "transparent",
    padding: "11px",
    textAlign: "left",
    borderRadius: "8px",
    fontSize: "13px",
    fontWeight: 600,
    cursor: "pointer",
  },

  statsGrid: {
    display: "grid",
    gridTemplateColumns: "repeat(4, minmax(0, 1fr))",
    gap: "14px",
    marginBottom: "16px",
  },

  statCard: {
    display: "flex",
    alignItems: "center",
    gap: "13px",
    minWidth: 0,
    minHeight: "105px",
    background: "#fff",
    border: "1px solid #f4eee9",
    borderRadius: "17px",
    padding: "15px",
    boxShadow: "0 4px 15px rgba(30,50,80,0.025)",
    overflow: "hidden",
  },

  statIcon: {
    width: "57px",
    height: "57px",
    minWidth: "57px",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    borderRadius: "50%",
  },

  statInfo: {
    display: "flex",
    flexDirection: "column",
    gap: "4px",
    minWidth: 0,
    flex: 1,
  },

  statTitle: {
    color: "#18355f",
    fontSize: "13px",
    fontWeight: 600,
    whiteSpace: "nowrap",
  },

  statValue: {
    color: "#092a61",
    fontSize: "23px",
    fontWeight: 800,
    margin: 0,
    whiteSpace: "nowrap",
    letterSpacing: "-0.5px",
  },

  growth: {
    display: "flex",
    alignItems: "center",
    gap: "4px",
    color: "#0ba53c",
    fontSize: "13px",
    fontWeight: 700,
  },

  miniChart: {
    width: "85px",
    minWidth: "65px",
    alignSelf: "flex-end",
    marginBottom: "1px",
  },

  middleGrid: {
    display: "grid",
    gridTemplateColumns: "1.25fr 0.9fr",
    gap: "14px",
    marginBottom: "15px",
  },

  panel: {
    minWidth: 0,
    background: "#fff",
    border: "1px solid #f4eee9",
    borderRadius: "17px",
    padding: "16px",
    boxShadow: "0 4px 15px rgba(30,50,80,0.025)",
    overflow: "hidden",
  },

  panelHeader: {
    display: "flex",
    alignItems: "center",
    justifyContent: "space-between",
    gap: "10px",
    marginBottom: "15px",
  },

  panelTitle: {
    display: "flex",
    alignItems: "center",
    gap: "10px",
    minWidth: 0,
  },

  panelTitleText: {
    fontSize: "16px",
    fontWeight: 800,
  },

  panelTitleHeading: {
    color: "#092a61",
  },

  panelHeaderText: {
    fontSize: "15px",
    fontWeight: 800,
    color: "#092a61",
    margin: 0,
  },

  growthTabs: {
    display: "flex",
    alignItems: "center",
    gap: "3px",
    padding: "3px",
    background: "#f7f8fa",
    borderRadius: "30px",
    flexShrink: 0,
  },

  growthTab: {
    display: "flex",
    alignItems: "center",
    gap: "4px",
    padding: "9px 13px",
    borderRadius: "25px",
    background: "transparent",
    color: "#17365e",
    fontSize: "12px",
    fontWeight: 700,
    whiteSpace: "nowrap",
  },

  activeGrowthTab: {
    background: "#ff7900",
    color: "#fff",
    boxShadow: "0 3px 8px rgba(255,121,0,0.2)",
  },

  chartLegend: {
    display: "flex",
    justifyContent: "flex-end",
    gap: "15px",
    marginBottom: "5px",
  },

  performanceLegend: {
    display: "flex",
    justifyContent: "flex-end",
    gap: "12px",
    marginBottom: "7px",
  },

  chartLegendItem: {
    fontSize: "11px",
  },

  chartLegendSpan: {
    display: "flex",
    alignItems: "center",
    gap: "5px",
    fontSize: "11px",
    color: "#31547b",
  },

  growthChart: {
    position: "relative",
    width: "100%",
    height: "220px",
    padding: "4px 2px 0",
  },

  growthChartContainer: {
    position: "relative",
    width: "100%",
    height: "100%",
  },

  chartTooltip: {
    position: "absolute",
    top: "8px",
    right: "8px",
    display: "flex",
    flexDirection: "column",
    padding: "9px 12px",
    borderRadius: "10px",
    background: "#fff8f0",
    boxShadow: "0 4px 15px rgba(0,0,0,0.07)",
    fontSize: "13px",
    color: "#092a61",
  },

  bottomGrid: {
    display: "grid",
    gridTemplateColumns: "1.05fr 1.25fr 0.8fr",
    gap: "14px",
    alignItems: "stretch",
  },

  viewAllButton: {
    display: "flex",
    alignItems: "center",
    gap: "5px",
    color: "#ff7900",
    background: "transparent",
    border: "none",
    fontSize: "13px",
    fontWeight: 700,
    cursor: "pointer",
    whiteSpace: "nowrap",
  },

  serviceList: {
    display: "flex",
    flexDirection: "column",
  },

  serviceRow: {
    display: "grid",
    gridTemplateColumns: "23px 35px minmax(100px, 1fr) auto auto",
    alignItems: "center",
    gap: "9px",
    minHeight: "51px",
    borderBottom: "1px solid #f0f1f3",
    padding: "7px 2px",
    transition: "background 0.2s ease",
  },

  serviceRank: {
    color: "#092a61",
    fontSize: "13px",
    fontWeight: 800,
  },

  serviceIcon: {
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
  },

  serviceName: {
    color: "#17365e",
    fontSize: "12px",
    fontWeight: 600,
    overflow: "hidden",
    textOverflow: "ellipsis",
    whiteSpace: "nowrap",
  },

  serviceAmount: {
    color: "#092a61",
    fontSize: "12px",
    fontWeight: 800,
    whiteSpace: "nowrap",
  },

  serviceGrowth: {
    display: "flex",
    alignItems: "center",
    gap: "3px",
    color: "#0ba53c",
    fontSize: "12px",
    fontWeight: 700,
    whiteSpace: "nowrap",
  },

  smallTabs: {
    display: "flex",
    background: "#f6f7f9",
    borderRadius: "30px",
    padding: "3px",
  },

  smallTab: {
    border: "none",
    padding: "8px 13px",
    borderRadius: "30px",
    background: "transparent",
    color: "#17365e",
    fontSize: "12px",
    fontWeight: 700,
    cursor: "pointer",
  },

  activeSmallTab: {
    background: "#ff7900",
    color: "#fff",
  },

  barChart: {
    display: "flex",
    height: "185px",
    paddingTop: "5px",
  },

  barYAxis: {
    display: "flex",
    flexDirection: "column",
    justifyContent: "space-between",
    alignItems: "flex-end",
    paddingRight: "8px",
    paddingBottom: "25px",
    color: "#17365e",
    fontSize: "11px",
  },

  barChartContent: {
    flex: 1,
    display: "flex",
    justifyContent: "space-around",
    alignItems: "stretch",
    gap: "8px",
    borderBottom: "1px solid #e8edf1",
    background: "repeating-linear-gradient(to bottom, transparent 0px, transparent 35px, #edf0f4 36px)",
  },

  barGroup: {
    flex: 1,
    minWidth: 0,
    display: "flex",
    flexDirection: "column",
    alignItems: "center",
    justifyContent: "flex-end",
  },

  barPair: {
    display: "flex",
    alignItems: "flex-end",
    justifyContent: "center",
    gap: "4px",
    height: "100%",
    width: "100%",
  },

  bar: {
    width: "35%",
    maxWidth: "20px",
    minHeight: "2px",
    borderRadius: "5px 5px 0 0",
  },

  barLabel: {
    height: "25px",
    display: "flex",
    alignItems: "center",
    color: "#092a61",
    fontSize: "12px",
    fontWeight: 600,
  },

  donutWrapper: {
    display: "flex",
    alignItems: "center",
    justifyContent: "space-around",
    gap: "15px",
    minHeight: "220px",
  },

  donutChart: {
    width: "210px",
    maxWidth: "48%",
    flexShrink: 0,
    aspectRatio: "1",
    position: "relative",
  },

  donutCenter: {
    position: "absolute",
    top: "50%",
    left: "50%",
    transform: "translate(-50%, -50%)",
    display: "flex",
    flexDirection: "column",
    alignItems: "center",
    justifyContent: "center",
    whiteSpace: "nowrap",
    color: "#092a61",
  },

  donutCenterText: {
    fontSize: "13px",
  },

  categoryLegend: {
    display: "flex",
    flexDirection: "column",
    flex: 1,
    gap: "14px",
    minWidth: 0,
  },

  legendItem: {
    display: "flex",
    alignItems: "center",
    gap: "9px",
    minWidth: 0,
  },

  legendDot: {
    width: "12px",
    height: "12px",
    borderRadius: "50%",
    flexShrink: 0,
  },

  legendName: {
    color: "#17365e",
    fontSize: "13px",
    fontWeight: 600,
    flex: 1,
  },

  legendPercent: {
    color: "#092a61",
    fontSize: "14px",
    fontWeight: 800,
  },

  insightList: {
    display: "flex",
    flexDirection: "column",
  },

  insightItem: {
    display: "flex",
    alignItems: "center",
    gap: "12px",
    padding: "10px 0",
    borderBottom: "1px solid #f0f1f3",
  },

  insightIcon: {
    width: "48px",
    height: "48px",
    minWidth: "48px",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    borderRadius: "50%",
  },

  insightText: {
    display: "flex",
    flexDirection: "column",
    gap: "4px",
    minWidth: 0,
  },

  insightTextTitle: {
    color: "#092a61",
    fontSize: "12px",
    fontWeight: 800,
  },

  insightTextDescription: {
    color: "#31547b",
    fontSize: "11px",
  },

  emptySearch: {
    padding: "20px",
    color: "#718096",
    fontSize: "14px",
  },
};

export default AdminAnalytics;