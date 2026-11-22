
import { useState, useMemo } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  AlertCircle,
  CheckCircle2,
  Clock3,
  XCircle,
  TrendingUp,
  BarChart3,
  PieChart,
  Scale,
  Trophy,
  Search,
  Download,
  MoreVertical,
  Eye,
  Check,
  X,
  Headset,
  ShieldCheck,
  ArrowUpRight,
  RefreshCw,
} from "lucide-react";

// ==========================================
// SAMPLE DISPUTE DATA
// ==========================================

const initialDisputes = [
  {
    id: "DSP-001",
    customer: "Blessing Okafor",
    vendor: "Zainab's Fashion Hub",
    category: "Fashion Design",
    issue: "Service not delivered",
    status: "Open",
    date: "May 28, 2025",
    amount: "₦25,000",
    customerImage: "https://i.pravatar.cc/100?img=47",
    vendorImage: "https://i.pravatar.cc/100?img=44",
    description:
      "The customer reported that the agreed fashion design service was not delivered on the scheduled date.",
  },
  {
    id: "DSP-002",
    customer: "David Martins",
    vendor: "Tolu Events & Decor",
    category: "Events",
    issue: "Refund request",
    status: "In Review",
    date: "May 27, 2025",
    amount: "₦40,000",
    customerImage: "https://i.pravatar.cc/100?img=12",
    vendorImage: "https://i.pravatar.cc/100?img=11",
    description:
      "The customer has requested a refund following a disagreement regarding the event decoration service.",
  },
  {
    id: "DSP-003",
    customer: "Fatima Ibrahim",
    vendor: "Emeka's Photography",
    category: "Photography",
    issue: "Poor quality photos",
    status: "Open",
    date: "May 26, 2025",
    amount: "₦30,000",
    customerImage: "https://i.pravatar.cc/100?img=49",
    vendorImage: "https://i.pravatar.cc/100?img=13",
    description:
      "The customer is dissatisfied with the quality of photographs delivered by the vendor.",
  },
  {
    id: "DSP-004",
    customer: "Chima Duru",
    vendor: "Chioma's Makeup",
    category: "Makeup",
    issue: "Late delivery",
    status: "Resolved",
    date: "May 25, 2025",
    amount: "₦20,000",
    customerImage: "https://i.pravatar.cc/100?img=14",
    vendorImage: "https://i.pravatar.cc/100?img=45",
    description:
      "The vendor arrived later than the agreed appointment time. The dispute has been resolved.",
  },
  {
    id: "DSP-005",
    customer: "Ibrahim Bello",
    vendor: "Bello Tailoring",
    category: "Tailoring",
    issue: "Wrong size delivered",
    status: "Resolved",
    date: "May 24, 2025",
    amount: "₦18,000",
    customerImage: "https://i.pravatar.cc/100?img=15",
    vendorImage: "https://i.pravatar.cc/100?img=68",
    description:
      "The customer received an outfit in the wrong size. The vendor has corrected the issue.",
  },
];

// ==========================================
// COLORS AND ANIMATION
// ==========================================

const C = {
  orange: "#ff7900",
  orangeLight: "#fff0e3",
  navy: "#092d57",
  navyLight: "#164b79",
  green: "#0ba64b",
  red: "#ef4444",
  text: "#102c50",
  muted: "#718096",
  border: "#edf0f4",
};

const fadeUp = {
  hidden: { opacity: 0, y: 20 },
  visible: { opacity: 1, y: 0 },
};

const stagger = {
  hidden: {},
  visible: {
    transition: { staggerChildren: 0.1 },
  },
};

// ==========================================
// REUSABLE STATUS BADGE
// ==========================================

function StatusBadge({ status }) {
  const styles = {
    Open: {
      background: "#ffe5e8",
      color: "#dc2626",
    },
    "In Review": {
      background: "#fff0dc",
      color: "#e66b00",
    },
    Resolved: {
      background: "#ddf8e6",
      color: "#078c3a",
    },
    Escalated: {
      background: "#eee7ff",
      color: "#7444c8",
    },
  };

  return (
    <span
      style={{
        ...styles[status],
        padding: "6px 11px",
        borderRadius: "20px",
        fontSize: "11px",
        fontWeight: 700,
        whiteSpace: "nowrap",
        display: "inline-block",
      }}
    >
      {status}
    </span>
  );
}

// ==========================================
// ANIMATED SVG LINE CHART
// ==========================================

