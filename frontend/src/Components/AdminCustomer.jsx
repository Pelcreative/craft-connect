
import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  Search,
  Users,
  UserRound,
  Star,
  Crown,
  TrendingUp,
  CalendarDays,
  MapPin,
  ArrowDownToLine,
  ArrowRight,
  ChevronDown,
  ChevronLeft,
  ChevronRight,
  MoreVertical,
  Filter,
  Clock3,
  BarChart3,
  X,
  UserPlus,
  Mail,
  Phone,
  Eye,
  SlidersHorizontal,
} from "lucide-react";

const primary = "#ff790d";
const navy = "#092a53";

// ==============================
// SPARKLINE COMPONENT
// ==============================

const Sparkline = ({ data, color }) => {
  const points = data
    .map((value, index) => `${index * 10},${48 - value * 0.42}`)
    .join(" ");

  return (
    <svg viewBox="0 0 100 52" style={{ width: "100%", height: 55 }}>
      <defs>
        <linearGradient
          id={`spark-${color.replace("#", "")}`}
          x1="0"
          y1="0"
          x2="0"
          y2="1"
        >
          <stop offset="0%" stopColor={color} stopOpacity=".25" />
          <stop offset="100%" stopColor={color} stopOpacity="0" />
        </linearGradient>
      </defs>

      <motion.polygon
        points={`0,52 ${points} 100,52`}
        fill={`url(#spark-${color.replace("#", "")})`}
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 1 }}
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
        transition={{ duration: 1.5 }}
      />

      <circle
        cx="98"
        cy={48 - data[data.length - 1] * 0.42}
        r="2.5"
        fill={color}
      />
    </svg>
  );
};

// ==============================
// GROWTH CHART COMPONENT
// ==============================

const GrowthChart = ({ data, labels }) => {
  const chartWidth = 620;
  const chartHeight = 200;

  const points = data
    .map((value, index) => {
      const x = (index / (data.length - 1)) * chartWidth;
      const y = chartHeight - (value / 12000) * chartHeight;

      return `${x},${y}`;
    })
    .join(" ");

  const areaPoints = `0,${chartHeight} ${points} ${chartWidth},${chartHeight}`;

  return (
    <svg
      viewBox={`-15 0 ${chartWidth + 30} ${chartHeight + 35}`}
      style={{
        width: "100%",
        height: "100%",
        overflow: "visible",
      }}
    >
      <defs>
        <linearGradient
          id="growthGradient"
          x1="0"
          y1="0"
          x2="0"
          y2="1"
        >
          <stop offset="0%" stopColor={primary} stopOpacity=".25" />
          <stop offset="100%" stopColor={primary} stopOpacity="0" />
        </linearGradient>
      </defs>

      {[0, 3000, 6000, 9000, 12000].map((value) => {
        const y = chartHeight - (value / 12000) * chartHeight;

        return (
          <g key={value}>
            <line
              x1="0"
              y1={y}
              x2={chartWidth}
              y2={y}
              stroke="#e9edf2"
              strokeDasharray="3 4"
            />

            <text
              x="-12"
              y={y + 4}
              fontSize="11"
              textAnchor="end"
              fill="#092a53"
            >
              {value === 0 ? "0" : `${value / 1000}k`}
            </text>
          </g>
        );
      })}

      {labels.map((label, index) => {
        const x = (index / (labels.length - 1)) * chartWidth;

        return (
          <g key={label}>
            <line
              x1={x}
              y1="0"
              x2={x}
              y2={chartHeight}
              stroke="#eef1f4"
            />

            <text
              x={x}
              y={chartHeight + 25}
              fontSize="11"
              fill="#092a53"
              textAnchor="middle"
            >
              {label}
            </text>
          </g>
        );
      })}

      <motion.polygon
        points={areaPoints}
        fill="url(#growthGradient)"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 1 }}
      />

      <motion.polyline
        points={points}
        fill="none"
        stroke={primary}
        strokeWidth="3"
        strokeLinecap="round"
        strokeLinejoin="round"
        initial={{ pathLength: 0 }}
        animate={{ pathLength: 1 }}
        transition={{ duration: 2, ease: "easeInOut" }}
      />

      {data.map((value, index) => {
        const x = (index / (data.length - 1)) * chartWidth;
        const y = chartHeight - (value / 12000) * chartHeight;

        return (
          <motion.circle
            key={index}
            cx={x}
            cy={y}
            r="4"
            fill="white"
            stroke={primary}
            strokeWidth="3"
            initial={{ scale: 0 }}
            animate={{ scale: 1 }}
            transition={{ delay: index * 0.06 }}
          />
        );
      })}
    </svg>
  );
};

// ==============================
// SECTION HEADER
// ==============================

const SectionHeader = ({ icon: Icon, title, action }) => (
  <div className="ac-section-header">
    <div className="ac-section-title">
      <Icon size={22} color={primary} strokeWidth={2.5} />
      <h3>{title}</h3>
    </div>

    {action}
  </div>
);

// ==============================
// MAIN ADMIN CUSTOMER COMPONENT
// ==============================

