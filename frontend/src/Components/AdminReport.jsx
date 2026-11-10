
import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  Search,
  CalendarDays,
  ChevronDown,
  TrendingUp,
  BarChart3,
  CalendarCheck,
  Users,
  Store,
  Trophy,
  ArrowRight,
  Download,
  Shirt,
  Camera,
  Flower2,
  Utensils,
  Sparkles,
  X,
  CheckCircle2,
} from "lucide-react";

const AdminReport = () => {
  const [activeTab, setActiveTab] = useState("Revenue");
  const [dateRange, setDateRange] = useState("Last 30 days");
  const [search, setSearch] = useState("");
  const [showAllServices, setShowAllServices] = useState(false);
  const [downloadMessage, setDownloadMessage] = useState("");

  // Dashboard statistics
  const stats = [
    {
      title: "Total Revenue",
      value: "₦4,560,000",
      growth: "+18.2%",
      icon: BarChart3,
      color: "#ff720b",
      chart: "0,37 18,20 35,26 53,10 70,16 88,2",
    },
    {
      title: "Total Bookings",
      value: "2,342",
      growth: "+16.7%",
      icon: CalendarCheck,
      color: "#073d69",
      chart: "0,38 18,18 35,26 53,9 70,15 88,0",
    },
    {
      title: "Total Customers",
      value: "1,245",
      growth: "+12.5%",
      icon: Users,
      color: "#ff720b",
      chart: "0,37 18,19 35,27 53,10 70,16 88,2",
    },
    {
      title: "Total Vendors",
      value: "532",
      growth: "+8.2%",
      icon: Store,
      color: "#073d69",
      chart: "0,38 18,17 35,26 53,8 70,15 88,1",
    },
  ];

  // Revenue chart data
  const chartData = {
    Revenue: {
      values: [0.4, 1.3, 0.95, 1.35, 1.95, 1.45, 1.93, 2.42, 1.75, 2.9, 2.42, 2.4, 3.5],
      labels: ["May 1", "May 7", "May 14", "May 21", "May 30"],
      maximum: 4,
      unit: "M",
      tooltip: "₦3.2M",
    },
    Bookings: {
      values: [0.3, 0.9, 0.7, 1.2, 1.7, 1.4, 1.9, 2.1, 1.8, 2.5, 2.2, 2.8, 3.2],
      labels: ["May 1", "May 7", "May 14", "May 21", "May 30"],
      maximum: 4,
      unit: "00",
      tooltip: "3,200",
    },
    Users: {
      values: [0.2, 0.7, 0.6, 1.1, 1.4, 1.2, 1.6, 2.0, 1.7, 2.4, 2.1, 2.7, 3.1],
      labels: ["May 1", "May 7", "May 14", "May 21", "May 30"],
      maximum: 4,
      unit: "00",
      tooltip: "2,800",
    },
  };

  // Report summary
  const categories = [
    { name: "Fashion Design", percentage: 38, color: "#ff790c" },
    { name: "Catering", percentage: 28, color: "#073d69" },
    { name: "Photography", percentage: 20, color: "#ffd1a8" },
    { name: "Decorations", percentage: 8, color: "#38577d" },
    { name: "Others", percentage: 6, color: "#e2e6eb" },
  ];

  // Top performing services
  const services = [
    {
      name: "Fashion Design Services",
      amount: "₦1,250,000",
      growth: "+25%",
      icon: Shirt,
      color: "#ed3154",
    },
    {
      name: "Event Catering",
      amount: "₦980,000",
      growth: "+18%",
      icon: Utensils,
      color: "#ff790c",
    },
    {
      name: "Photography Services",
      amount: "₦870,000",
      growth: "+16%",
      icon: Camera,
      color: "#17202c",
    },
    {
      name: "Event Decoration",
      amount: "₦720,000",
      growth: "+12%",
      icon: Flower2,
      color: "#ff790c",
    },
    {
      name: "Makeup Services",
      amount: "₦540,000",
      growth: "+10%",
      icon: Sparkles,
      color: "#c15a72",
    },
    {
      name: "Event Planning",
      amount: "₦430,000",
      growth: "+9%",
      icon: CalendarDays,
      color: "#073d69",
    },
    {
      name: "Tailoring Services",
      amount: "₦320,000",
      growth: "+7%",
      icon: Shirt,
      color: "#8055bb",
    },
  ];

  // Monthly performance
  const monthlyData = [
    { month: "Jan", bookings: 1.8, revenue: 2.1 },
    { month: "Feb", bookings: 2.0, revenue: 2.25 },
    { month: "Mar", bookings: 1.9, revenue: 2.45 },
    { month: "Apr", bookings: 2.2, revenue: 2.65 },
    { month: "May", bookings: 2.65, revenue: 3.0 },
  ];

  const filteredServices = services.filter((service) =>
    service.name.toLowerCase().includes(search.toLowerCase())
  );

  const displayedServices = showAllServices
    ? filteredServices
    : filteredServices.slice(0, 5);

  // Chart coordinates
  const activeChart = chartData[activeTab];

  const chartPoints = activeChart.values
    .map((value, index) => {
      const x = 30 + (index / (activeChart.values.length - 1)) * 660;
      const y = 165 - (value / activeChart.maximum) * 145;
      return `${x},${y}`;
    })
    .join(" ");

  const chartArea = `30,165 ${chartPoints} 690,165`;

  // Export CSV report
  const downloadCSV = (reportName) => {
    const csvRows = [
      ["CraftConnect - " + reportName],
      ["Report Date", new Date().toLocaleDateString()],
      [],
      ["Service", "Revenue", "Growth"],
      ...services.map((service) => [
        service.name,
        service.amount,
        service.growth,
      ]),
    ];

    const csvContent = csvRows
      .map((row) => row.map((cell) => `"${cell ?? ""}"`).join(","))
      .join("\n");

    const blob = new Blob([csvContent], {
      type: "text/csv;charset=utf-8;",
    });

    const link = document.createElement("a");
    const url = URL.createObjectURL(blob);

    link.href = url;
    link.download = `${reportName.toLowerCase().replace(/\s+/g, "-")}.csv`;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(url);

    setDownloadMessage(`${reportName} downloaded successfully!`);

    setTimeout(() => {
      setDownloadMessage("");
    }, 3000);
  };

  // Animation settings
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { staggerChildren: 0.08 },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.45, ease: "easeOut" },
    },
  };

  const cardStyle = {
    background: "#ffffff",
    border: "1px solid #f4eee9",
    borderRadius: "18px",
    boxShadow: "0 4px 18px rgba(30, 45, 70, 0.035)",
  };

  return (
    <div className="ar-page">
      <style>{`
        .ar-page {
          width: 100%;
          min-height: 100vh;
          padding: 25px;
          box-sizing: border-box;
          background: #fffaf6;
          color: #092b58;
          font-family: Inter, -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif;
          overflow-x: hidden;
        }

        .ar-page * {
          box-sizing: border-box;
        }

        .ar-page button,
        .ar-page input,
        .ar-page select {
          font: inherit;
        }

        .ar-page button {
          cursor: pointer;
        }

        .ar-header {
          display: flex;
          justify-content: space-between;
          align-items: center;
          gap: 20px;
          margin-bottom: 22px;
        }

        .ar-heading h1 {
          font-size: 29px;
          font-weight: 800;
          margin: 5px 0;
          letter-spacing: -0.8px;
        }

        .ar-eyebrow {
          color: #f36b0a;
          font-size: 12px;
          font-weight: 800;
          letter-spacing: .4px;
        }

        .ar-subtitle {
          color: #536b89;
          font-size: 14px;
          margin: 0;
        }

        .ar-date {
          position: relative;
          display: flex;
          align-items: center;
          gap: 9px;
          padding: 12px 15px;
          background: #fff;
          border: 1px solid #f1e9e3;
          border-radius: 30px;
          color: #092b58;
          font-weight: 700;
          font-size: 12px;
          box-shadow: 0 3px 10px rgba(0,0,0,.03);
        }

        .ar-date select {
          appearance: none;
          border: none;
          outline: none;
          background: transparent;
          color: #092b58;
          font-weight: 700;
          cursor: pointer;
          padding-right: 12px;
        }

        .ar-stats {
          display: grid;
          grid-template-columns: repeat(4, minmax(0, 1fr));
          gap: 15px;
          margin-bottom: 18px;
        }

        .ar-stat {
          min-width: 0;
          padding: 17px;
          display: flex;
          align-items: center;
          gap: 14px;
          overflow: hidden;
        }

        .ar-stat-icon {
          width: 62px;
          height: 62px;
          flex-shrink: 0;
          border-radius: 50%;
          display: flex;
          align-items: center;
          justify-content: center;
          color: white;
        }

        .ar-stat-info {
          min-width: 0;
          flex: 1;
        }

        .ar-stat-info p {
          margin: 0 0 5px;
          font-size: 13px;
          font-weight: 600;
          white-space: nowrap;
        }

        .ar-stat-info h2 {
          font-size: 21px;
          margin: 0 0 5px;
          font-weight: 800;
          white-space: nowrap;
        }

        .ar-growth {
          display: flex;
          align-items: center;
          gap: 4px;
          color: #09a63b;
          font-size: 12px;
          font-weight: 800;
        }

        .ar-mini-chart {
          width: 85px;
          height: 50px;
          flex-shrink: 0;
          align-self: flex-end;
        }

        .ar-main-grid {
          display: grid;
          grid-template-columns: 1.42fr 1fr;
          gap: 15px;
          margin-bottom: 17px;
        }

        .ar-panel {
          min-width: 0;
          padding: 20px;
        }

        .ar-panel-heading {
          display: flex;
          align-items: center;
          justify-content: space-between;
          gap: 12px;
          margin-bottom: 20px;
        }

        .ar-panel-title {
          display: flex;
          align-items: center;
          gap: 11px;
          font-size: 16px;
          font-weight: 800;
          margin: 0;
        }

        .ar-panel-title svg {
          color: #ff790c;
          flex-shrink: 0;
        }

        .ar-tabs {
          display: flex;
          align-items: center;
          background: #faf8f6;
          padding: 3px;
          border-radius: 30px;
          gap: 2px;
        }

        .ar-tab {
          border: none;
          padding: 9px 15px;
          background: transparent;
          color: #17385e;
          font-size: 12px;
          font-weight: 700;
          border-radius: 25px;
          transition: .2s ease;
        }

        .ar-tab.active {
          background: #ff790c;
          color: #fff;
          box-shadow: 0 3px 9px rgba(255,121,12,.2);
        }

        .ar-tab:hover:not(.active) {
          background: #fff0e4;
        }

        .ar-chart-wrap {
          width: 100%;
          position: relative;
        }

        .ar-line-chart {
          width: 100%;
          height: 220px;
          display: block;
          overflow: visible;
        }

        .ar-axis-label {
          font-size: 11px;
          fill: #17385e;
          font-weight: 600;
        }

        .ar-tooltip {
          position: absolute;
          top: 1px;
          right: 10px;
          background: white;
          padding: 9px 13px;
          border-radius: 12px;
          box-shadow: 0 3px 15px rgba(0,0,0,.09);
          text-align: center;
          z-index: 2;
        }

        .ar-tooltip strong {
          display: block;
          font-size: 13px;
        }

        .ar-tooltip span {
          font-size: 10px;
          color: #61738b;
        }

        .ar-donut-content {
          display: flex;
          justify-content: space-around;
          align-items: center;
          gap: 20px;
          min-height: 210px;
        }

        .ar-donut {
          width: 195px;
          height: 195px;
          flex-shrink: 0;
          border-radius: 50%;
          position: relative;
          display: flex;
          justify-content: center;
          align-items: center;
          transition: transform .4s ease;
        }

        .ar-donut:hover {
          transform: rotate(8deg);
        }

        .ar-donut-center {
          width: 115px;
          height: 115px;
          background: white;
          border-radius: 50%;
          position: absolute;
          display: flex;
          align-items: center;
          justify-content: center;
          flex-direction: column;
        }

        .ar-donut-center strong {
          font-size: 25px;
          font-weight: 800;
        }

        .ar-donut-center span {
          font-size: 13px;
          font-weight: 700;
        }

        .ar-legend {
          flex: 1;
          min-width: 130px;
        }

        .ar-legend-item {
          display: flex;
          justify-content: space-between;
          align-items: center;
          gap: 10px;
          margin: 16px 0;
          font-size: 13px;
        }

        .ar-legend-name {
          display: flex;
          align-items: center;
          gap: 10px;
        }

        .ar-dot {
          width: 12px;
          height: 12px;
          flex-shrink: 0;
          border-radius: 50%;
        }

        .ar-legend-item strong {
          font-weight: 800;
        }

        .ar-bottom-grid {
          display: grid;
          grid-template-columns: 1.15fr 1.4fr .85fr;
          gap: 15px;
          align-items: stretch;
        }

        .ar-service-panel,
        .ar-monthly-panel,
        .ar-export-panel {
          min-width: 0;
          overflow: hidden;
        }

        .ar-service-header {
          padding: 19px 17px 15px;
          border-bottom: 1px solid #f0efed;
        }

        .ar-service-header .ar-panel-heading {
          margin: 0;
        }

        .ar-view-all {
          border: none;
          background: transparent;
          color: #f36b0a;
          display: flex;
          align-items: center;
          gap: 5px;
          font-size: 12px;
          font-weight: 700;
          white-space: nowrap;
        }

        .ar-service-list {
          padding: 3px 16px 10px;
        }

        .ar-service-row {
          display: grid;
          grid-template-columns: 20px 30px minmax(0, 1fr) auto auto;
          align-items: center;
          gap: 9px;
          padding: 12px 0;
          border-bottom: 1px solid #f5f3f0;
          font-size: 12px;
        }

        .ar-service-row:last-child {
          border-bottom: none;
        }

        .ar-service-rank {
          font-weight: 800;
        }

        .ar-service-icon {
          width: 29px;
          height: 29px;
          display: flex;
          align-items: center;
          justify-content: center;
        }

        .ar-service-name {
          font-weight: 650;
          overflow: hidden;
          text-overflow: ellipsis;
          white-space: nowrap;
        }

        .ar-service-amount {
          font-weight: 800;
          white-space: nowrap;
        }

        .ar-service-growth {
          color: #09a63b;
          font-weight: 800;
          white-space: nowrap;
        }

        .ar-monthly-panel {
          padding: 20px 18px;
        }

        .ar-chart-legend {
          display: flex;
          gap: 17px;
          flex-wrap: wrap;
          font-size: 11px;
          font-weight: 600;
        }

        .ar-chart-legend span {
          display: flex;
          align-items: center;
          gap: 6px;
        }

        .ar-monthly-chart {
          height: 225px;
          display: flex;
          align-items: flex-end;
          justify-content: space-around;
          gap: 10px;
          padding: 15px 5px 0 30px;
          position: relative;
          background: repeating-linear-gradient(
            to bottom,
            transparent 0,
            transparent 43px,
            #edf0f4 44px,
            transparent 45px
          );
        }

        .ar-y-axis {
          position: absolute;
          left: 0;
          top: 9px;
          height: 190px;
          display: flex;
          flex-direction: column;
          justify-content: space-between;
          font-size: 11px;
          font-weight: 700;
          color: #17385e;
        }

        .ar-month-group {
          flex: 1;
          display: flex;
          align-items: flex-end;
          justify-content: center;
          gap: 5px;
          height: 100%;
          position: relative;
        }

        .ar-bar {
          width: min(29px, 40%);
          border-radius: 5px 5px 0 0;
          transition: height .5s ease, opacity .2s;
          transform-origin: bottom;
        }

        .ar-bar:hover {
          opacity: .75;
        }

        .ar-month-label {
          position: absolute;
          bottom: -25px;
          font-size: 12px;
          font-weight: 600;
          white-space: nowrap;
        }

        .ar-export-panel {
          padding: 20px 17px;
        }

        .ar-export-description {
          font-size: 13px;
          color: #536b89;
          margin: -12px 0 17px;
        }

        .ar-export-options {
          display: grid;
          grid-template-columns: 1fr 1fr;
          gap: 9px;
          margin-bottom: 20px;
        }

        .ar-export-option {
          border: 1px solid #f1e6df;
          background: #fff;
          color: #092b58;
          border-radius: 30px;
          padding: 10px 8px;
          display: flex;
          align-items: center;
          justify-content: center;
          gap: 7px;
          font-size: 11px;
          font-weight: 700;
          white-space: nowrap;
          box-shadow: 0 2px 5px rgba(0,0,0,.03);
          transition: .2s ease;
        }

        .ar-export-option svg {
          color: #ff790c;
          flex-shrink: 0;
        }

        .ar-export-option:hover {
          border-color: #ff790c;
          background: #fff7f0;
          transform: translateY(-2px);
        }

        .ar-download-all {
          width: 100%;
          border: none;
          border-radius: 30px;
          padding: 14px 10px;
          background: linear-gradient(110deg, #ff790c, #ff5c00);
          color: white;
          font-weight: 700;
          font-size: 12px;
          display: flex;
          justify-content: center;
          align-items: center;
          gap: 9px;
          box-shadow: 0 5px 12px rgba(255,121,12,.16);
          transition: .25s ease;
        }

        .ar-download-all:hover {
          transform: translateY(-3px);
          box-shadow: 0 8px 18px rgba(255,121,12,.25);
        }

        .ar-search {
          display: flex;
          align-items: center;
          gap: 8px;
          background: #fff;
          border: 1px solid #f0e9e4;
          border-radius: 30px;
          padding: 9px 12px;
          margin: 0 16px 5px;
        }

        .ar-search input {
          width: 100%;
          border: none;
          outline: none;
          color: #092b58;
          font-size: 12px;
          background: transparent;
        }

        .ar-toast {
          position: fixed;
          right: 25px;
          bottom: 25px;
          z-index: 1000;
          display: flex;
          align-items: center;
          gap: 10px;
          background: #092b58;
          color: white;
          padding: 14px 20px;
          border-radius: 12px;
          box-shadow: 0 8px 25px rgba(0,0,0,.15);
          font-size: 13px;
        }

        .ar-empty {
          padding: 25px 5px;
          text-align: center;
          color: #8290a2;
          font-size: 12px;
        }

        @media (max-width: 1200px) {
          .ar-stats {
            grid-template-columns: repeat(2, minmax(0, 1fr));
          }

          .ar-bottom-grid {
            grid-template-columns: 1fr 1fr;
          }

          .ar-export-panel {
            grid-column: span 2;
          }

          .ar-export-options {
            grid-template-columns: repeat(4, 1fr);
          }
        }

        @media (max-width: 850px) {
          .ar-main-grid {
            grid-template-columns: 1fr;
          }

          .ar-bottom-grid {
            grid-template-columns: 1fr;
          }

          .ar-export-panel {
            grid-column: auto;
          }

          .ar-export-options {
            grid-template-columns: repeat(2, 1fr);
          }
        }

        @media (max-width: 600px) {
          .ar-page {
            padding: 15px 12px;
          }

          .ar-header {
            align-items: flex-start;
            flex-direction: column;
            gap: 14px;
          }

          .ar-heading h1 {
            font-size: 24px;
          }

          .ar-stats {
            grid-template-columns: 1fr 1fr;
            gap: 9px;
          }

          .ar-stat {
            padding: 12px 9px;
            gap: 9px;
          }

          .ar-stat-icon {
            width: 42px;
            height: 42px;
          }

          .ar-stat-icon svg {
            width: 21px;
          }

          .ar-stat-info p {
            font-size: 10px;
          }

          .ar-stat-info h2 {
            font-size: 15px;
          }

          .ar-growth {
            font-size: 10px;
          }

          .ar-mini-chart {
            display: none;
          }

          .ar-panel {
            padding: 14px 11px;
          }

          .ar-panel-heading {
            flex-wrap: wrap;
            margin-bottom: 15px;
          }

          .ar-panel-title {
            font-size: 14px;
          }

          .ar-tabs {
            width: 100%;
            justify-content: space-between;
          }

          .ar-tab {
            flex: 1;
            padding: 9px 7px;
          }

          .ar-line-chart {
            height: 180px;
          }

          .ar-donut-content {
            flex-direction: column;
            padding: 8px 0;
          }

          .ar-donut {
            width: 175px;
            height: 175px;
          }

          .ar-donut-center {
            width: 105px;
            height: 105px;
          }

          .ar-legend {
            width: 100%;
          }

          .ar-legend-item {
            margin: 12px 0;
          }

          .ar-service-row {
            grid-template-columns: 17px 25px minmax(0, 1fr) auto;
            gap: 6px;
            font-size: 10px;
          }

          .ar-service-icon {
            width: 24px;
          }

          .ar-service-icon svg {
            width: 20px;
          }

          .ar-service-amount {
            font-size: 10px;
          }

          .ar-service-growth {
            display: none;
          }

          .ar-chart-legend {
            gap: 10px;
          }

          .ar-monthly-chart {
            height: 195px;
          }

          .ar-export-options {
            grid-template-columns: 1fr 1fr;
          }

          .ar-export-option {
            font-size: 10px;
          }
        }

        @media (prefers-reduced-motion: reduce) {
          .ar-page *,
          .ar-page *::before,
          .ar-page *::after {
            animation-duration: 0.01ms !important;
            transition-duration: 0.01ms !important;
          }
        }
      `}</style>

      <motion.div
        variants={containerVariants}
        initial="hidden"
        animate="visible"
      >
        {/* PAGE HEADER */}
        <motion.div className="ar-header" variants={itemVariants}>
          <div className="ar-heading">
            <span className="ar-eyebrow">
              ANALYTICS & REPORTS&nbsp; ●
            </span>
            <h1>Reports Dashboard</h1>
            <p className="ar-subtitle">
              Get detailed insights and generate reports.
            </p>
          </div>

          <div className="ar-date">
            <CalendarDays size={19} color="#092b58" />
            <select
              value={dateRange}
              onChange={(e) => setDateRange(e.target.value)}
              aria-label="Select report date range"
            >
              <option>Last 7 days</option>
              <option>Last 30 days</option>
              <option>Last 90 days</option>
              <option>This year</option>
              <option>All time</option>
            </select>
            <ChevronDown size={15} />
          </div>
        </motion.div>

        {/* STATISTICS CARDS */}
        <motion.div className="ar-stats" variants={containerVariants}>
          {stats.map((stat, index) => {
            const Icon = stat.icon;

            return (
              <motion.div
                key={stat.title}
                className="ar-stat"
                style={cardStyle}
                variants={itemVariants}
                whileHover={{
                  y: -5,
                  boxShadow: "0 10px 25px rgba(30,45,70,.08)",
                }}
              >
                <div
                  className="ar-stat-icon"
                  style={{ background: stat.color }}
                >
                  <Icon size={29} strokeWidth={2.5} />
                </div>

                <div className="ar-stat-info">
                  <p>{stat.title}</p>
                  <h2>{stat.value}</h2>
                  <div className="ar-growth">
                    <TrendingUp size={15} />
                    {stat.growth}
                  </div>
                </div>

                <svg
                  className="ar-mini-chart"
                  viewBox="0 0 90 45"
                  fill="none"
                >
                  <defs>
                    <linearGradient
                      id={`mini-gradient-${index}`}
                      x1="0"
                      y1="0"
                      x2="0"
                      y2="1"
                    >
                      <stop
                        offset="0%"
                        stopColor={stat.color}
                        stopOpacity=".2"
                      />
                      <stop
                        offset="100%"
                        stopColor={stat.color}
                        stopOpacity="0"
                      />
                    </linearGradient>
                  </defs>
                  <polygon
                    points={`0,45 ${stat.chart} 90,45`}
                    fill={`url(#mini-gradient-${index})`}
                  />
                  <polyline
                    points={stat.chart}
                    stroke={stat.color}
                    strokeWidth="1.8"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                </svg>
              </motion.div>
            );
          })}
        </motion.div>

        {/* MAIN ANALYTICS */}
        <div className="ar-main-grid">

          {/* REVENUE ANALYTICS */}
          <motion.section
            className="ar-panel"
            style={cardStyle}
            variants={itemVariants}
          >
            <div className="ar-panel-heading">
              <h3 className="ar-panel-title">
                <BarChart3 size={23} strokeWidth={2.8} />
                Revenue Analytics
              </h3>

              <div className="ar-tabs">
                {["Revenue", "Bookings", "Users"].map((tab) => (
                  <button
                    key={tab}
                    className={`ar-tab ${activeTab === tab ? "active" : ""}`}
                    onClick={() => setActiveTab(tab)}
                  >
                    {tab}
                  </button>
                ))}
              </div>
            </div>

            <AnimatePresence mode="wait">
              <motion.div
                key={activeTab}
                className="ar-chart-wrap"
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -8 }}
                transition={{ duration: 0.25 }}
              >
                <div className="ar-tooltip">
                  <strong>{activeChart.tooltip}</strong>
                  <span>May 30</span>
                </div>

                <svg
                  className="ar-line-chart"
                  viewBox="0 0 720 210"
                  preserveAspectRatio="none"
                >
                  <defs>
                    <linearGradient
                      id="ar-area-gradient"
                      x1="0"
                      y1="0"
                      x2="0"
                      y2="1"
                    >
                      <stop
                        offset="0%"
                        stopColor="#ff790c"
                        stopOpacity=".24"
                      />
                      <stop
                        offset="100%"
                        stopColor="#ff790c"
                        stopOpacity="0"
                      />
                    </linearGradient>
                  </defs>

                  {[20, 56, 92, 128, 165].map((y, i) => (
                    <g key={y}>
                      <line
                        x1="30"
                        y1={y}
                        x2="690"
                        y2={y}
                        stroke="#edf0f4"
                        strokeWidth="1"
                      />
                      <text
                        x="12"
                        y={y + 4}
                        textAnchor="end"
                        className="ar-axis-label"
                      >
                        {4 - i}{activeChart.unit === "M" ? "M" : "00"}
                      </text>
                    </g>
                  ))}

                  {[30, 140, 250, 360, 470, 580, 690].map((x) => (
                    <line
                      key={x}
                      x1={x}
                      y1="20"
                      x2={x}
                      y2="165"
                      stroke="#f2f3f5"
                      strokeWidth="1"
                    />
                  ))}

                  <polygon
                    points={chartArea}
                    fill="url(#ar-area-gradient)"
                  />

                  <motion.polyline
                    points={chartPoints}
                    fill="none"
                    stroke="#ff790c"
                    strokeWidth="3"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    initial={{ pathLength: 0 }}
                    animate={{ pathLength: 1 }}
                    transition={{ duration: 1.2, ease: "easeInOut" }}
                  />

                  {activeChart.values.map((value, index) => {
                    const x =
                      30 +
                      (index / (activeChart.values.length - 1)) * 660;
                    const y =
                      165 - (value / activeChart.maximum) * 145;

                    return (
                      <circle
                        key={index}
                        cx={x}
                        cy={y}
                        r={index === activeChart.values.length - 1 ? 4.5 : 3.5}
                        fill="#fff"
                        stroke="#ff790c"
                        strokeWidth="2.5"
                      />
                    );
                  })}

                  {activeChart.labels.map((label, index) => {
                    const x = [30, 195, 360, 525, 690][index];

                    return (
                      <text
                        key={label}
                        x={x}
                        y="190"
                        textAnchor="middle"
                        className="ar-axis-label"
                      >
                        {label}
                      </text>
                    );
                  })}
                </svg>
              </motion.div>
            </AnimatePresence>
          </motion.section>

          {/* REPORT SUMMARY */}
          <motion.section
            className="ar-panel"
            style={cardStyle}
            variants={itemVariants}
          >
            <div className="ar-panel-heading">
              <h3 className="ar-panel-title">
                <Users size={23} strokeWidth={2.8} />
                Report Summary
              </h3>
            </div>

            <div className="ar-donut-content">
              <motion.div
                className="ar-donut"
                style={{
                  background:
                    "conic-gradient(#ff790c 0% 38%, #073d69 38% 66%, #ffd1a8 66% 86%, #38577d 86% 94%, #e2e6eb 94% 100%)",
                }}
                initial={{ scale: 0.7, rotate: -90, opacity: 0 }}
                animate={{ scale: 1, rotate: 0, opacity: 1 }}
                transition={{ duration: 0.8 }}
              >
                <div className="ar-donut-center">
                  <strong>2,342</strong>
                  <span>Total</span>
                </div>
              </motion.div>

              <div className="ar-legend">
                {categories.map((category, index) => (
                  <motion.div
                    key={category.name}
                    className="ar-legend-item"
                    initial={{ opacity: 0, x: 15 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: index * 0.08 }}
                  >
                    <div className="ar-legend-name">
                      <span
                        className="ar-dot"
                        style={{ background: category.color }}
                      />
                      <span>{category.name}</span>
                    </div>
                    <strong>{category.percentage}%</strong>
                  </motion.div>
                ))}
              </div>
            </div>
          </motion.section>
        </div>

        {/* BOTTOM DASHBOARD */}
        <div className="ar-bottom-grid">

          {/* TOP PERFORMING SERVICES */}
          <motion.section
            className="ar-service-panel"
            style={cardStyle}
            variants={itemVariants}
          >
            <div className="ar-service-header">
              <div className="ar-panel-heading">
                <h3 className="ar-panel-title">
                  <Trophy size={24} fill="#ff790c" />
                  Top Performing Services
                </h3>

                <button
                  className="ar-view-all"
                  onClick={() => setShowAllServices(!showAllServices)}
                >
                  {showAllServices ? "Show less" : "View all"}
                  <ArrowRight size={15} />
                </button>
              </div>
            </div>

            <div className="ar-search">
              <Search size={15} color="#8b9ab0" />
              <input
                type="text"
                placeholder="Search services..."
                value={search}
                onChange={(e) => setSearch(e.target.value)}
              />
              {search && (
                <button
                  onClick={() => setSearch("")}
                  style={{
                    border: "none",
                    background: "transparent",
                    color: "#8290a2",
                    display: "flex",
                  }}
                >
                  <X size={15} />
                </button>
              )}
            </div>

            <div className="ar-service-list">
              <AnimatePresence mode="popLayout">
                {displayedServices.length > 0 ? (
                  displayedServices.map((service, index) => {
                    const Icon = service.icon;

                    return (
                      <motion.div
                        className="ar-service-row"
                        key={service.name}
                        layout
                        initial={{ opacity: 0, x: -12 }}
                        animate={{ opacity: 1, x: 0 }}
                        exit={{ opacity: 0, x: 12 }}
                        transition={{ duration: 0.25 }}
                      >
                        <span className="ar-service-rank">
                          {index + 1}
                        </span>

                        <span className="ar-service-icon">
                          <Icon
                            size={24}
                            color={service.color}
                            strokeWidth={2.2}
                          />
                        </span>

                        <span className="ar-service-name">
                          {service.name}
                        </span>

                        <span className="ar-service-amount">
                          {service.amount}
                        </span>

                        <span className="ar-service-growth">
                          ↑ {service.growth}
                        </span>
                      </motion.div>
                    );
                  })
                ) : (
                  <div className="ar-empty">
                    No matching services found.
                  </div>
                )}
              </AnimatePresence>
            </div>
          </motion.section>

          {/* MONTHLY PERFORMANCE */}
          <motion.section
            className="ar-monthly-panel"
            style={cardStyle}
            variants={itemVariants}
          >
            <div className="ar-panel-heading">
              <h3 className="ar-panel-title">
                <TrendingUp size={25} strokeWidth={2.8} />
                Monthly Performance
              </h3>

              <div className="ar-chart-legend">
                <span>
                  <i className="ar-dot" style={{ background: "#ff790c" }} />
                  Bookings
                </span>
                <span>
                  <i className="ar-dot" style={{ background: "#073d69" }} />
                  Revenue
                </span>
              </div>
            </div>

            <div className="ar-monthly-chart">
              <div className="ar-y-axis">
                <span>3K</span>
                <span>2K</span>
                <span>1K</span>
                <span>0</span>
              </div>

              {monthlyData.map((month, index) => (
                <div className="ar-month-group" key={month.month}>
                  <motion.div
                    className="ar-bar"
                    style={{ background: "#ff790c" }}
                    initial={{ height: 0 }}
                    animate={{ height: `${(month.bookings / 3) * 100}%` }}
                    transition={{
                      duration: 0.8,
                      delay: index * 0.1,
                      ease: "easeOut",
                    }}
                    title={`Bookings: ${month.bookings}K`}
                  />

                  <motion.div
                    className="ar-bar"
                    style={{ background: "#073d69" }}
                    initial={{ height: 0 }}
                    animate={{ height: `${(month.revenue / 3) * 100}%` }}
                    transition={{
                      duration: 0.8,
                      delay: index * 0.1 + 0.1,
                      ease: "easeOut",
                    }}
                    title={`Revenue: ${month.revenue}K`}
                  />

                  <span className="ar-month-label">{month.month}</span>
                </div>
              ))}
            </div>
          </motion.section>

          {/* EXPORT REPORTS */}
          <motion.section
            className="ar-export-panel"
            style={cardStyle}
            variants={itemVariants}
          >
            <div className="ar-panel-heading">
              <h3 className="ar-panel-title">
                <Download size={24} />
                Export Reports
              </h3>
            </div>

            <p className="ar-export-description">
              Download detailed reports
            </p>

            <div className="ar-export-options">
              <button
                className="ar-export-option"
                onClick={() => downloadCSV("Sales Report")}
              >
                <BarChart3 size={18} />
                Sales Report
              </button>

              <button
                className="ar-export-option"
                onClick={() => downloadCSV("Bookings Report")}
              >
                <CalendarCheck size={18} />
                Bookings Report
              </button>

              <button
                className="ar-export-option"
                onClick={() => downloadCSV("User Report")}
              >
                <Users size={18} />
                User Report
              </button>

              <button
                className="ar-export-option"
                onClick={() => downloadCSV("Vendor Report")}
              >
                <Store size={18} />
                Vendor Report
              </button>
            </div>

            <button
              className="ar-download-all"
              onClick={() => downloadCSV("All Reports")}
            >
              <Download size={17} />
              Download All Reports
            </button>
          </motion.section>
        </div>
      </motion.div>

      {/* DOWNLOAD SUCCESS MESSAGE */}
      <AnimatePresence>
        {downloadMessage && (
          <motion.div
            className="ar-toast"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 20 }}
          >
            <CheckCircle2 size={19} color="#35d477" />
            {downloadMessage}
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

export default AdminReport;