function DisputeChart() {
  const orangePoints =
    "40,180 105,150 170,152 235,105 300,125 365,115 430,80 495,100 560,72 625,52 690,65 755,82 820,48 880,20";

  const bluePoints =
    "40,195 105,170 170,170 235,160 300,168 365,155 430,145 495,122 560,145 625,130 690,108 755,120 820,105 880,78";

  return (
    <div style={{ width: "100%", overflow: "hidden" }}>
      <div className="chart-legend">
        <span><i style={{ background: C.orange }} />Total Disputes</span>
        <span><i style={{ background: C.navy }} />Resolved</span>
      </div>

      <svg
        viewBox="0 0 920 265"
        width="100%"
        style={{ overflow: "visible", display: "block" }}
      >
        {[35, 85, 135, 185, 235].map((y, i) => (
          <g key={i}>
            <line
              x1="45"
              y1={y}
              x2="890"
              y2={y}
              stroke="#edf0f4"
              strokeWidth="1"
            />
            <text
              x="27"
              y={y + 5}
              fontSize="18"
              textAnchor="end"
              fill="#183654"
            >
              {[40, 30, 20, 10, 0][i]}
            </text>
          </g>
        ))}

        {[45, 185, 325, 465, 605, 745, 890].map((x, i) => (
          <line
            key={i}
            x1={x}
            y1="35"
            x2={x}
            y2="235"
            stroke="#f0f2f4"
          />
        ))}

        <defs>
          <linearGradient id="disputeGradient" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#ff7900" stopOpacity=".24" />
            <stop offset="100%" stopColor="#ff7900" stopOpacity="0" />
          </linearGradient>
        </defs>

        <polygon
          points={`40,235 ${orangePoints} 880,235`}
          fill="url(#disputeGradient)"
        />

        <polyline
          points={orangePoints}
          fill="none"
          stroke={C.orange}
          strokeWidth="4"
          strokeLinecap="round"
          strokeLinejoin="round"
        />

        <polyline
          points={bluePoints}
          fill="none"
          stroke={C.navy}
          strokeWidth="4"
          strokeLinecap="round"
          strokeLinejoin="round"
        />

        {orangePoints.split(" ").map((point, i) => {
          const [x, y] = point.split(",");

          return (
            <circle
              key={`orange-${i}`}
              cx={x}
              cy={y}
              r="5"
              fill="white"
              stroke={C.orange}
              strokeWidth="3"
            />
          );
        })}

        {bluePoints.split(" ").map((point, i) => {
          const [x, y] = point.split(",");

          return (
            <circle
              key={`blue-${i}`}
              cx={x}
              cy={y}
              r="5"
              fill="white"
              stroke={C.navy}
              strokeWidth="3"
            />
          );
        })}

        {["May 1", "May 7", "May 14", "May 21", "May 30"].map(
          (label, i) => (
            <text
              key={label}
              x={[45, 235, 430, 625, 890][i]}
              y="258"
              fontSize="17"
              textAnchor="middle"
              fill={C.navy}
            >
              {label}
            </text>
          )
        )}
      </svg>
    </div>
  );
}

// ==========================================
// DOUGHNUT CHART
// ==========================================

function DisputeDonut({ total }) {
  const categories = [
    { name: "Service Quality", value: 40, color: "#ff7900" },
    { name: "Payment Issue", value: 35, color: "#092d57" },
    { name: "Delivery Delay", value: 15, color: "#ffc18e" },
    { name: "Other", value: 10, color: "#405d82" },
  ];

  let current = 0;

  const gradient = categories
    .map((item) => {
      const start = current;
      current += item.value;
      return `${item.color} ${start}% ${current}%`;
    })
    .join(", ");

  return (
    <div className="donut-content">
      <motion.div
        className="donut-chart"
        style={{
          background: `conic-gradient(${gradient})`,
        }}
        initial={{ scale: 0.75, rotate: -90 }}
        animate={{ scale: 1, rotate: 0 }}
        transition={{ duration: 0.8 }}
      >
        <div className="donut-center">
          <h2>{total}</h2>
          <p>Total</p>
        </div>
      </motion.div>

      <div className="donut-legend">
        {categories.map((item) => (
          <div className="legend-row" key={item.name}>
            <div className="legend-label">
              <span
                className="legend-dot"
                style={{ background: item.color }}
              />
              {item.name}
            </div>
            <strong>{item.value}%</strong>
          </div>
        ))}
      </div>
    </div>
  );
}

// ==========================================
// MAIN COMPONENT
// ==========================================