const AdminCustomer = () => {
  const [tableSearch, setTableSearch] = useState("");
  const [statusFilter, setStatusFilter] = useState("All");
  const [dateRange, setDateRange] = useState("Last 30 days");
  const [activeMenu, setActiveMenu] = useState(null);
  const [selectedCustomer, setSelectedCustomer] = useState(null);
  const [showFilters, setShowFilters] = useState(false);
  const [currentPage, setCurrentPage] = useState(1);

  // ==============================
  // ANIMATION SETTINGS
  // ==============================

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.09,
      },
    },
  };

  const itemVariants = {
    hidden: {
      opacity: 0,
      y: 22,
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

  // ==============================
  // CUSTOMER DATA
  // ==============================

  const customers = [
    {
      id: 1,
      name: "Zainab Yusuf",
      email: "zainab@gmail.com",
      phone: "08012345678",
      location: "Lagos",
      joinDate: "May 28, 2025",
      status: "Active",
      avatar: "https://i.pravatar.cc/100?img=47",
    },
    {
      id: 2,
      name: "Chinedu Okafor",
      email: "chinedu@gmail.com",
      phone: "08123456789",
      location: "Abuja",
      joinDate: "May 27, 2025",
      status: "Active",
      avatar: "https://i.pravatar.cc/100?img=12",
    },
    {
      id: 3,
      name: "Ngozi Eze",
      email: "ngozi@gmail.com",
      phone: "08098765432",
      location: "Port Harcourt",
      joinDate: "May 26, 2025",
      status: "Pending",
      avatar: "https://i.pravatar.cc/100?img=44",
    },
    {
      id: 4,
      name: "Amina Bello",
      email: "amina@gmail.com",
      phone: "08111223344",
      location: "Lagos",
      joinDate: "May 25, 2025",
      status: "Active",
      avatar: "https://i.pravatar.cc/100?img=49",
    },
    {
      id: 5,
      name: "Tunde Adewale",
      email: "tunde@gmail.com",
      phone: "07099887766",
      location: "Ibadan",
      joinDate: "May 24, 2025",
      status: "Active",
      avatar: "https://i.pravatar.cc/100?img=13",
    },
    {
      id: 6,
      name: "Blessing Okafor",
      email: "blessing@gmail.com",
      phone: "08034567891",
      location: "Lagos",
      joinDate: "May 23, 2025",
      status: "Inactive",
      avatar: "https://i.pravatar.cc/100?img=45",
    },
    {
      id: 7,
      name: "David Martins",
      email: "david@gmail.com",
      phone: "09012345678",
      location: "Abuja",
      joinDate: "May 22, 2025",
      status: "Active",
      avatar: "https://i.pravatar.cc/100?img=11",
    },
    {
      id: 8,
      name: "Fatima Ibrahim",
      email: "fatima@gmail.com",
      phone: "08076543210",
      location: "Kano",
      joinDate: "May 21, 2025",
      status: "Pending",
      avatar: "https://i.pravatar.cc/100?img=48",
    },
  ];

  // ==============================
  // RECENT SIGNUPS
  // ==============================

  const recentSignups = [
    {
      name: "Blessing Okafor",
      time: "2 mins ago",
      avatar: "https://i.pravatar.cc/100?img=45",
    },
    {
      name: "David Martins",
      time: "5 mins ago",
      avatar: "https://i.pravatar.cc/100?img=11",
    },
    {
      name: "Fatima Ibrahim",
      time: "8 mins ago",
      avatar: "https://i.pravatar.cc/100?img=48",
    },
    {
      name: "Emeka Nwosu",
      time: "12 mins ago",
      avatar: "https://i.pravatar.cc/100?img=13",
    },
    {
      name: "Chimamanda Duru",
      time: "15 mins ago",
      avatar: "https://i.pravatar.cc/100?img=44",
    },
  ];

  // ==============================
  // STATISTICS
  // ==============================

  const stats = [
    {
      title: "Total Customers",
      value: "12,450",
      growth: "+14.2%",
      icon: Users,
      color: "#ff790d",
      chart: [12, 25, 18, 38, 30, 48, 42, 60, 53, 75],
    },
    {
      title: "New Customers",
      value: "2,340",
      growth: "+18.7%",
      icon: UserRound,
      color: "#124778",
      chart: [15, 28, 22, 45, 37, 55, 48, 70, 61, 85],
    },
    {
      title: "Active Customers",
      value: "10,220",
      growth: "+13.5%",
      icon: Star,
      color: "#ff790d",
      chart: [20, 32, 27, 50, 40, 59, 50, 72, 65, 88],
    },
    {
      title: "Premium Users",
      value: "1,245",
      growth: "+20.1%",
      icon: Crown,
      color: "#124778",
      chart: [10, 23, 19, 38, 30, 52, 43, 67, 57, 80],
    },
  ];

  // ==============================
  // CHART DATA
  // ==============================

  const growthData = [
    1500, 4200, 3800, 6500, 5200, 5200,
    7300, 6200, 8200, 9200, 8400, 7300, 10500,
  ];

  const chartLabels = [
    "May 1",
    "May 7",
    "May 14",
    "May 21",
    "May 30",
  ];

  const demographics = [
    { age: "18–25", percentage: 34, color: "#ff790d" },
    { age: "26–35", percentage: 42, color: "#103d68" },
    { age: "36–45", percentage: 15, color: "#ffb978" },
    { age: "46–55", percentage: 6, color: "#536c88" },
    { age: "55+", percentage: 3, color: "#d4dce5" },
  ];

  const locations = [
    { name: "Lagos, Nigeria", percentage: "38%", color: "#ff790d" },
    { name: "Abuja, Nigeria", percentage: "32%", color: "#536c88" },
    {
      name: "Port Harcourt, Nigeria",
      percentage: "18%",
      color: "#ffb978",
    },
    { name: "Others", percentage: "12%", color: "#d4dce5" },
  ];

  // ==============================
  // SEARCH AND FILTER
  // ==============================

  const filteredCustomers = customers.filter((customer) => {
    const searchValue = tableSearch.toLowerCase();

    const matchesSearch =
      customer.name.toLowerCase().includes(searchValue) ||
      customer.email.toLowerCase().includes(searchValue) ||
      customer.location.toLowerCase().includes(searchValue);

    const matchesStatus =
      statusFilter === "All" ||
      customer.status === statusFilter;

    return matchesSearch && matchesStatus;
  });

  const pageSize = 5;

  const totalPages = Math.max(
    1,
    Math.ceil(filteredCustomers.length / pageSize)
  );

  const paginatedCustomers = filteredCustomers.slice(
    (currentPage - 1) * pageSize,
    currentPage * pageSize
  );

  // ==============================
  // EXPORT CUSTOMER DATA
  // ==============================

  const exportCustomers = () => {
    const headers = [
      "Name",
      "Email",
      "Phone",
      "Location",
      "Join Date",
      "Status",
    ];

    const rows = filteredCustomers.map((customer) => [
      customer.name,
      customer.email,
      customer.phone,
      customer.location,
      customer.joinDate,
      customer.status,
    ]);

    const csv = [headers, ...rows]
      .map((row) =>
        row
          .map((value) => `"${String(value).replace(/"/g, '""')}"`)
          .join(",")
      )
      .join("\n");

    const blob = new Blob([csv], {
      type: "text/csv;charset=utf-8;",
    });

    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");

    link.href = url;
    link.download = "craftinet-customers.csv";

    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);

    URL.revokeObjectURL(url);
  };

  // ==============================
  // MAIN RETURN
  // ==============================

  return (
    <div className="admin-customer">
      <style>{`

        .admin-customer {
          --primary: #ff790d;
          --navy: #092a53;
          --muted: #718096;
          --border: #edf0f3;
          --green: #16a34a;

          width: 100%;
          min-height: 100%;
          padding: 24px;
          box-sizing: border-box;
          color: var(--navy);
          font-family: Inter, "Segoe UI", sans-serif;

          background:
            radial-gradient(
              ellipse at 85% 0%,
              rgba(255, 229, 210, .42),
              transparent 35%
            ),
            #fffaf6;

          overflow-x: hidden;
        }

        .admin-customer * {
          box-sizing: border-box;
        }

        /* PAGE HEADING */

        .ac-page-heading {
          display: flex;
          align-items: center;
          justify-content: space-between;
          gap: 15px;
          margin-bottom: 22px;
        }

        .ac-page-heading h1 {
          font-size: 34px;
          line-height: 1.2;
          margin: 0 0 5px;
          font-weight: 800;
          letter-spacing: -1.2px;
          color: var(--navy);
        }

        .ac-page-heading p {
          color: #526982;
          font-size: 15px;
          margin: 0;
        }

        .ac-date-button {
          border: 1px solid #f0e8e2;
          background: white;
          border-radius: 30px;
          padding: 12px 17px;
          color: var(--navy);
          font-weight: 650;
          cursor: pointer;
          box-shadow: 0 3px 12px rgba(0,0,0,.035);
          outline: none;
        }

        /* STATISTICS */

        .ac-stats-grid {
          display: grid;
          grid-template-columns: repeat(4, minmax(0, 1fr));
          gap: 14px;
          margin-bottom: 20px;
        }

        .ac-stat-card {
          min-width: 0;
          min-height: 110px;
          padding: 16px;
          background: rgba(255,255,255,.93);
          border: 1px solid #f5eee8;
          border-radius: 20px;
          display: flex;
          align-items: center;
          gap: 14px;
          overflow: hidden;
          box-shadow: 0 5px 20px rgba(45,35,20,.035);
          transition: box-shadow .3s, border-color .3s;
        }

        .ac-stat-card:hover {
          box-shadow: 0 12px 30px rgba(45,35,20,.09);
          border-color: #ffd5b7;
        }

        .ac-stat-icon {
          width: 60px;
          height: 60px;
          min-width: 60px;
          border-radius: 50%;
          display: grid;
          place-items: center;
          color: white;
        }

        .ac-stat-content {
          flex: 1;
          min-width: 0;
        }

        .ac-stat-content p {
          font-size: 13px;
          font-weight: 600;
          margin: 0 0 4px;
          white-space: nowrap;
        }

        .ac-stat-content h2 {
          font-size: 26px;
          margin: 0 0 5px;
          font-weight: 800;
          letter-spacing: -.6px;
        }

        .ac-stat-growth {
          color: var(--green);
          display: flex;
          align-items: center;
          gap: 4px;
          font-size: 12px;
          font-weight: 750;
        }

        .ac-stat-chart {
          width: 90px;
          min-width: 65px;
          align-self: flex-end;
          margin-bottom: 2px;
        }

        /* ANALYTICS */

        .ac-analytics-grid {
          display: grid;
          grid-template-columns: 1.5fr 1.05fr 1fr;
          gap: 12px;
          margin-bottom: 20px;
        }

        .ac-panel {
          min-width: 0;
          background: white;
          border: 1px solid #f2eee9;
          border-radius: 20px;
          padding: 18px;
          box-shadow: 0 5px 18px rgba(45,35,20,.025);
        }

        .ac-section-header {
          display: flex;
          justify-content: space-between;
          align-items: center;
          gap: 10px;
          margin-bottom: 16px;
        }

        .ac-section-title {
          display: flex;
          align-items: center;
          gap: 10px;
          min-width: 0;
        }

        .ac-section-title h3 {
          font-size: 15px;
          margin: 0;
          font-weight: 750;
          white-space: nowrap;
        }

        .ac-select {
          border: 1px solid #e9e9e9;
          background: white;
          border-radius: 20px;
          padding: 8px 12px;
          font-size: 11px;
          color: var(--navy);
          outline: none;
          cursor: pointer;
          font-weight: 600;
        }

        /* GROWTH CHART */

        .ac-chart-container {
          height: 235px;
          padding: 15px 10px 5px 30px;
          position: relative;
        }

        .ac-chart-tooltip {
          position: absolute;
          top: 0;
          right: 8px;
          border-radius: 20px;
          padding: 8px 13px;
          font-size: 11px;
          font-weight: 700;
          background: #fff0e3;
          color: var(--navy);
          box-shadow: 0 3px 10px rgba(0,0,0,.05);
          z-index: 2;
        }

        /* DEMOGRAPHICS */

        .ac-demographics {
          display: flex;
          align-items: center;
          justify-content: center;
          gap: 20px;
          min-height: 230px;
        }

        .ac-donut {
          width: 175px;
          height: 175px;
          min-width: 130px;
          border-radius: 50%;
          display: grid;
          place-items: center;
          position: relative;

          background: conic-gradient(
            #ff790d 0% 34%,
            #103d68 34% 76%,
            #ffb978 76% 91%,
            #536c88 91% 97%,
            #d4dce5 97% 100%
          );
        }

        .ac-donut::before {
          content: "";
          position: absolute;
          width: 58%;
          height: 58%;
          background: white;
          border-radius: 50%;
        }

        .ac-donut-center {
          position: relative;
          z-index: 1;
          text-align: center;
        }

        .ac-donut-center strong {
          display: block;
          font-size: 22px;
          font-weight: 800;
        }

        .ac-donut-center span {
          font-size: 12px;
          font-weight: 600;
        }

        .ac-legend {
          flex: 1;
          display: flex;
          flex-direction: column;
          gap: 16px;
          min-width: 100px;
        }

        .ac-legend-item {
          display: flex;
          align-items: center;
          gap: 8px;
          justify-content: space-between;
          font-size: 12px;
          font-weight: 600;
          white-space: nowrap;
        }

        .ac-legend-label {
          display: flex;
          align-items: center;
          gap: 8px;
        }

        .ac-legend-dot {
          width: 10px;
          height: 10px;
          border-radius: 50%;
          flex-shrink: 0;
        }

        /* TOP LOCATIONS */

        .ac-map {
          height: 140px;
          position: relative;
          background: #f8fafb;
          border-radius: 13px;
          overflow: hidden;
          margin-bottom: 10px;

          background-image:
            linear-gradient(
              30deg,
              transparent 48%,
              #edf1f4 49%,
              transparent 50%
            ),
            linear-gradient(
              120deg,
              transparent 48%,
              #edf1f4 49%,
              transparent 50%
            );

          background-size: 45px 45px;
        }

        .ac-map-shape {
          position: absolute;
          width: 65%;
          height: 88%;
          left: 17%;
          top: 6%;
          background: #edf1f3;
          border: 1px solid #dce3e9;

          clip-path: polygon(
            15% 20%, 28% 12%, 38% 3%, 55% 9%,
            72% 4%, 85% 17%, 95% 38%, 85% 54%,
            90% 73%, 71% 84%, 53% 96%, 33% 85%,
            17% 93%, 7% 70%, 11% 48%, 2% 34%
          );
        }

        .ac-map-pin {
          position: absolute;
          color: var(--primary);
          filter: drop-shadow(0 2px 2px rgba(0,0,0,.15));
        }

        .ac-map-pin.one {
          top: 26%;
          left: 54%;
        }

        .ac-map-pin.two {
          top: 50%;
          left: 37%;
        }

        .ac-map-pin.three {
          top: 62%;
          left: 47%;
        }

        .ac-map-pin.four {
          top: 20%;
          left: 75%;
        }

        .ac-map-label {
          position: absolute;
          top: 45%;
          left: 52%;
          font-size: 9px;
          font-weight: 750;
          color: #526982;
        }

        .ac-location-list {
          display: flex;
          flex-direction: column;
          gap: 9px;
        }

        .ac-location-item {
          display: flex;
          align-items: center;
          justify-content: space-between;
          font-size: 11px;
          gap: 8px;
        }

        .ac-location-name {
          display: flex;
          align-items: center;
          gap: 8px;
        }

        /* BOTTOM SECTION */

        .ac-bottom-grid {
          display: grid;
          grid-template-columns: 2.25fr 1fr;
          gap: 12px;
          align-items: stretch;
        }

        .ac-table-panel {
          padding: 17px 0 0;
          overflow: visible;
        }

        .ac-table-panel > .ac-section-header {
          padding: 0 17px;
        }

        .ac-table-actions {
          display: flex;
          align-items: center;
          gap: 8px;
        }

        .ac-table-search {
          width: 200px;
          height: 34px;
          border: 1px solid #e7e7e7;
          border-radius: 20px;
          display: flex;
          align-items: center;
          gap: 8px;
          padding: 0 10px;
        }

        .ac-table-search input {
          border: none;
          outline: none;
          width: 100%;
          font-size: 11px;
          background: transparent;
          color: var(--navy);
        }

        .ac-filter-button,
        .ac-export-button {
          height: 34px;
          padding: 0 12px;
          display: flex;
          align-items: center;
          justify-content: center;
          gap: 6px;
          border-radius: 11px;
          cursor: pointer;
          font-size: 11px;
          font-weight: 650;
          white-space: nowrap;
        }

        .ac-filter-button {
          border: 1px solid #e7e7e7;
          background: white;
          color: var(--navy);
        }

        .ac-export-button {
          background: var(--primary);
          color: white;
          border: none;
          transition: background .2s, transform .2s;
        }

        .ac-export-button:hover {
          background: #ed6800;
          transform: translateY(-2px);
        }

        /* CUSTOMER TABLE */

        .ac-table-wrapper {
          width: 100%;
          overflow-x: auto;
        }

        .ac-table {
          width: 100%;
          border-collapse: collapse;
          min-width: 760px;
          text-align: left;
        }

        .ac-table thead {
          background: #fafbfc;
        }

        .ac-table th {
          padding: 12px 10px;
          font-size: 11px;
          font-weight: 750;
          color: var(--navy);
          white-space: nowrap;
        }

        .ac-table td {
          padding: 8px 10px;
          font-size: 12px;
          border-top: 1px solid #f0f1f3;
          white-space: nowrap;
          color: var(--navy);
        }

        .ac-table tbody tr {
          transition: background .2s;
        }

        .ac-table tbody tr:hover {
          background: #fffaf6;
        }

        .ac-customer-avatar {
          width: 34px;
          height: 34px;
          border-radius: 50%;
          object-fit: cover;
          display: block;
        }

        .ac-status {
          display: inline-flex;
          align-items: center;
          justify-content: center;
          border-radius: 20px;
          padding: 5px 11px;
          font-size: 10px;
          font-weight: 750;
        }

        .ac-status.active {
          color: #15803d;
          background: #dcfce7;
        }

        .ac-status.pending {
          color: #c45a00;
          background: #ffedd5;
        }

        .ac-status.inactive {
          color: #64748b;
          background: #eef2f6;
        }

        /* ACTION MENU */

        .ac-action-button {
          border: none;
          background: transparent;
          color: var(--navy);
          cursor: pointer;
          padding: 5px;
          border-radius: 8px;
          display: flex;
          align-items: center;
        }

        .ac-action-button:hover {
          background: #fff0e3;
        }

        .ac-action-cell {
          position: relative;
        }

        .ac-action-menu {
          position: absolute;
          right: 15px;
          top: 30px;
          width: 155px;
          background: white;
          z-index: 20;
          border-radius: 12px;
          padding: 6px;
          border: 1px solid #edf0f3;
          box-shadow: 0 10px 30px rgba(0,0,0,.12);
        }

        .ac-action-menu button {
          width: 100%;
          border: none;
          background: transparent;
          padding: 9px;
          display: flex;
          align-items: center;
          gap: 8px;
          font-size: 11px;
          color: var(--navy);
          border-radius: 7px;
          cursor: pointer;
          text-align: left;
        }

        .ac-action-menu button:hover {
          background: #fff3e9;
        }

        /* PAGINATION */

        .ac-table-footer {
          display: flex;
          justify-content: space-between;
          align-items: center;
          padding: 14px 17px;
          border-top: 1px solid #f0f1f3;
          font-size: 11px;
          color: var(--muted);
          gap: 10px;
        }

        .ac-pagination {
          display: flex;
          align-items: center;
          gap: 6px;
        }

        .ac-page-btn {
          width: 28px;
          height: 28px;
          border-radius: 8px;
          border: 1px solid #e8e8e8;
          background: white;
          display: grid;
          place-items: center;
          color: var(--navy);
          cursor: pointer;
          font-size: 11px;
        }

        .ac-page-btn.active {
          background: var(--primary);
          color: white;
          border-color: var(--primary);
        }

        .ac-page-btn:disabled {
          opacity: .4;
          cursor: not-allowed;
        }

        /* RECENT SIGNUPS */

        .ac-signup-panel {
          padding: 18px;
        }

        .ac-view-all {
          border: none;
          background: transparent;
          color: var(--primary);
          font-weight: 700;
          font-size: 11px;
          cursor: pointer;
          display: flex;
          align-items: center;
          gap: 5px;
          white-space: nowrap;
        }

        .ac-signup-list {
          display: flex;
          flex-direction: column;
        }

        .ac-signup-item {
          display: flex;
          align-items: center;
          gap: 11px;
          padding: 10px 0;
          border-bottom: 1px solid #f1f2f3;
        }

        .ac-signup-item:last-child {
          border-bottom: none;
        }

        .ac-signup-item img {
          width: 38px;
          height: 38px;
          border-radius: 50%;
          object-fit: cover;
        }

        .ac-signup-info {
          flex: 1;
          min-width: 0;
        }

        .ac-signup-info strong {
          font-size: 11px;
          display: block;
          overflow: hidden;
          text-overflow: ellipsis;
          white-space: nowrap;
        }

        .ac-signup-item span {
          font-size: 10px;
          color: #63758a;
          white-space: nowrap;
        }

        /* EMPTY STATE */

        .ac-empty {
          padding: 35px 15px;
          text-align: center;
          color: #8492a3;
          font-size: 13px;
        }

        /* CUSTOMER DETAILS MODAL */

        .ac-modal-backdrop {
          position: fixed;
          inset: 0;
          background: rgba(7, 25, 48, .45);
          z-index: 100;
          display: flex;
          align-items: center;
          justify-content: center;
          padding: 20px;
          backdrop-filter: blur(4px);
        }

        .ac-customer-modal {
          background: white;
          border-radius: 22px;
          padding: 25px;
          width: 100%;
          max-width: 410px;
          box-shadow: 0 20px 70px rgba(0,0,0,.2);
        }

        .ac-modal-header {
          display: flex;
          justify-content: space-between;
          align-items: center;
          margin-bottom: 20px;
        }

        .ac-modal-header h3 {
          margin: 0;
          font-size: 18px;
        }

        .ac-modal-close {
          background: #f3f5f7;
          border: none;
          width: 32px;
          height: 32px;
          border-radius: 50%;
          cursor: pointer;
          display: grid;
          place-items: center;
        }

        .ac-modal-avatar {
          width: 75px;
          height: 75px;
          border-radius: 50%;
          object-fit: cover;
          display: block;
          margin: 0 auto 12px;
        }

        .ac-modal-name {
          text-align: center;
          font-size: 19px;
          font-weight: 800;
          margin-bottom: 5px;
        }

        .ac-modal-details {
          margin-top: 20px;
          display: flex;
          flex-direction: column;
          gap: 14px;
        }

        .ac-modal-detail {
          display: flex;
          align-items: center;
          gap: 12px;
          font-size: 13px;
          color: #526982;
          overflow-wrap: anywhere;
        }

        .ac-modal-detail svg {
          color: var(--primary);
          flex-shrink: 0;
        }

        /* TABLET RESPONSIVENESS */

        @media (max-width: 1250px) {
          .ac-stats-grid {
            grid-template-columns: repeat(2, minmax(0, 1fr));
          }

          .ac-analytics-grid {
            grid-template-columns: 1.3fr 1fr;
          }

          .ac-analytics-grid > :last-child {
            grid-column: span 2;
          }

          .ac-map {
            height: 170px;
          }
        }

        @media (max-width: 950px) {
          .ac-bottom-grid {
            grid-template-columns: 1fr;
          }

          .ac-analytics-grid {
            grid-template-columns: 1fr 1fr;
          }

          .ac-analytics-grid > :first-child {
            grid-column: span 2;
          }

          .ac-analytics-grid > :last-child {
            grid-column: span 2;
          }
        }

        /* MOBILE RESPONSIVENESS */

        @media (max-width: 650px) {
          .admin-customer {
            padding: 15px 12px;
          }

          .ac-page-heading {
            align-items: flex-start;
            flex-direction: column;
          }

          .ac-page-heading h1 {
            font-size: 28px;
          }

          .ac-page-heading p {
            font-size: 12px;
          }

          .ac-date-button {
            padding: 9px 13px;
            font-size: 11px;
          }

          .ac-stats-grid {
            grid-template-columns: 1fr 1fr;
            gap: 9px;
          }

          .ac-stat-card {
            padding: 12px 9px;
            min-height: 100px;
            gap: 9px;
            border-radius: 15px;
          }

          .ac-stat-icon {
            width: 39px;
            height: 39px;
            min-width: 39px;
          }

          .ac-stat-icon svg {
            width: 19px;
          }

          .ac-stat-content p {
            font-size: 10px;
          }

          .ac-stat-content h2 {
            font-size: 20px;
          }

          .ac-stat-growth {
            font-size: 10px;
          }

          .ac-stat-chart {
            display: none;
          }

          .ac-analytics-grid {
            grid-template-columns: 1fr;
          }

          .ac-analytics-grid > * {
            grid-column: auto !important;
          }

          .ac-panel {
            padding: 14px;
            border-radius: 16px;
          }

          .ac-section-title h3 {
            font-size: 13px;
          }

          .ac-chart-container {
            height: 200px;
            padding-left: 24px;
          }

          .ac-demographics {
            flex-wrap: wrap;
            gap: 15px;
            padding: 10px 0;
          }

          .ac-donut {
            width: 145px;
            height: 145px;
          }

          .ac-legend {
            min-width: 125px;
            gap: 12px;
          }

          .ac-table-panel {
            padding-top: 15px;
          }

          .ac-table-panel > .ac-section-header {
            padding: 0 12px;
            flex-wrap: wrap;
          }

          .ac-table-actions {
            width: 100%;
            flex-wrap: wrap;
          }

          .ac-table-search {
            flex: 1;
            min-width: 110px;
          }

          .ac-filter-button,
          .ac-export-button {
            padding: 0 9px;
          }

          .ac-table-footer {
            flex-wrap: wrap;
            gap: 12px;
          }

          .ac-signup-panel {
            padding: 15px;
          }
        }

        @media (max-width: 370px) {
          .ac-stat-card {
            flex-direction: column;
            align-items: flex-start;
          }

          .ac-stat-content h2 {
            font-size: 19px;
          }

          .ac-table-actions {
            gap: 5px;
          }
        }

      `}</style>

      {/* ==============================
          PAGE HEADING
      ============================== */}

      <motion.div
        className="ac-page-heading"
        initial={{ opacity: 0, y: 15 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.1 }}
      >
        <div>
          <h1>Customers</h1>

          <p>
            Manage and monitor your platform customers{" "}
            <Users
              size={18}
              color={primary}
              style={{
                display: "inline",
                verticalAlign: "middle",
              }}
            />
          </p>
        </div>

        <select
          className="ac-date-button"
          value={dateRange}
          onChange={(e) => setDateRange(e.target.value)}
          aria-label="Select date range"
        >
          <option>Last 7 days</option>
          <option>Last 30 days</option>
          <option>Last 90 days</option>
          <option>This year</option>
        </select>
      </motion.div>

      {/* ==============================
          STATISTICS CARDS
      ============================== */}

      <motion.div
        className="ac-stats-grid"
        variants={containerVariants}
        initial="hidden"
        animate="visible"
      >
        {stats.map((stat) => {
          const Icon = stat.icon;

          return (
            <motion.div
              className="ac-stat-card"
              key={stat.title}
              variants={itemVariants}
              whileHover={{ y: -5, scale: 1.01 }}
              transition={{ duration: 0.25 }}
            >
              <div
                className="ac-stat-icon"
                style={{ background: stat.color }}
              >
                <Icon size={27} fill="currentColor" />
              </div>

              <div className="ac-stat-content">
                <p>{stat.title}</p>
                <h2>{stat.value}</h2>

                <div className="ac-stat-growth">
                  <TrendingUp size={15} />
                  {stat.growth}
                </div>
              </div>

              <div className="ac-stat-chart">
                <Sparkline
                  data={stat.chart}
                  color={stat.color}
                />
              </div>
            </motion.div>
          );
        })}
      </motion.div>

      {/* ==============================
          ANALYTICS SECTION
      ============================== */}

      <motion.div
        className="ac-analytics-grid"
        variants={containerVariants}
        initial="hidden"
        animate="visible"
      >
        {/* CUSTOMER GROWTH */}

        <motion.div
          className="ac-panel"
          variants={itemVariants}
        >
          <SectionHeader
            icon={BarChart3}
            title="Customer Growth"
            action={
              <select
                className="ac-select"
                value={dateRange}
                onChange={(e) => setDateRange(e.target.value)}
              >
                <option>Last 7 days</option>
                <option>Last 30 days</option>
                <option>Last 90 days</option>
                <option>This year</option>
              </select>
            }
          />

          <div className="ac-chart-container">
            <div className="ac-chart-tooltip">
              <span style={{ color: primary }}>●</span>{" "}
              12,450 Customers
            </div>

            <GrowthChart
              data={growthData}
              labels={chartLabels}
            />
          </div>
        </motion.div>

        {/* CUSTOMER DEMOGRAPHICS */}

        <motion.div
          className="ac-panel"
          variants={itemVariants}
        >
          <SectionHeader
            icon={Users}
            title="Customer Demographics"
          />

          <div className="ac-demographics">
            <motion.div
              className="ac-donut"
              initial={{ rotate: -90, scale: 0.7 }}
              animate={{ rotate: 0, scale: 1 }}
              transition={{ duration: 1, ease: "easeOut" }}
            >
              <div className="ac-donut-center">
                <strong>12,450</strong>
                <span>Total</span>
              </div>
            </motion.div>

            <div className="ac-legend">
              {demographics.map((item) => (
                <div
                  className="ac-legend-item"
                  key={item.age}
                >
                  <div className="ac-legend-label">
                    <span
                      className="ac-legend-dot"
                      style={{ background: item.color }}
                    />
                    {item.age}
                  </div>

                  <strong>{item.percentage}%</strong>
                </div>
              ))}
            </div>
          </div>
        </motion.div>

        {/* TOP LOCATIONS */}

        <motion.div
          className="ac-panel"
          variants={itemVariants}
        >
          <SectionHeader
            icon={MapPin}
            title="Top Locations"
            action={
              <button
                className="ac-view-all"
                onClick={() => {
                  setStatusFilter("All");
                  setTableSearch("");
                  setCurrentPage(1);
                }}
              >
                View all <ArrowRight size={14} />
              </button>
            }
          />

          <div className="ac-map">
            <div className="ac-map-shape" />

            <MapPin
              className="ac-map-pin one"
              size={19}
              fill={primary}
            />

            <MapPin
              className="ac-map-pin two"
              size={17}
              fill={primary}
            />

            <MapPin
              className="ac-map-pin three"
              size={17}
              fill={primary}
            />

            <MapPin
              className="ac-map-pin four"
              size={17}
              fill={primary}
            />

            <span className="ac-map-label">Nigeria</span>
          </div>

          <div className="ac-location-list">
            {locations.map((location) => (
              <div
                className="ac-location-item"
                key={location.name}
              >
                <div className="ac-location-name">
                  <span
                    className="ac-legend-dot"
                    style={{ background: location.color }}
                  />

                  {location.name}
                </div>

                <strong>{location.percentage}</strong>
              </div>
            ))}
          </div>
        </motion.div>
      </motion.div>

      {/* ==============================
          CUSTOMER TABLE AND SIGNUPS
      ============================== */}

      <motion.div
        className="ac-bottom-grid"
        variants={containerVariants}
        initial="hidden"
        animate="visible"
      >
        {/* ALL CUSTOMERS TABLE */}

        <motion.div
          className="ac-panel ac-table-panel"
          variants={itemVariants}
        >
          <div className="ac-section-header">
            <div className="ac-section-title">
              <Users
                size={23}
                color={primary}
                fill={primary}
              />

              <h3>All Customers</h3>
            </div>

            <div className="ac-table-actions">
              <div className="ac-table-search">
                <Search size={16} />

                <input
                  type="text"
                  placeholder="Search customers..."
                  value={tableSearch}
                  onChange={(e) => {
                    setTableSearch(e.target.value);
                    setCurrentPage(1);
                  }}
                />
              </div>

              <button
                className="ac-filter-button"
                onClick={() => setShowFilters(!showFilters)}
              >
                <Filter size={14} />
                Filter
                <ChevronDown size={13} />
              </button>

              <button
                className="ac-export-button"
                onClick={exportCustomers}
              >
                <ArrowDownToLine size={14} />
                Export
              </button>
            </div>
          </div>

          {/* FILTER OPTIONS */}

          <AnimatePresence>
            {showFilters && (
              <motion.div
                initial={{ opacity: 0, height: 0 }}
                animate={{ opacity: 1, height: "auto" }}
                exit={{ opacity: 0, height: 0 }}
                style={{
                  display: "flex",
                  alignItems: "center",
                  gap: 10,
                  padding: "8px 17px 14px",
                  flexWrap: "wrap",
                  overflow: "hidden",
                }}
              >
                <SlidersHorizontal
                  size={16}
                  color={primary}
                />

                <span style={{ fontSize: 12, fontWeight: 650 }}>
                  Status:
                </span>

                {["All", "Active", "Pending", "Inactive"].map(
                  (status) => (
                    <button
                      key={status}
                      onClick={() => {
                        setStatusFilter(status);
                        setCurrentPage(1);
                      }}
                      style={{
                        border: "1px solid",
                        borderColor:
                          statusFilter === status
                            ? primary
                            : "#e7e7e7",
                        background:
                          statusFilter === status
                            ? "#fff0e3"
                            : "white",
                        color:
                          statusFilter === status
                            ? primary
                            : navy,
                        borderRadius: 20,
                        padding: "6px 12px",
                        fontSize: 11,
                        cursor: "pointer",
                        fontWeight: 650,
                      }}
                    >
                      {status}
                    </button>
                  )
                )}
              </motion.div>
            )}
          </AnimatePresence>

          {/* CUSTOMER DATA */}

          <div className="ac-table-wrapper">
            <table className="ac-table">
              <thead>
                <tr>
                  <th>Avatar</th>
                  <th>Name</th>
                  <th>Email</th>
                  <th>Phone</th>
                  <th>Location</th>
                  <th>Join Date</th>
                  <th>Status</th>
                  <th>Action</th>
                </tr>
              </thead>

              <tbody>
                <AnimatePresence mode="popLayout">
                  {paginatedCustomers.map((customer) => (
                    <motion.tr
                      key={customer.id}
                      initial={{ opacity: 0, x: -10 }}
                      animate={{ opacity: 1, x: 0 }}
                      exit={{ opacity: 0, x: 10 }}
                      layout
                    >
                      <td>
                        <img
                          className="ac-customer-avatar"
                          src={customer.avatar}
                          alt={customer.name}
                        />
                      </td>

                      <td>
                        <strong>{customer.name}</strong>
                      </td>

                      <td>{customer.email}</td>

                      <td>{customer.phone}</td>

                      <td>
                        <span
                          style={{
                            display: "flex",
                            alignItems: "center",
                            gap: 5,
                          }}
                        >
                          <MapPin size={14} color={primary} />
                          {customer.location}
                        </span>
                      </td>

                      <td>{customer.joinDate}</td>

                      <td>
                        <span
                          className={`ac-status ${customer.status.toLowerCase()}`}
                        >
                          {customer.status}
                        </span>
                      </td>

                      <td className="ac-action-cell">
                        <button
                          className="ac-action-button"
                          aria-label={`Actions for ${customer.name}`}
                          onClick={() =>
                            setActiveMenu(
                              activeMenu === customer.id
                                ? null
                                : customer.id
                            )
                          }
                        >
                          <MoreVertical size={19} />
                        </button>

                        <AnimatePresence>
                          {activeMenu === customer.id && (
                            <motion.div
                              className="ac-action-menu"
                              initial={{
                                opacity: 0,
                                scale: 0.9,
                                y: -5,
                              }}
                              animate={{
                                opacity: 1,
                                scale: 1,
                                y: 0,
                              }}
                              exit={{
                                opacity: 0,
                                scale: 0.9,
                              }}
                            >
                              <button
                                onClick={() => {
                                  setSelectedCustomer(customer);
                                  setActiveMenu(null);
                                }}
                              >
                                <Eye size={14} />
                                View details
                              </button>

                              <button
                                onClick={() => {
                                  setSelectedCustomer(customer);
                                  setActiveMenu(null);
                                }}
                              >
                                <Mail size={14} />
                                Customer info
                              </button>

                              <button
                                onClick={() => {
                                  setActiveMenu(null);

                                  setStatusFilter(
                                    customer.status
                                  );

                                  setCurrentPage(1);
                                }}
                              >
                                <Filter size={14} />
                                Filter status
                              </button>
                            </motion.div>
                          )}
                        </AnimatePresence>
                      </td>
                    </motion.tr>
                  ))}
                </AnimatePresence>
              </tbody>
            </table>

            {paginatedCustomers.length === 0 && (
              <div className="ac-empty">
                <Users
                  size={30}
                  style={{ marginBottom: 10 }}
                />

                <p>No customers found.</p>
              </div>
            )}
          </div>

          {/* PAGINATION */}

          <div className="ac-table-footer">
            <span>
              Showing{" "}
              {filteredCustomers.length === 0
                ? 0
                : (currentPage - 1) * pageSize + 1}
              {" - "}
              {Math.min(
                currentPage * pageSize,
                filteredCustomers.length
              )}
              {" "}of {filteredCustomers.length} customers
            </span>

            <div className="ac-pagination">
              <button
                className="ac-page-btn"
                disabled={currentPage === 1}
                onClick={() =>
                  setCurrentPage((page) =>
                    Math.max(1, page - 1)
                  )
                }
              >
                <ChevronLeft size={15} />
              </button>

              {Array.from(
                { length: totalPages },
                (_, index) => index + 1
              ).map((page) => (
                <button
                  key={page}
                  className={`ac-page-btn ${
                    currentPage === page ? "active" : ""
                  }`}
                  onClick={() => setCurrentPage(page)}
                >
                  {page}
                </button>
              ))}

              <button
                className="ac-page-btn"
                disabled={currentPage === totalPages}
                onClick={() =>
                  setCurrentPage((page) =>
                    Math.min(totalPages, page + 1)
                  )
                }
              >
                <ChevronRight size={15} />
              </button>
            </div>
          </div>
        </motion.div>

        {/* RECENT SIGNUPS */}

        <motion.div
          className="ac-panel ac-signup-panel"
          variants={itemVariants}
        >
          <SectionHeader
            icon={Clock3}
            title="Recent Signups"
            action={
              <button
                className="ac-view-all"
                onClick={() => {
                  setStatusFilter("All");
                  setTableSearch("");
                  setCurrentPage(1);
                }}
              >
                View all <ArrowRight size={14} />
              </button>
            }
          />

          <div className="ac-signup-list">
            {recentSignups.map((signup, index) => (
              <motion.div
                className="ac-signup-item"
                key={signup.name}
                initial={{ opacity: 0, x: 15 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: index * 0.08 }}
                whileHover={{ x: 4 }}
              >
                <img
                  src={signup.avatar}
                  alt={signup.name}
                />

                <div className="ac-signup-info">
                  <strong>{signup.name}</strong>
                </div>

                <span>{signup.time}</span>
              </motion.div>
            ))}
          </div>

          <div
            style={{
              marginTop: 15,
              padding: 14,
              borderRadius: 14,
              background: "#fff5ec",
              display: "flex",
              alignItems: "center",
              gap: 12,
            }}
          >
            <div
              style={{
                width: 39,
                height: 39,
                borderRadius: "50%",
                background: primary,
                color: "white",
                display: "grid",
                placeItems: "center",
                flexShrink: 0,
              }}
            >
              <UserPlus size={19} />
            </div>

            <div>
              <strong style={{ fontSize: 12 }}>
                Growing community!
              </strong>

              <p
                style={{
                  fontSize: 10,
                  color: "#64748b",
                  margin: "4px 0 0",
                }}
              >
                More customers are joining <span className="text-orange-500">CRAFTINET</span>.
              </p>
            </div>
          </div>
        </motion.div>
      </motion.div>

      {/* ==============================
          CUSTOMER DETAILS MODAL
      ============================== */}

      <AnimatePresence>
        {selectedCustomer && (
          <motion.div
            className="ac-modal-backdrop"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setSelectedCustomer(null)}
          >
            <motion.div
              className="ac-customer-modal"
              initial={{
                opacity: 0,
                scale: 0.9,
                y: 20,
              }}
              animate={{
                opacity: 1,
                scale: 1,
                y: 0,
              }}
              exit={{
                opacity: 0,
                scale: 0.9,
                y: 20,
              }}
              onClick={(e) => e.stopPropagation()}
            >
              <div className="ac-modal-header">
                <h3>Customer Details</h3>

                <button
                  className="ac-modal-close"
                  aria-label="Close modal"
                  onClick={() => setSelectedCustomer(null)}
                >
                  <X size={17} />
                </button>
              </div>

              <img
                className="ac-modal-avatar"
                src={selectedCustomer.avatar}
                alt={selectedCustomer.name}
              />

              <div className="ac-modal-name">
                {selectedCustomer.name}
              </div>

              <div style={{ textAlign: "center" }}>
                <span
                  className={`ac-status ${selectedCustomer.status.toLowerCase()}`}
                >
                  {selectedCustomer.status}
                </span>
              </div>

              <div className="ac-modal-details">
                <div className="ac-modal-detail">
                  <Mail size={18} />
                  {selectedCustomer.email}
                </div>

                <div className="ac-modal-detail">
                  <Phone size={18} />
                  {selectedCustomer.phone}
                </div>

                <div className="ac-modal-detail">
                  <MapPin size={18} />
                  {selectedCustomer.location}, Nigeria
                </div>

                <div className="ac-modal-detail">
                  <CalendarDays size={18} />
                  Joined {selectedCustomer.joinDate}
                </div>
              </div>

              <button
                className="ac-export-button"
                style={{
                  width: "100%",
                  height: 43,
                  marginTop: 24,
                  borderRadius: 11,
                }}
                onClick={() => setSelectedCustomer(null)}
              >
                Close Details
              </button>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

export default AdminCustomer;