function AdminDispute() {
  const [disputes, setDisputes] = useState(initialDisputes);
  const [search, setSearch] = useState("");
  const [statusFilter, setStatusFilter] = useState("All");
  const [openMenu, setOpenMenu] = useState(null);
  const [selectedDispute, setSelectedDispute] = useState(null);
  const [showDetails, setShowDetails] = useState(false);
  const [period, setPeriod] = useState("This Month");

  // Statistics
  const totalDisputes = disputes.length;

  const resolved = disputes.filter(
    (item) => item.status === "Resolved"
  ).length;

  const pending = disputes.filter(
    (item) => item.status === "In Review"
  ).length;

  const escalated = disputes.filter(
    (item) => item.status === "Escalated"
  ).length;

  const resolutionRate =
    totalDisputes > 0
      ? ((resolved / totalDisputes) * 100).toFixed(1)
      : "0.0";

  // Search and filtering
  const filteredDisputes = useMemo(() => {
    return disputes.filter((item) => {
      const searchText = search.toLowerCase();

      const matchesSearch = [
        item.id,
        item.customer,
        item.vendor,
        item.category,
        item.issue,
      ].some((value) =>
        value.toLowerCase().includes(searchText)
      );

      const matchesStatus =
        statusFilter === "All" || item.status === statusFilter;

      return matchesSearch && matchesStatus;
    });
  }, [disputes, search, statusFilter]);

  // Update status
  const updateStatus = (id, newStatus) => {
    setDisputes((previous) =>
      previous.map((item) =>
        item.id === id
          ? { ...item, status: newStatus }
          : item
      )
    );

    setSelectedDispute((previous) =>
      previous?.id === id
        ? { ...previous, status: newStatus }
        : previous
    );

    setOpenMenu(null);
  };

  // Open details
  const viewDetails = (dispute) => {
    setSelectedDispute(dispute);
    setShowDetails(true);
    setOpenMenu(null);
  };

  // Export CSV
  const exportCSV = () => {
    const headers = [
      "Dispute ID",
      "Customer",
      "Vendor",
      "Category",
      "Issue",
      "Status",
      "Date",
      "Amount",
    ];

    const rows = filteredDisputes.map((item) => [
      item.id,
      item.customer,
      item.vendor,
      item.category,
      item.issue,
      item.status,
      item.date,
      item.amount,
    ]);

    const csvContent = [
      headers.join(","),
      ...rows.map((row) =>
        row.map((value) => `"${value}"`).join(",")
      ),
    ].join("\n");

    const blob = new Blob([csvContent], {
      type: "text/csv;charset=utf-8;",
    });

    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");

    link.href = url;
    link.download = "craftconnect-disputes.csv";
    link.click();

    URL.revokeObjectURL(url);
  };

  // Statistics cards
  const stats = [
    {
      title: "Total Disputes",
      value: totalDisputes,
      change: "+12.5%",
      icon: AlertCircle,
      color: C.orange,
    },
    {
      title: "Resolved",
      value: resolved,
      change: "+8.1%",
      icon: CheckCircle2,
      color: C.navy,
    },
    {
      title: "Pending",
      value: pending,
      change: "+20.0%",
      icon: Clock3,
      color: C.orange,
    },
    {
      title: "Escalated",
      value: escalated,
      change: "+0.0%",
      icon: XCircle,
      color: C.navy,
    },
  ];

  return (
    <div className="admin-dispute">

      <style>{`

        * {
          box-sizing: border-box;
        }

        .admin-dispute {
          width: 100%;
          min-height: 100vh;
          padding: 24px;
          background: #fff9f4;
          color: ${C.text};
          font-family: Inter, Arial, sans-serif;
          overflow-x: hidden;
        }

        .dispute-header {
          display: flex;
          align-items: center;
          justify-content: space-between;
          gap: 15px;
          margin-bottom: 20px;
        }

        .dispute-header h1 {
          font-size: 30px;
          font-weight: 800;
          color: ${C.navy};
          margin: 5px 0;
        }

        .dispute-header p {
          font-size: 15px;
          color: #46617e;
          margin: 0;
        }

        .eyebrow {
          color: ${C.orange};
          font-size: 12px;
          font-weight: 800;
          letter-spacing: .4px;
        }

        .period-select {
          border: 1px solid #f1e6dc;
          background: white;
          border-radius: 25px;
          padding: 11px 15px;
          color: ${C.navy};
          font-size: 12px;
          font-weight: 700;
          outline: none;
          cursor: pointer;
          box-shadow: 0 3px 10px rgba(0,0,0,.04);
        }

        .stats-grid {
          display: grid;
          grid-template-columns: repeat(4, minmax(0,1fr));
          gap: 14px;
          margin-bottom: 19px;
        }

        .stat-card {
          background: white;
          border: 1px solid #f3e9e1;
          border-radius: 18px;
          padding: 16px;
          display: flex;
          align-items: center;
          gap: 15px;
          min-width: 0;
          box-shadow: 0 4px 15px rgba(30,48,70,.035);
          transition: .25s;
        }

        .stat-card:hover {
          box-shadow: 0 10px 25px rgba(30,48,70,.09);
        }

        .stat-icon {
          width: 61px;
          height: 61px;
          border-radius: 50%;
          color: white;
          display: flex;
          align-items: center;
          justify-content: center;
          flex-shrink: 0;
        }

        .stat-card h4 {
          margin: 0 0 6px;
          font-size: 13px;
          font-weight: 600;
        }

        .stat-card h2 {
          margin: 0 0 5px;
          font-size: 25px;
          color: ${C.navy};
          font-weight: 800;
        }

        .stat-card small {
          font-size: 12px;
          color: ${C.green};
          font-weight: 700;
        }

        .main-grid {
          display: grid;
          grid-template-columns: 1.55fr 1.1fr 1fr;
          gap: 14px;
          margin-bottom: 18px;
        }

        .panel {
          background: white;
          border: 1px solid #f2e8df;
          border-radius: 17px;
          box-shadow: 0 4px 15px rgba(30,48,70,.035);
          overflow: hidden;
          min-width: 0;
        }

        .panel-heading {
          display: flex;
          justify-content: space-between;
          align-items: center;
          gap: 10px;
          padding: 15px 17px;
          border-bottom: 1px solid ${C.border};
        }

        .panel-title {
          display: flex;
          align-items: center;
          gap: 10px;
          font-size: 16px;
          font-weight: 800;
          color: ${C.navy};
          margin: 0;
        }

        .panel-title svg {
          color: ${C.orange};
        }

        .chart-legend {
          display: flex;
          justify-content: flex-end;
          gap: 18px;
          margin: 10px 12px 0;
          font-size: 12px;
          color: ${C.navy};
        }

        .chart-legend span {
          display: flex;
          align-items: center;
          gap: 7px;
        }

        .chart-legend i {
          width: 10px;
          height: 10px;
          border-radius: 50%;
        }

        .chart-area {
          padding: 8px 10px 12px;
        }

        .donut-content {
          display: flex;
          align-items: center;
          justify-content: center;
          gap: 22px;
          padding: 28px 18px;
        }

        .donut-chart {
          width: 174px;
          height: 174px;
          border-radius: 50%;
          flex-shrink: 0;
          display: flex;
          align-items: center;
          justify-content: center;
          position: relative;
        }

        .donut-chart::before {
          content: "";
          width: 100px;
          height: 100px;
          position: absolute;
          border-radius: 50%;
          background: white;
        }

        .donut-center {
          position: absolute;
          z-index: 2;
          text-align: center;
        }

        .donut-center h2 {
          font-size: 27px;
          margin: 0 0 3px;
          color: ${C.navy};
        }

        .donut-center p {
          font-size: 13px;
          font-weight: 700;
          margin: 0;
        }

        .donut-legend {
          display: flex;
          flex-direction: column;
          gap: 19px;
          flex: 1;
          min-width: 120px;
        }

        .legend-row {
          display: flex;
          justify-content: space-between;
          align-items: center;
          gap: 7px;
          font-size: 12px;
          color: ${C.navy};
        }

        .legend-label {
          display: flex;
          align-items: center;
          gap: 8px;
        }

        .legend-dot {
          width: 10px;
          height: 10px;
          border-radius: 50%;
          flex-shrink: 0;
        }

        .recent-list {
          padding: 5px 14px;
        }

        .recent-item {
          display: flex;
          align-items: center;
          gap: 10px;
          padding: 12px 0;
          border-bottom: 1px solid #f1f2f4;
        }

        .recent-item:last-child {
          border-bottom: none;
        }

        .recent-avatar {
          width: 45px;
          height: 45px;
          object-fit: cover;
          border-radius: 50%;
          flex-shrink: 0;
          border: 2px solid #f4e9df;
        }

        .recent-info {
          min-width: 0;
          flex: 1;
        }

        .recent-info h4 {
          font-size: 12px;
          margin: 0 0 4px;
          color: ${C.navy};
          white-space: nowrap;
          overflow: hidden;
          text-overflow: ellipsis;
        }

        .recent-info p {
          font-size: 11px;
          margin: 0;
          color: #647c98;
        }

        .recent-time {
          font-size: 10px;
          color: #647c98;
          white-space: nowrap;
        }

        .lower-grid {
          display: grid;
          grid-template-columns: minmax(0, 2.25fr) minmax(270px, .95fr);
          gap: 15px;
          align-items: start;
        }

        .table-tools {
          display: flex;
          align-items: center;
          gap: 8px;
        }

        .search-box {
          display: flex;
          align-items: center;
          gap: 8px;
          padding: 9px 12px;
          border: 1px solid #e9e9ed;
          background: white;
          border-radius: 25px;
          min-width: 160px;
        }

        .search-box input {
          width: 100%;
          min-width: 0;
          border: none;
          outline: none;
          background: transparent;
          font-size: 12px;
          color: ${C.navy};
        }

        .tool-select {
          padding: 9px 11px;
          border: 1px solid #e9e9ed;
          background: white;
          border-radius: 25px;
          color: ${C.navy};
          font-size: 12px;
          font-weight: 700;
          outline: none;
          cursor: pointer;
        }

        .primary-btn {
          display: inline-flex;
          align-items: center;
          justify-content: center;
          gap: 8px;
          padding: 10px 16px;
          border: none;
          border-radius: 12px;
          background: ${C.orange};
          color: white;
          font-size: 12px;
          font-weight: 700;
          cursor: pointer;
          transition: .25s;
          white-space: nowrap;
        }

        .primary-btn:hover {
          background: #e96800;
          transform: translateY(-2px);
        }

        .table-scroll {
          width: 100%;
          overflow-x: auto;
        }

        .dispute-table {
          width: 100%;
          min-width: 780px;
          border-collapse: collapse;
        }

        .dispute-table th {
          padding: 12px 13px;
          background: #fafafa;
          color: ${C.navy};
          text-align: left;
          font-size: 11px;
          font-weight: 800;
          white-space: nowrap;
        }

        .dispute-table td {
          padding: 10px 13px;
          border-top: 1px solid #f0f1f3;
          font-size: 12px;
          font-weight: 600;
          white-space: nowrap;
        }

        .dispute-table tbody tr {
          transition: background .2s;
        }

        .dispute-table tbody tr:hover {
          background: #fff9f4;
        }

        .person-cell {
          display: flex;
          align-items: center;
          gap: 9px;
        }

        .person-cell img {
          width: 34px;
          height: 34px;
          border-radius: 50%;
          object-fit: cover;
        }

        .person-cell span {
          color: ${C.navy};
        }

        .menu-wrap {
          position: relative;
          display: inline-block;
        }

        .icon-btn {
          border: none;
          background: transparent;
          color: ${C.navy};
          padding: 6px;
          border-radius: 7px;
          display: inline-flex;
          cursor: pointer;
        }

        .icon-btn:hover {
          color: ${C.orange};
          background: ${C.orangeLight};
        }

        .action-menu {
          position: absolute;
          right: 0;
          top: 30px;
          width: 155px;
          background: white;
          border: 1px solid #eee;
          border-radius: 10px;
          box-shadow: 0 8px 25px rgba(0,0,0,.13);
          padding: 6px;
          z-index: 30;
        }

        .action-menu button {
          width: 100%;
          display: flex;
          align-items: center;
          gap: 8px;
          padding: 10px;
          border: none;
          border-radius: 7px;
          background: transparent;
          color: ${C.navy};
          font-size: 12px;
          cursor: pointer;
          text-align: left;
        }

        .action-menu button:hover {
          background: ${C.orangeLight};
        }

        .action-menu .resolve-option {
          color: ${C.green};
        }

        .action-menu .delete-option {
          color: ${C.red};
        }

        .empty-state {
          text-align: center;
          padding: 35px;
          color: ${C.muted};
        }

        .side-stack {
          display: flex;
          flex-direction: column;
          gap: 14px;
        }

        .resolution-content {
          padding: 18px;
        }

        .resolution-top {
          display: flex;
          align-items: center;
          justify-content: space-between;
          gap: 8px;
        }

        .resolution-number {
          font-size: 34px;
          color: ${C.navy};
          font-weight: 800;
          margin: 0;
        }

        .resolution-growth {
          font-size: 12px;
          color: ${C.green};
          font-weight: 700;
        }

        .shield-icon {
          width: 75px;
          height: 75px;
          background: ${C.orangeLight};
          color: ${C.orange};
          display: flex;
          align-items: center;
          justify-content: center;
          border-radius: 20px;
        }

        .progress-track {
          height: 9px;
          border-radius: 20px;
          background: #eef0f2;
          margin: 10px 0 13px;
          overflow: hidden;
        }

        .progress-fill {
          height: 100%;
          background: ${C.orange};
          border-radius: 20px;
        }

        .resolution-content p {
          margin: 0;
          font-size: 12px;
          color: ${C.navy};
          font-weight: 600;
        }

        .support-card {
          background: linear-gradient(125deg, #103c64, #082746);
          border-radius: 15px;
          padding: 17px;
          color: white;
          display: flex;
          align-items: center;
          gap: 14px;
          box-shadow: 0 5px 15px rgba(9,45,87,.12);
        }

        .support-card > svg {
          color: ${C.orange};
          flex-shrink: 0;
        }

        .support-card h3 {
          margin: 0 0 5px;
          font-size: 14px;
        }

        .support-card p {
          font-size: 11px;
          color: #dce8f4;
          margin: 0 0 10px;
        }

        .support-card button {
          background: ${C.orange};
          border: none;
          border-radius: 20px;
          color: white;
          padding: 8px 13px;
          font-size: 11px;
          font-weight: 700;
          cursor: pointer;
        }

        .modal-overlay {
          position: fixed;
          inset: 0;
          background: rgba(5,22,43,.55);
          backdrop-filter: blur(4px);
          z-index: 1000;
          display: flex;
          align-items: center;
          justify-content: center;
          padding: 15px;
        }

        .modal-box {
          width: 100%;
          max-width: 520px;
          max-height: 90vh;
          overflow-y: auto;
          background: white;
          border-radius: 20px;
          padding: 24px;
          box-shadow: 0 20px 70px rgba(0,0,0,.2);
        }

        .modal-heading {
          display: flex;
          align-items: center;
          justify-content: space-between;
          border-bottom: 1px solid ${C.border};
          padding-bottom: 15px;
          margin-bottom: 18px;
        }

        .modal-heading h2 {
          font-size: 20px;
          color: ${C.navy};
          margin: 0;
        }

        .detail-person {
          display: flex;
          align-items: center;
          gap: 10px;
          padding: 12px;
          background: #fafafa;
          border-radius: 12px;
          margin-bottom: 10px;
        }

        .detail-person img {
          width: 42px;
          height: 42px;
          border-radius: 50%;
          object-fit: cover;
        }

        .detail-person h4 {
          font-size: 12px;
          margin: 0 0 4px;
        }

        .detail-person p {
          font-size: 11px;
          margin: 0;
          color: ${C.muted};
        }

        .detail-info {
          background: #fff9f4;
          border-radius: 12px;
          padding: 15px;
          margin-top: 14px;
        }

        .detail-info h4 {
          margin: 0 0 8px;
          font-size: 13px;
        }

        .detail-info p {
          font-size: 12px;
          color: #50657e;
          line-height: 1.7;
          margin: 0;
        }

        .detail-row {
          display: flex;
          justify-content: space-between;
          gap: 10px;
          padding: 10px 0;
          border-bottom: 1px solid ${C.border};
          font-size: 12px;
        }

        .detail-row span {
          color: ${C.muted};
        }

        .detail-row strong {
          color: ${C.navy};
          text-align: right;
        }

        .modal-actions {
          display: flex;
          gap: 10px;
          margin-top: 20px;
        }

        .secondary-btn {
          flex: 1;
          padding: 11px;
          background: #f0f2f5;
          border: none;
          border-radius: 10px;
          color: ${C.navy};
          font-weight: 700;
          cursor: pointer;
        }

        .modal-actions .primary-btn {
          flex: 1;
        }

        @media(max-width: 1200px) {
          .main-grid {
            grid-template-columns: 1fr 1fr;
          }

          .main-grid .recent-panel {
            grid-column: span 2;
          }

          .lower-grid {
            grid-template-columns: 1fr;
          }

          .side-stack {
            display: grid;
            grid-template-columns: 1fr 1fr;
          }
        }

        @media(max-width: 850px) {
          .stats-grid {
            grid-template-columns: repeat(2, minmax(0,1fr));
          }

          .main-grid {
            grid-template-columns: 1fr;
          }

          .main-grid .recent-panel {
            grid-column: auto;
          }

          .donut-content {
            justify-content: space-around;
          }
        }

        @media(max-width: 600px) {
          .admin-dispute {
            padding: 13px;
          }

          .dispute-header {
            align-items: flex-start;
          }

          .dispute-header h1 {
            font-size: 23px;
          }

          .dispute-header p {
            font-size: 12px;
            line-height: 1.5;
          }

          .period-select {
            padding: 9px;
            font-size: 10px;
            max-width: 115px;
          }

          .stats-grid {
            gap: 9px;
          }

          .stat-card {
            padding: 11px;
            gap: 9px;
          }

          .stat-icon {
            width: 42px;
            height: 42px;
          }

          .stat-icon svg {
            width: 21px;
          }

          .stat-card h4 {
            font-size: 11px;
          }

          .stat-card h2 {
            font-size: 20px;
          }

          .stat-card small {
            font-size: 10px;
          }

          .panel-heading {
            padding: 13px;
            flex-wrap: wrap;
          }

          .panel-title {
            font-size: 14px;
          }

          .chart-area {
            padding: 5px;
          }

          .chart-legend {
            font-size: 10px;
          }

          .donut-content {
            flex-direction: column;
            padding: 22px 15px;
          }

          .donut-chart {
            width: 165px;
            height: 165px;
          }

          .donut-legend {
            width: 100%;
          }

          .table-tools {
            width: 100%;
            display: grid;
            grid-template-columns: 1fr 1fr;
          }

          .search-box {
            grid-column: span 2;
          }

          .tool-select,
          .table-tools .primary-btn {
            width: 100%;
          }

          .side-stack {
            grid-template-columns: 1fr;
          }

          .resolution-number {
            font-size: 29px;
          }

          .support-card {
            padding: 15px;
          }

          .modal-box {
            padding: 18px;
          }
        }

      `}</style>

      {/* ==================================
          PAGE HEADER
      ================================== */}

      <motion.div
        className="dispute-header"
        variants={fadeUp}
        initial="hidden"
        animate="visible"
        transition={{ duration: 0.5 }}
      >
        <div>
          <span className="eyebrow">
            DISPUTES · MANAGEMENT ●
          </span>

          <h1>Disputes Management</h1>

          <p>
            Review and resolve disputes between customers and vendors.
          </p>
        </div>

        <select
          className="period-select"
          value={period}
          onChange={(e) => setPeriod(e.target.value)}
        >
          <option>This Month</option>
          <option>Last 7 days</option>
          <option>Last 30 days</option>
          <option>Last 90 days</option>
          <option>This Year</option>
        </select>
      </motion.div>

      {/* ==================================
          STATISTICS CARDS
      ================================== */}

      <motion.div
        className="stats-grid"
        variants={stagger}
        initial="hidden"
        animate="visible"
      >
        {stats.map((stat) => {
          const Icon = stat.icon;

          return (
            <motion.div
              className="stat-card"
              key={stat.title}
              variants={fadeUp}
              transition={{ duration: 0.45 }}
              whileHover={{ y: -5 }}
            >
              <div
                className="stat-icon"
                style={{ background: stat.color }}
              >
                <Icon size={29} />
              </div>

              <div>
                <h4>{stat.title}</h4>
                <h2>{stat.value}</h2>

                <small>
                  <TrendingUp
                    size={13}
                    style={{ verticalAlign: "middle" }}
                  />{" "}
                  {stat.change}
                </small>
              </div>
            </motion.div>
          );
        })}
      </motion.div>

      {/* ==================================
          CHARTS AND RECENT DISPUTES
      ================================== */}

      <div className="main-grid">

        {/* DISPUTE OVERVIEW */}

        <motion.section
          className="panel"
          variants={fadeUp}
          initial="hidden"
          animate="visible"
          transition={{ delay: 0.15 }}
        >
          <div className="panel-heading">
            <h2 className="panel-title">
              <BarChart3 size={23} />
              Disputes Overview
            </h2>

            <select
              className="period-select"
              value={period}
              onChange={(e) => setPeriod(e.target.value)}
            >
              <option>This Month</option>
              <option>Last 7 days</option>
              <option>Last 30 days</option>
            </select>
          </div>

          <div className="chart-area">
            <DisputeChart />
          </div>
        </motion.section>

        {/* CATEGORY CHART */}

        <motion.section
          className="panel"
          variants={fadeUp}
          initial="hidden"
          animate="visible"
          transition={{ delay: 0.22 }}
        >
          <div className="panel-heading">
            <h2 className="panel-title">
              <PieChart size={24} />
              Dispute by Category
            </h2>
          </div>

          <DisputeDonut total={totalDisputes} />
        </motion.section>

        {/* RECENT DISPUTES */}

        <motion.section
          className="panel recent-panel"
          variants={fadeUp}
          initial="hidden"
          animate="visible"
          transition={{ delay: 0.28 }}
        >
          <div className="panel-heading">
            <h2 className="panel-title">
              <Trophy size={23} />
              Recent Disputes
            </h2>

            <button
              className="icon-btn"
              onClick={() => {
                setSearch("");
                setStatusFilter("All");
              }}
              style={{
                color: C.orange,
                fontSize: 12,
                fontWeight: 700,
              }}
            >
              View all →
            </button>
          </div>

          <div className="recent-list">
            {disputes.slice(0, 4).map((item, index) => (
              <motion.div
                className="recent-item"
                key={item.id}
                initial={{ opacity: 0, x: 15 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: index * 0.08 }}
              >
                <img
                  className="recent-avatar"
                  src={item.vendorImage}
                  alt={item.vendor}
                />

                <div className="recent-info">
                  <h4>{item.vendor}</h4>
                  <p>{item.issue}</p>
                </div>

                <StatusBadge status={item.status} />
              </motion.div>
            ))}
          </div>
        </motion.section>
      </div>

      {/* ==================================
          TABLE AND SIDEBAR
      ================================== */}

      <div className="lower-grid">

        {/* ALL DISPUTES TABLE */}

        <motion.section
          className="panel"
          variants={fadeUp}
          initial="hidden"
          animate="visible"
          transition={{ delay: 0.2 }}
        >
          <div className="panel-heading">
            <h2 className="panel-title">
              <Scale size={24} />
              All Disputes
            </h2>

            <div className="table-tools">
              <div className="search-box">
                <Search size={17} />

                <input
                  type="text"
                  placeholder="Search disputes..."
                  value={search}
                  onChange={(e) => setSearch(e.target.value)}
                />
              </div>

              <select
                className="tool-select"
                value={statusFilter}
                onChange={(e) => setStatusFilter(e.target.value)}
              >
                <option value="All">All Status</option>
                <option value="Open">Open</option>
                <option value="In Review">In Review</option>
                <option value="Resolved">Resolved</option>
                <option value="Escalated">Escalated</option>
              </select>

              <button
                className="primary-btn"
                onClick={exportCSV}
              >
                <Download size={16} />
                Export
              </button>
            </div>
          </div>

          <div className="table-scroll">
            <table className="dispute-table">
              <thead>
                <tr>
                  <th>#</th>
                  <th>Customer</th>
                  <th>Vendor</th>
                  <th>Category</th>
                  <th>Issue</th>
                  <th>Status</th>
                  <th>Date</th>
                  <th>Action</th>
                </tr>
              </thead>

              <tbody>
                <AnimatePresence mode="popLayout">
                  {filteredDisputes.map((item) => (
                    <motion.tr
                      key={item.id}
                      initial={{ opacity: 0, x: -10 }}
                      animate={{ opacity: 1, x: 0 }}
                      exit={{ opacity: 0, x: 15 }}
                      transition={{ duration: 0.2 }}
                    >
                      <td style={{ color: C.navy, fontWeight: 800 }}>
                        #{item.id}
                      </td>

                      <td>
                        <div className="person-cell">
                          <img
                            src={item.customerImage}
                            alt={item.customer}
                          />
                          <span>{item.customer}</span>
                        </div>
                      </td>

                      <td>{item.vendor}</td>

                      <td>{item.category}</td>

                      <td>{item.issue}</td>

                      <td>
                        <StatusBadge status={item.status} />
                      </td>

                      <td>{item.date}</td>

                      <td>
                        <div className="menu-wrap">
                          <button
                            className="icon-btn"
                            onClick={() =>
                              setOpenMenu(
                                openMenu === item.id ? null : item.id
                              )
                            }
                          >
                            <MoreVertical size={19} />
                          </button>

                          <AnimatePresence>
                            {openMenu === item.id && (
                              <motion.div
                                className="action-menu"
                                initial={{ opacity: 0, y: -5, scale: 0.95 }}
                                animate={{ opacity: 1, y: 0, scale: 1 }}
                                exit={{ opacity: 0, y: -5 }}
                              >
                                <button
                                  onClick={() => viewDetails(item)}
                                >
                                  <Eye size={14} />
                                  View Details
                                </button>

                                <button
                                  className="resolve-option"
                                  onClick={() =>
                                    updateStatus(item.id, "Resolved")
                                  }
                                >
                                  <Check size={14} />
                                  Resolve
                                </button>

                                <button
                                  onClick={() =>
                                    updateStatus(item.id, "In Review")
                                  }
                                >
                                  <Clock3 size={14} />
                                  In Review
                                </button>

                                <button
                                  onClick={() =>
                                    updateStatus(item.id, "Escalated")
                                  }
                                >
                                  <ArrowUpRight size={14} />
                                  Escalate
                                </button>

                                <button
                                  className="delete-option"
                                  onClick={() =>
                                    updateStatus(item.id, "Open")
                                  }
                                >
                                  <RefreshCw size={14} />
                                  Reopen
                                </button>
                              </motion.div>
                            )}
                          </AnimatePresence>
                        </div>
                      </td>
                    </motion.tr>
                  ))}
                </AnimatePresence>
              </tbody>
            </table>

            {filteredDisputes.length === 0 && (
              <div className="empty-state">
                <Search size={35} />
                <h3>No disputes found</h3>
                <p>Try changing your search or filter.</p>
              </div>
            )}
          </div>

          <div
            style={{
              padding: "13px 16px",
              borderTop: `1px solid ${C.border}`,
              fontSize: 11,
              color: C.muted,
            }}
          >
            Showing {filteredDisputes.length} of {totalDisputes} disputes
          </div>
        </motion.section>

        {/* RIGHT SIDEBAR */}

        <div className="side-stack">

          {/* RESOLUTION RATE */}

          <motion.section
            className="panel"
            variants={fadeUp}
            initial="hidden"
            animate="visible"
            transition={{ delay: 0.25 }}
          >
            <div className="panel-heading">
              <h2 className="panel-title">
                <TrendingUp size={23} />
                Resolution Rate
              </h2>
            </div>

            <div className="resolution-content">
              <div className="resolution-top">
                <div>
                  <h2 className="resolution-number">
                    {resolutionRate}%
                  </h2>

                  <span className="resolution-growth">
                    ↑ +8.2%
                  </span>
                </div>

                <motion.div
                  className="shield-icon"
                  initial={{ scale: 0.7, opacity: 0 }}
                  animate={{ scale: 1, opacity: 1 }}
                  transition={{ duration: 0.5 }}
                >
                  <ShieldCheck size={48} strokeWidth={1.5} />
                </motion.div>
              </div>

              <div className="progress-track">
                <motion.div
                  className="progress-fill"
                  initial={{ width: 0 }}
                  animate={{ width: `${resolutionRate}%` }}
                  transition={{ duration: 1 }}
                />
              </div>

              <p>
                <span style={{ color: C.orange }}>
                  {resolved}
                </span>{" "}
                of {totalDisputes} disputes resolved
              </p>
            </div>
          </motion.section>

          {/* SUPPORT CARD */}

          <motion.div
            className="support-card"
            whileHover={{ y: -4 }}
            transition={{ duration: 0.2 }}
          >
            <Headset size={49} strokeWidth={1.5} />

            <div>
              <h3>Need Assistance?</h3>

              <p>
                Our support team is here to help.
              </p>

              <button
                onClick={() =>
                  window.open("mailto:support@craftconnect.com")
                }
              >
                Contact Support →
              </button>
            </div>
          </motion.div>
        </div>
      </div>

      {/* ==================================
          DISPUTE DETAILS MODAL
      ================================== */}

      <AnimatePresence>
        {showDetails && selectedDispute && (
          <motion.div
            className="modal-overlay"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setShowDetails(false)}
          >
            <motion.div
              className="modal-box"
              initial={{ opacity: 0, scale: 0.9, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.9 }}
              transition={{ duration: 0.25 }}
              onClick={(e) => e.stopPropagation()}
            >
              <div className="modal-heading">
                <h2>Dispute Details</h2>

                <button
                  className="icon-btn"
                  onClick={() => setShowDetails(false)}
                >
                  <X size={22} />
                </button>
              </div>

              <div
                style={{
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "space-between",
                  marginBottom: 15,
                }}
              >
                <strong style={{ color: C.navy, fontSize: 14 }}>
                  #{selectedDispute.id}
                </strong>

                <StatusBadge status={selectedDispute.status} />
              </div>

              <div className="detail-person">
                <img
                  src={selectedDispute.customerImage}
                  alt={selectedDispute.customer}
                />

                <div>
                  <h4>{selectedDispute.customer}</h4>
                  <p>Customer</p>
                </div>
              </div>

              <div className="detail-person">
                <img
                  src={selectedDispute.vendorImage}
                  alt={selectedDispute.vendor}
                />

                <div>
                  <h4>{selectedDispute.vendor}</h4>
                  <p>Vendor</p>
                </div>
              </div>

              <div style={{ marginTop: 15 }}>
                <div className="detail-row">
                  <span>Category</span>
                  <strong>{selectedDispute.category}</strong>
                </div>

                <div className="detail-row">
                  <span>Issue</span>
                  <strong>{selectedDispute.issue}</strong>
                </div>

                <div className="detail-row">
                  <span>Dispute Date</span>
                  <strong>{selectedDispute.date}</strong>
                </div>

                <div className="detail-row">
                  <span>Transaction Amount</span>
                  <strong>{selectedDispute.amount}</strong>
                </div>
              </div>

              <div className="detail-info">
                <h4>Description</h4>
                <p>{selectedDispute.description}</p>
              </div>

              <div className="modal-actions">
                <button
                  className="secondary-btn"
                  onClick={() => setShowDetails(false)}
                >
                  Close
                </button>

                <button
                  className="primary-btn"
                  onClick={() => {
                    updateStatus(selectedDispute.id, "Resolved");
                    setShowDetails(false);
                  }}
                >
                  <Check size={16} />
                  Resolve Dispute
                </button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

    </div>
  );
}

export default AdminDispute;
