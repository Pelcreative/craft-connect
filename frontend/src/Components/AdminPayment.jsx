
import  { useMemo, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  Search,
  Wallet,
  CreditCard,
  Clock3,
  RotateCcw,
  TrendingUp,
  ArrowLeftRight,
  Download,
  ChevronDown,
  MoreVertical,
  Filter,
  ArrowRight,
  X,
  CheckCircle2,
  Smartphone,
  Landmark,
  Eye,
  Ban,
  Check,
  List,
  BarChart3,
  CalendarDays,
  RefreshCw,
} from "lucide-react";

/* =========================================
   SAMPLE TRANSACTION DATA
========================================= */

const initialTransactions = [
  {
    id: "TRX-001",
    customer: "Blessing Okafor",
    customerImage: "https://i.pravatar.cc/100?img=47",
    vendor: "Zainab's Fashion Hub",
    type: "Booking",
    amount: 80000,
    date: "May 28, 2025",
    method: "Card",
    status: "Success",
    description: "Fashion design service booking payment",
  },
  {
    id: "TRX-002",
    customer: "David Martins",
    customerImage: "https://i.pravatar.cc/100?img=12",
    vendor: "Tolu Events & Decor",
    type: "Event",
    amount: 120000,
    date: "May 27, 2025",
    method: "Bank Transfer",
    status: "Success",
    description: "Event decoration payment",
  },
  {
    id: "TRX-003",
    customer: "Fatima Ibrahim",
    customerImage: "https://i.pravatar.cc/100?img=45",
    vendor: "Emeka's Photography",
    type: "Booking",
    amount: 75000,
    date: "May 26, 2025",
    method: "Card",
    status: "Success",
    description: "Photography service payment",
  },
  {
    id: "TRX-004",
    customer: "Chima Duru",
    customerImage: "https://i.pravatar.cc/100?img=11",
    vendor: "Chioma's Makeup",
    type: "Service",
    amount: 45000,
    date: "May 25, 2025",
    method: "USSD",
    status: "Pending",
    description: "Makeup service payment",
  },
  {
    id: "TRX-005",
    customer: "Ibrahim Bello",
    customerImage: "https://i.pravatar.cc/100?img=68",
    vendor: "Bello Tailoring",
    type: "Booking",
    amount: 60000,
    date: "May 24, 2025",
    method: "Card",
    status: "Success",
    description: "Tailoring service payment",
  },
  {
    id: "TRX-006",
    customer: "Amaka Eze",
    customerImage: "https://i.pravatar.cc/100?img=49",
    vendor: "Amaka Catering",
    type: "Event",
    amount: 95000,
    date: "May 23, 2025",
    method: "Bank Transfer",
    status: "Pending",
    description: "Catering service payment",
  },
  {
    id: "TRX-007",
    customer: "Samuel James",
    customerImage: "https://i.pravatar.cc/100?img=15",
    vendor: "James Event Planners",
    type: "Booking",
    amount: 25000,
    date: "May 22, 2025",
    method: "Card",
    status: "Refunded",
    description: "Refund for cancelled booking",
  },
];

const statistics = [
  {
    title: "Total Payments",
    value: "₦4,560,000",
    change: "+18.2%",
    icon: Wallet,
    color: "#ff7900",
    points: "0,48 16,28 32,35 48,15 64,20 80,5 96,12 112,0",
  },
  {
    title: "Successful Payments",
    value: "92.5%",
    change: "+2.4%",
    icon: CreditCard,
    color: "#123f68",
    points: "0,48 16,30 32,35 48,15 64,22 80,8 96,15 112,0",
  },
  {
    title: "Pending Payments",
    value: "₦320,000",
    change: "+8.1%",
    icon: Clock3,
    color: "#ff7900",
    points: "0,48 16,28 32,35 48,15 64,20 80,5 96,12 112,0",
  },
  {
    title: "Refunds",
    value: "₦120,000",
    change: "-1.2%",
    icon: RotateCcw,
    color: "#123f68",
    points: "0,48 16,30 32,35 48,15 64,22 80,8 96,15 112,0",
  },
];

const paymentMethods = [
  { name: "Card", percentage: 45, color: "#ff7900" },
  { name: "Bank Transfer", percentage: 35, color: "#123f68" },
  { name: "USSD", percentage: 12, color: "#ffc18f" },
  { name: "Wallet", percentage: 8, color: "#405d7f" },
];

const paymentSummary = [
  {
    name: "Online Payments",
    amount: "₦3,420,000",
    percentage: 75,
    icon: CreditCard,
    color: "#ff7900",
  },
  {
    name: "Bank Transfers",
    amount: "₦920,000",
    percentage: 20,
    icon: Landmark,
    color: "#123f68",
  },
  {
    name: "USSD Payments",
    amount: "₦220,000",
    percentage: 5,
    icon: Smartphone,
    color: "#ffab61",
  },
];

const recentTransactions = [
  {
    name: "Zainab's Fashion Hub",
    description: "Service Booking",
    amount: "+₦80,000",
    time: "2 mins ago",
    image: "https://i.pravatar.cc/100?img=44",
    type: "success",
  },
  {
    name: "Tolu Events & Decor",
    description: "Event Booking",
    amount: "+₦120,000",
    time: "5 mins ago",
    image: "https://i.pravatar.cc/100?img=13",
    type: "success",
  },
  {
    name: "Emeka's Photography",
    description: "Service Booking",
    amount: "+₦75,000",
    time: "10 mins ago",
    image: "https://i.pravatar.cc/100?img=14",
    type: "success",
  },
  {
    name: "Refund - Booking #BK-004",
    description: "Customer Refund",
    amount: "-₦25,000",
    time: "15 mins ago",
    image: null,
    type: "refund",
  },
];

const chartRevenue = [
  700000, 1500000, 1350000, 2250000, 1650000,
  2050000, 2200000, 2850000, 2350000, 2850000,
  3350000, 3050000, 2850000, 3400000, 3800000,
];

const chartFees = [
  250000, 700000, 700000, 1000000, 720000,
  850000, 950000, 1400000, 1100000, 1350000,
  1650000, 1500000, 1400000, 1750000, 2050000,
];

const fadeUp = {
  hidden: { opacity: 0, y: 20 },
  visible: { opacity: 1, y: 0 },
};

const stagger = {
  hidden: {},
  visible: {
    transition: { staggerChildren: 0.08 },
  },
};

const formatCurrency = (amount) =>
  `₦${Number(amount).toLocaleString("en-NG")}`;

/* =========================================
   MAIN COMPONENT
========================================= */

export default function AdminPayment() {
  const [transactions, setTransactions] = useState(initialTransactions);
  const [search, setSearch] = useState("");
  const [statusFilter, setStatusFilter] = useState("All");
  const [showFilter, setShowFilter] = useState(false);
  const [activeMenu, setActiveMenu] = useState(null);
  const [selectedTransaction, setSelectedTransaction] = useState(null);
  const [selectedPeriod, setSelectedPeriod] = useState("Last 30 days");
  const [showRecent, setShowRecent] = useState(false);

  /* SEARCH AND FILTER */

  const filteredTransactions = useMemo(() => {
    return transactions.filter((transaction) => {
      const searchText = [
        transaction.id,
        transaction.customer,
        transaction.vendor,
        transaction.type,
        transaction.method,
        transaction.status,
      ]
        .join(" ")
        .toLowerCase();

      const matchesSearch = searchText.includes(search.toLowerCase());

      const matchesStatus =
        statusFilter === "All" ||
        transaction.status === statusFilter;

      return matchesSearch && matchesStatus;
    });
  }, [transactions, search, statusFilter]);

  /* UPDATE TRANSACTION STATUS */

  const updateStatus = (id, newStatus) => {
    setTransactions((previous) =>
      previous.map((transaction) =>
        transaction.id === id
          ? { ...transaction, status: newStatus }
          : transaction
      )
    );

    setActiveMenu(null);

    setSelectedTransaction((previous) =>
      previous?.id === id
        ? { ...previous, status: newStatus }
        : previous
    );
  };

  /* EXPORT CSV */

  const exportTransactions = () => {
    const headers = [
      "Transaction ID",
      "Customer",
      "Vendor",
      "Type",
      "Amount",
      "Date",
      "Payment Method",
      "Status",
    ];

    const rows = filteredTransactions.map((transaction) => [
      transaction.id,
      transaction.customer,
      transaction.vendor,
      transaction.type,
      transaction.amount,
      transaction.date,
      transaction.method,
      transaction.status,
    ]);

    const csvContent = [
      headers.join(","),
      ...rows.map((row) =>
        row
          .map((value) =>
            `"${String(value).replace(/"/g, '""')}"`
          )
          .join(",")
      ),
    ].join("\n");

    const blob = new Blob(["\uFEFF" + csvContent], {
      type: "text/csv;charset=utf-8;",
    });

    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");

    link.href = url;
    link.download = "craftconnect-transactions.csv";
    link.click();

    URL.revokeObjectURL(url);
  };

  return (
    <div className="admin-payment">
      <style>{`

        .admin-payment {
          --orange: #ff7900;
          --orange-dark: #ed6900;
          --navy: #102f59;
          --muted: #718096;
          --border: #f0e9e3;
          --green: #08a94d;

          width: 100%;
          min-height: 100%;
          padding: 25px 23px 35px;
          background: #fffaf6;
          color: var(--navy);
          font-family: Inter, "Segoe UI", Arial, sans-serif;
          box-sizing: border-box;
          overflow-x: hidden;
        }

        .admin-payment * {
          box-sizing: border-box;
        }

        .admin-payment button,
        .admin-payment input,
        .admin-payment select {
          font: inherit;
        }

        .admin-payment button {
          cursor: pointer;
        }

        /* HEADER */

        .payment-header {
          display: flex;
          justify-content: space-between;
          align-items: flex-end;
          gap: 15px;
          margin-bottom: 18px;
        }

        .payment-eyebrow {
          display: flex;
          align-items: center;
          gap: 6px;
          color: var(--orange);
          font-size: 12px;
          font-weight: 800;
          margin-bottom: 4px;
        }

        .payment-title {
          margin: 0 0 4px;
          font-size: clamp(25px, 3vw, 33px);
          line-height: 1.2;
          font-weight: 800;
          letter-spacing: -.8px;
        }

        .payment-subtitle {
          margin: 0;
          color: #536c8a;
          font-size: 15px;
        }

        .payment-period {
          display: flex;
          align-items: center;
          gap: 9px;
          padding: 10px 13px;
          background: white;
          border: 1px solid var(--border);
          border-radius: 25px;
          box-shadow: 0 3px 12px rgba(30,40,50,.04);
        }

        .payment-period svg {
          flex-shrink: 0;
        }

        .payment-period select {
          border: none;
          outline: none;
          background: transparent;
          color: var(--navy);
          font-size: 12px;
          font-weight: 750;
          cursor: pointer;
        }

        /* STATISTICS */

        .payment-stats {
          display: grid;
          grid-template-columns: repeat(4, minmax(0, 1fr));
          gap: 14px;
          margin-bottom: 17px;
        }

        .payment-stat {
          position: relative;
          display: flex;
          align-items: center;
          gap: 14px;
          min-width: 0;
          padding: 18px 15px;
          border: 1px solid #f3ebe5;
          border-radius: 19px;
          background: white;
          box-shadow: 0 5px 18px rgba(90,55,25,.035);
          overflow: hidden;
          transition: box-shadow .25s;
        }

        .payment-stat:hover {
          box-shadow: 0 12px 28px rgba(90,55,25,.09);
        }

        .payment-stat-icon {
          display: grid;
          place-items: center;
          width: 60px;
          height: 60px;
          min-width: 60px;
          border-radius: 50%;
          color: white;
        }

        .payment-stat-title {
          margin-bottom: 5px;
          color: #40536e;
          font-size: 13px;
          font-weight: 650;
          white-space: nowrap;
        }

        .payment-stat-value {
          margin-bottom: 7px;
          color: var(--navy);
          font-size: clamp(19px, 2vw, 24px);
          font-weight: 800;
          line-height: 1.1;
          white-space: nowrap;
        }

        .payment-stat-change {
          color: var(--green);
          font-size: 12px;
          font-weight: 750;
          white-space: nowrap;
        }

        .payment-mini-chart {
          position: absolute;
          right: 9px;
          bottom: 12px;
          width: 100px;
          height: 53px;
          opacity: .9;
        }

        /* DASHBOARD PANELS */

        .payment-dashboard-grid {
          display: grid;
          grid-template-columns: 1.4fr 1fr 1fr;
          gap: 14px;
          margin-bottom: 17px;
          align-items: stretch;
        }

        .payment-panel {
          min-width: 0;
          padding: 17px;
          border: 1px solid #f2ebe5;
          border-radius: 19px;
          background: white;
          box-shadow: 0 5px 18px rgba(90,55,25,.035);
        }

        .payment-panel-heading {
          display: flex;
          align-items: center;
          justify-content: space-between;
          gap: 10px;
          margin-bottom: 17px;
        }

        .payment-panel-title {
          display: flex;
          align-items: center;
          gap: 10px;
          margin: 0;
          color: var(--navy);
          font-size: 15px;
          font-weight: 800;
          white-space: nowrap;
        }

        .payment-panel-title svg {
          color: var(--orange);
          flex-shrink: 0;
        }

        .payment-small-select {
          padding: 8px 11px;
          border: 1px solid #eee8e3;
          border-radius: 22px;
          background: white;
          color: var(--navy);
          font-size: 11px;
          font-weight: 750;
          outline: none;
        }

        .payment-link {
          display: flex;
          align-items: center;
          gap: 5px;
          border: none;
          background: transparent;
          color: var(--orange);
          font-size: 12px;
          font-weight: 750;
          white-space: nowrap;
        }

        /* ANALYTICS CHART */

        .payment-chart-legend {
          display: flex;
          justify-content: flex-end;
          gap: 17px;
          margin: -5px 0 3px;
          font-size: 11px;
          color: #344c6b;
        }

        .payment-chart-legend span {
          display: flex;
          align-items: center;
          gap: 6px;
        }

        .payment-chart {
          position: relative;
          width: 100%;
          height: 195px;
        }

        .payment-chart svg {
          width: 100%;
          height: 100%;
          overflow: visible;
        }

        /* PAYMENT METHODS */

        .payment-donut-content {
          display: flex;
          align-items: center;
          justify-content: space-around;
          gap: 15px;
          min-height: 215px;
        }

        .payment-donut {
          display: grid;
          place-items: center;
          width: 177px;
          height: 177px;
          min-width: 177px;
          border-radius: 50%;
          background: conic-gradient(
            #ff7900 0% 45%,
            white 45% 45.7%,
            #123f68 45.7% 80.7%,
            white 80.7% 81.4%,
            #ffc18f 81.4% 93.4%,
            white 93.4% 94.1%,
            #405d7f 94.1% 100%
          );
        }

        .payment-donut-center {
          display: flex;
          flex-direction: column;
          align-items: center;
          justify-content: center;
          width: 108px;
          height: 108px;
          border-radius: 50%;
          background: white;
        }

        .payment-donut-center strong {
          font-size: 22px;
          font-weight: 850;
        }

        .payment-donut-center span {
          margin-top: 3px;
          font-size: 12px;
          font-weight: 700;
        }

        .payment-legend {
          display: flex;
          flex-direction: column;
          gap: 19px;
          min-width: 130px;
        }

        .payment-legend-item {
          display: flex;
          align-items: center;
          gap: 8px;
          color: #344c6b;
          font-size: 12px;
          white-space: nowrap;
        }

        .payment-legend-dot {
          width: 10px;
          height: 10px;
          border-radius: 50%;
          flex-shrink: 0;
        }

        .payment-legend-item strong {
          margin-left: auto;
          color: var(--navy);
        }

        /* RECENT TRANSACTIONS */

        .payment-recent-list {
          display: flex;
          flex-direction: column;
          gap: 13px;
        }

        .payment-recent-item {
          display: flex;
          align-items: center;
          gap: 9px;
          min-width: 0;
        }

        .payment-recent-avatar {
          width: 43px;
          height: 43px;
          min-width: 43px;
          object-fit: cover;
          border-radius: 50%;
          background: #f5e9df;
        }

        .payment-recent-refund {
          display: grid;
          place-items: center;
          width: 43px;
          height: 43px;
          min-width: 43px;
          border-radius: 50%;
          background: #fff0e2;
          color: var(--orange);
        }

        .payment-recent-details {
          flex: 1;
          min-width: 0;
        }

        .payment-recent-name {
          overflow: hidden;
          margin-bottom: 4px;
          color: var(--navy);
          font-size: 11px;
          font-weight: 800;
          text-overflow: ellipsis;
          white-space: nowrap;
        }

        .payment-recent-description {
          color: #718096;
          font-size: 10px;
        }

        .payment-recent-right {
          text-align: right;
          white-space: nowrap;
        }

        .payment-recent-amount {
          margin-bottom: 4px;
          font-size: 12px;
          font-weight: 800;
        }

        .payment-recent-amount.success {
          color: #08a94d;
        }

        .payment-recent-amount.refund {
          color: #e33b36;
        }

        .payment-recent-time {
          color: #718096;
          font-size: 10px;
        }

        /* TABLE */

        .payment-bottom-grid {
          display: grid;
          grid-template-columns: minmax(0, 2.25fr) minmax(280px, .9fr);
          gap: 14px;
          align-items: stretch;
        }

        .payment-table-panel {
          padding: 0;
          overflow: visible;
        }

        .payment-toolbar {
          display: flex;
          align-items: center;
          justify-content: space-between;
          flex-wrap: wrap;
          gap: 12px;
          padding: 14px 16px;
          border-bottom: 1px solid #f1eeeb;
        }

        .payment-toolbar-title {
          display: flex;
          align-items: center;
          gap: 10px;
          color: var(--navy);
          font-size: 17px;
          font-weight: 800;
          white-space: nowrap;
        }

        .payment-toolbar-title svg {
          color: var(--orange);
        }

        .payment-toolbar-actions {
          display: flex;
          align-items: center;
          gap: 9px;
          flex-wrap: wrap;
        }

        .payment-search {
          display: flex;
          align-items: center;
          gap: 8px;
          width: 220px;
          padding: 9px 11px;
          border: 1px solid #eee9e5;
          border-radius: 25px;
          background: white;
          color: #718096;
        }

        .payment-search input {
          width: 100%;
          min-width: 0;
          border: none;
          outline: none;
          background: transparent;
          color: var(--navy);
          font-size: 11px;
        }

        .payment-action-button {
          display: flex;
          align-items: center;
          justify-content: center;
          gap: 7px;
          padding: 9px 13px;
          border: 1px solid #eee9e5;
          border-radius: 25px;
          background: white;
          color: var(--navy);
          font-size: 12px;
          font-weight: 750;
        }

        .payment-export-button {
          padding-left: 17px;
          padding-right: 17px;
          border-color: var(--orange);
          background: var(--orange);
          color: white;
        }

        .payment-export-button:hover {
          background: var(--orange-dark);
        }

        .payment-filter-wrap,
        .payment-menu-wrap {
          position: relative;
        }

        .payment-filter-dropdown,
        .payment-menu-dropdown {
          position: absolute;
          top: calc(100% + 8px);
          right: 0;
          z-index: 30;
          min-width: 160px;
          padding: 7px;
          border: 1px solid var(--border);
          border-radius: 13px;
          background: white;
          box-shadow: 0 12px 30px rgba(20,35,50,.13);
        }

        .payment-filter-dropdown button,
        .payment-menu-dropdown button {
          display: flex;
          align-items: center;
          gap: 8px;
          width: 100%;
          padding: 10px;
          border: none;
          border-radius: 8px;
          background: white;
          color: var(--navy);
          text-align: left;
          font-size: 12px;
        }

        .payment-filter-dropdown button:hover,
        .payment-menu-dropdown button:hover {
          background: #fff4e9;
          color: var(--orange);
        }

        .payment-table-scroll {
          width: 100%;
          overflow-x: auto;
        }

        .payment-table {
          width: 100%;
          min-width: 850px;
          border-collapse: collapse;
        }

        .payment-table th {
          padding: 13px 11px;
          background: #fffdfb;
          color: #53647c;
          font-size: 11px;
          font-weight: 800;
          text-align: left;
          white-space: nowrap;
        }

        .payment-table td {
          padding: 9px 11px;
          border-top: 1px solid #f3f0ed;
          color: var(--navy);
          font-size: 11px;
          font-weight: 550;
          white-space: nowrap;
        }

        .payment-table tbody tr {
          transition: background .2s;
        }

        .payment-table tbody tr:hover {
          background: #fffaf5;
        }

        .payment-customer {
          display: flex;
          align-items: center;
          gap: 9px;
          font-weight: 700;
        }

        .payment-avatar {
          width: 32px;
          height: 32px;
          flex-shrink: 0;
          border-radius: 50%;
          object-fit: cover;
          background: #f5e9df;
        }

        .payment-vendor {
          font-weight: 700;
        }

        .payment-type {
          display: inline-flex;
          align-items: center;
          justify-content: center;
          min-width: 70px;
          padding: 5px 10px;
          border-radius: 20px;
          background: #e0f1ff;
          color: #0878cf;
          font-size: 11px;
          font-weight: 750;
        }

        .payment-type.event {
          background: #eee5ff;
          color: #6240d8;
        }

        .payment-type.service {
          background: #f0e7ff;
          color: #7043c9;
        }

        .payment-amount {
          font-weight: 800;
        }

        .payment-status {
          display: inline-flex;
          align-items: center;
          justify-content: center;
          min-width: 73px;
          padding: 6px 10px;
          border-radius: 20px;
          font-size: 11px;
          font-weight: 750;
        }

        .payment-status.success {
          background: #dcf8e6;
          color: #079844;
        }

        .payment-status.pending {
          background: #fff0df;
          color: #ed7000;
        }

        .payment-status.refunded {
          background: #e0f0ff;
          color: #0878cf;
        }

        .payment-status.failed {
          background: #ffe6e6;
          color: #d93636;
        }

        .payment-menu-button {
          display: grid;
          place-items: center;
          padding: 5px;
          border: none;
          background: transparent;
          color: var(--navy);
        }

        .payment-empty {
          padding: 35px 15px;
          color: var(--muted);
          text-align: center;
          font-size: 13px;
        }

        .payment-table-footer {
          display: flex;
          align-items: center;
          justify-content: space-between;
          gap: 10px;
          padding: 13px 16px;
          border-top: 1px solid #f1eeeb;
          color: var(--muted);
          font-size: 11px;
        }

        /* PAYMENT SUMMARY */

        .payment-summary-panel {
          padding: 17px;
        }

        .payment-summary-list {
          display: flex;
          flex-direction: column;
          gap: 23px;
          margin-top: 25px;
        }

        .payment-summary-item {
          position: relative;
          padding-left: 18px;
        }

        .payment-summary-item::before {
          content: "";
          position: absolute;
          left: 3px;
          top: 7px;
          bottom: -24px;
          width: 1px;
          background: #e9e9e9;
        }

        .payment-summary-item:last-child::before {
          display: none;
        }

        .payment-summary-dot {
          position: absolute;
          left: -1px;
          top: 6px;
          z-index: 1;
          width: 9px;
          height: 9px;
          border-radius: 50%;
          background: #ff7900;
        }

        .payment-summary-top {
          display: flex;
          align-items: center;
          gap: 10px;
        }

        .payment-summary-icon {
          display: grid;
          place-items: center;
          width: 42px;
          height: 42px;
          flex-shrink: 0;
          border-radius: 13px;
          color: white;
        }

        .payment-summary-info {
          flex: 1;
          min-width: 0;
        }

        .payment-summary-name {
          margin-bottom: 4px;
          font-size: 12px;
          font-weight: 800;
        }

        .payment-summary-values {
          display: flex;
          align-items: center;
          justify-content: space-between;
          gap: 5px;
          font-size: 11px;
          font-weight: 750;
        }

        .payment-summary-percent {
          color: var(--muted);
        }

        .payment-progress {
          height: 8px;
          margin-top: 10px;
          overflow: hidden;
          border-radius: 20px;
          background: #eeeef0;
        }

        .payment-progress-fill {
          height: 100%;
          border-radius: 20px;
        }

        /* MODAL */

        .payment-modal-overlay {
          position: fixed;
          inset: 0;
          z-index: 1000;
          display: grid;
          place-items: center;
          padding: 20px;
          background: rgba(9,25,48,.48);
        }

        .payment-modal {
          position: relative;
          width: 100%;
          max-width: 470px;
          max-height: 90vh;
          overflow-y: auto;
          padding: 25px;
          border-radius: 20px;
          background: white;
          box-shadow: 0 20px 60px rgba(0,0,0,.2);
        }

        .payment-modal-close {
          position: absolute;
          top: 15px;
          right: 15px;
          display: grid;
          place-items: center;
          width: 33px;
          height: 33px;
          border: none;
          border-radius: 50%;
          background: #f3f5f7;
          color: var(--navy);
        }

        .payment-modal-heading {
          margin: 0 0 5px;
          font-size: 20px;
          font-weight: 800;
        }

        .payment-modal-id {
          color: var(--muted);
          font-size: 12px;
        }

        .payment-modal-details {
          display: flex;
          flex-direction: column;
          gap: 14px;
          margin-top: 22px;
        }

        .payment-modal-detail {
          display: flex;
          justify-content: space-between;
          gap: 12px;
          padding-bottom: 11px;
          border-bottom: 1px solid #f1eeeb;
          font-size: 13px;
        }

        .payment-modal-detail span:first-child {
          color: var(--muted);
        }

        .payment-modal-description {
          margin-top: 16px;
          padding: 12px;
          border-radius: 10px;
          background: #fff7f0;
          color: #53647c;
          font-size: 12px;
          line-height: 1.6;
        }

        .payment-modal-actions {
          display: flex;
          gap: 10px;
          margin-top: 20px;
        }

        .payment-modal-actions button {
          flex: 1;
          padding: 11px;
          border: none;
          border-radius: 25px;
          background: var(--orange);
          color: white;
          font-size: 12px;
          font-weight: 750;
        }

        .payment-modal-actions button.secondary {
          background: #eef2f6;
          color: var(--navy);
        }

        /* RESPONSIVE */

        @media (max-width: 1250px) {
          .payment-stats {
            grid-template-columns: repeat(2, minmax(0, 1fr));
          }

          .payment-dashboard-grid {
            grid-template-columns: 1.2fr 1fr;
          }

          .payment-recent-panel {
            grid-column: span 2;
          }

          .payment-recent-list {
            display: grid;
            grid-template-columns: repeat(2, minmax(0, 1fr));
          }
        }

        @media (max-width: 950px) {
          .payment-dashboard-grid {
            grid-template-columns: 1fr 1fr;
          }

          .payment-growth-panel {
            grid-column: span 2;
          }

          .payment-recent-panel {
            grid-column: span 2;
          }

          .payment-bottom-grid {
            grid-template-columns: 1fr;
          }
        }

        @media (max-width: 650px) {
          .admin-payment {
            padding: 19px 13px 28px;
          }

          .payment-header {
            flex-direction: column;
            align-items: flex-start;
          }

          .payment-stats {
            gap: 10px;
          }

          .payment-stat {
            padding: 13px 10px;
            gap: 9px;
          }

          .payment-stat-icon {
            width: 43px;
            height: 43px;
            min-width: 43px;
          }

          .payment-stat-title {
            font-size: 11px;
          }

          .payment-stat-value {
            font-size: 18px;
          }

          .payment-mini-chart {
            display: none;
          }

          .payment-dashboard-grid {
            grid-template-columns: 1fr;
          }

          .payment-growth-panel,
          .payment-recent-panel {
            grid-column: auto;
          }

          .payment-recent-list {
            grid-template-columns: 1fr;
          }

          .payment-donut-content {
            flex-wrap: wrap;
            justify-content: center;
            gap: 22px;
          }

          .payment-toolbar {
            align-items: flex-start;
            flex-direction: column;
          }

          .payment-toolbar-actions {
            width: 100%;
          }

          .payment-search {
            flex: 1;
            width: auto;
            min-width: 120px;
          }

          .payment-table {
            min-width: 850px;
          }
        }

        @media (max-width: 420px) {
          .payment-stats {
            grid-template-columns: 1fr 1fr;
          }

          .payment-stat {
            align-items: flex-start;
            flex-direction: column;
          }

          .payment-stat-value {
            font-size: 18px;
          }

          .payment-toolbar-actions {
            gap: 6px;
          }

          .payment-action-button {
            padding: 9px 10px;
            font-size: 11px;
          }
        }

      `}</style>

      {/* =====================================
          PAGE HEADER
      ===================================== */}

      <motion.header
        className="payment-header"
        variants={fadeUp}
        initial="hidden"
        animate="visible"
      >
        <div>
          <div className="payment-eyebrow">
            PAYMENTS MANAGEMENT
            <CheckCircle2 size={12} />
          </div>

          <h1 className="payment-title">
            Payments Overview
          </h1>

          <p className="payment-subtitle">
            Track and manage all platform transactions
          </p>
        </div>

        <div className="payment-period">
          <CalendarDays size={17} />

          <select
            value={selectedPeriod}
            onChange={(e) => setSelectedPeriod(e.target.value)}
          >
            <option>Last 7 days</option>
            <option>Last 30 days</option>
            <option>Last 90 days</option>
            <option>This Month</option>
            <option>This Year</option>
          </select>

          <ChevronDown size={14} />
        </div>
      </motion.header>

      {/* =====================================
          STATISTICS CARDS
      ===================================== */}

      <motion.section
        className="payment-stats"
        variants={stagger}
        initial="hidden"
        animate="visible"
      >
        {statistics.map((stat, index) => {
          const StatIcon = stat.icon;

          return (
            <motion.div
              className="payment-stat"
              variants={fadeUp}
              key={stat.title}
              whileHover={{ y: -5 }}
              transition={{ duration: 0.25 }}
            >
              <div
                className="payment-stat-icon"
                style={{ background: stat.color }}
              >
                <StatIcon size={27} strokeWidth={2.5} />
              </div>

              <div style={{ position: "relative", zIndex: 1 }}>
                <div className="payment-stat-title">
                  {stat.title}
                </div>

                <div className="payment-stat-value">
                  {stat.value}
                </div>

                <div className="payment-stat-change">
                  <TrendingUp
                    size={14}
                    style={{ verticalAlign: "middle" }}
                  />{" "}
                  {stat.change}
                </div>
              </div>

              <svg
                className="payment-mini-chart"
                viewBox="0 0 115 55"
              >
                <defs>
                  <linearGradient
                    id={`paymentMiniGradient${index}`}
                    x1="0"
                    y1="0"
                    x2="0"
                    y2="1"
                  >
                    <stop
                      offset="0%"
                      stopColor={stat.color}
                      stopOpacity=".25"
                    />
                    <stop
                      offset="100%"
                      stopColor={stat.color}
                      stopOpacity="0"
                    />
                  </linearGradient>
                </defs>

                <polygon
                  points={`0,55 ${stat.points} 112,55`}
                  fill={`url(#paymentMiniGradient${index})`}
                />

                <polyline
                  points={stat.points}
                  fill="none"
                  stroke={stat.color}
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
            </motion.div>
          );
        })}
      </motion.section>

      {/* =====================================
          ANALYTICS DASHBOARD
      ===================================== */}

      <div className="payment-dashboard-grid">

        {/* PAYMENT ANALYTICS */}

        <motion.section
          className="payment-panel payment-growth-panel"
          variants={fadeUp}
          initial="hidden"
          animate="visible"
          transition={{ delay: 0.2 }}
        >
          <div className="payment-panel-heading">
            <h3 className="payment-panel-title">
              <BarChart3 size={22} />
              Payment Analytics
            </h3>

            <select
              className="payment-small-select"
              value={selectedPeriod}
              onChange={(e) => setSelectedPeriod(e.target.value)}
            >
              <option>Last 7 days</option>
              <option>Last 30 days</option>
              <option>This Month</option>
              <option>This Year</option>
            </select>
          </div>

          <div className="payment-chart-legend">
            <span>
              <span style={{ color: "#ff7900" }}>●</span>
              Total Revenue
            </span>

            <span>
              <span style={{ color: "#123f68" }}>●</span>
              Platform Fees
            </span>
          </div>

          <div className="payment-chart">
            <svg
              viewBox="0 0 540 215"
              preserveAspectRatio="none"
            >
              <defs>
                <linearGradient
                  id="paymentRevenueFill"
                  x1="0"
                  y1="0"
                  x2="0"
                  y2="1"
                >
                  <stop
                    offset="0%"
                    stopColor="#ff7900"
                    stopOpacity=".2"
                  />
                  <stop
                    offset="100%"
                    stopColor="#ff7900"
                    stopOpacity="0"
                  />
                </linearGradient>
              </defs>

              {/* GRID */}

              {[25, 67, 109, 151, 193].map((y, index) => (
                <g key={y}>
                  <line
                    x1="45"
                    y1={y}
                    x2="530"
                    y2={y}
                    stroke="#edf0f3"
                    strokeWidth="1"
                  />

                  <text
                    x="33"
                    y={y + 4}
                    textAnchor="end"
                    fill="#52647d"
                    fontSize="12"
                  >
                    {["4M", "3M", "2M", "1M", "0"][index]}
                  </text>
                </g>
              ))}

              {[45, 142, 239, 336, 433, 530].map((x) => (
                <line
                  key={x}
                  x1={x}
                  y1="25"
                  x2={x}
                  y2="193"
                  stroke="#edf0f3"
                  strokeWidth="1"
                />
              ))}

              {/* REVENUE AREA */}

              <motion.polygon
                points={`45,193 ${chartRevenue
                  .map((value, index) => {
                    const x = 45 + index * 34.6;
                    const y = 193 - (value / 4000000) * 168;
                    return `${x},${y}`;
                  })
                  .join(" ")} 530,193`}
                fill="url(#paymentRevenueFill)"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ duration: 1.2 }}
              />

              {/* REVENUE LINE */}

              <motion.polyline
                points={chartRevenue
                  .map((value, index) => {
                    const x = 45 + index * 34.6;
                    const y = 193 - (value / 4000000) * 168;
                    return `${x},${y}`;
                  })
                  .join(" ")}
                fill="none"
                stroke="#ff7900"
                strokeWidth="3"
                strokeLinecap="round"
                strokeLinejoin="round"
                initial={{ pathLength: 0 }}
                animate={{ pathLength: 1 }}
                transition={{ duration: 1.5, ease: "easeInOut" }}
              />

              {/* PLATFORM FEES LINE */}

              <motion.polyline
                points={chartFees
                  .map((value, index) => {
                    const x = 45 + index * 34.6;
                    const y = 193 - (value / 4000000) * 168;
                    return `${x},${y}`;
                  })
                  .join(" ")}
                fill="none"
                stroke="#123f68"
                strokeWidth="2.5"
                strokeLinecap="round"
                strokeLinejoin="round"
                initial={{ pathLength: 0 }}
                animate={{ pathLength: 1 }}
                transition={{
                  duration: 1.5,
                  delay: 0.2,
                  ease: "easeInOut",
                }}
              />

              {/* DATA POINTS */}

              {chartRevenue.map((value, index) => {
                const x = 45 + index * 34.6;
                const y = 193 - (value / 4000000) * 168;

                return (
                  <circle
                    key={`revenue-${index}`}
                    cx={x}
                    cy={y}
                    r="3.8"
                    fill="white"
                    stroke="#ff7900"
                    strokeWidth="2.5"
                  />
                );
              })}

              {chartFees.map((value, index) => {
                const x = 45 + index * 34.6;
                const y = 193 - (value / 4000000) * 168;

                return (
                  <circle
                    key={`fees-${index}`}
                    cx={x}
                    cy={y}
                    r="3.5"
                    fill="white"
                    stroke="#123f68"
                    strokeWidth="2.5"
                  />
                );
              })}

              {/* X AXIS */}

              {[
                ["May 1", 45],
                ["May 7", 165],
                ["May 14", 286],
                ["May 21", 407],
                ["May 30", 530],
              ].map(([label, x]) => (
                <text
                  key={label}
                  x={x}
                  y="213"
                  textAnchor="middle"
                  fill="#344c6b"
                  fontSize="11"
                >
                  {label}
                </text>
              ))}
            </svg>
          </div>
        </motion.section>

        {/* PAYMENT METHODS */}

        <motion.section
          className="payment-panel"
          variants={fadeUp}
          initial="hidden"
          animate="visible"
          transition={{ delay: 0.3 }}
        >
          <div className="payment-panel-heading">
            <h3 className="payment-panel-title">
              <Wallet size={23} />
              Payment Methods
            </h3>
          </div>

          <div className="payment-donut-content">
            <motion.div
              className="payment-donut"
              initial={{ rotate: -90, scale: 0.8 }}
              animate={{ rotate: 0, scale: 1 }}
              transition={{ duration: 1, ease: "easeOut" }}
            >
              <div className="payment-donut-center">
                <strong>₦4.56M</strong>
                <span>Total</span>
              </div>
            </motion.div>

            <div className="payment-legend">
              {paymentMethods.map((method) => (
                <div
                  className="payment-legend-item"
                  key={method.name}
                >
                  <span
                    className="payment-legend-dot"
                    style={{ background: method.color }}
                  />

                  <span>{method.name}</span>

                  <strong>{method.percentage}%</strong>
                </div>
              ))}
            </div>
          </div>
        </motion.section>

        {/* RECENT TRANSACTIONS */}

        <motion.section
          className="payment-panel payment-recent-panel"
          variants={fadeUp}
          initial="hidden"
          animate="visible"
          transition={{ delay: 0.4 }}
        >
          <div className="payment-panel-heading">
            <h3 className="payment-panel-title">
              <ArrowLeftRight size={22} />
              Recent Transactions
            </h3>

            <button
              className="payment-link"
              onClick={() => setShowRecent(!showRecent)}
            >
              {showRecent ? "Show less" : "View all"}
              <ArrowRight size={14} />
            </button>
          </div>

          <div className="payment-recent-list">
            {(showRecent
              ? recentTransactions.concat(recentTransactions.slice(0, 2))
              : recentTransactions
            ).map((transaction, index) => (
              <motion.div
                className="payment-recent-item"
                key={`${transaction.name}-${index}`}
                initial={{ opacity: 0, x: 10 }}
                animate={{ opacity: 1, x: 0 }}
              >
                {transaction.image ? (
                  <img
                    className="payment-recent-avatar"
                    src={transaction.image}
                    alt={transaction.name}
                  />
                ) : (
                  <div className="payment-recent-refund">
                    <RotateCcw size={23} />
                  </div>
                )}

                <div className="payment-recent-details">
                  <div className="payment-recent-name">
                    {transaction.name}
                  </div>

                  <div className="payment-recent-description">
                    {transaction.description}
                  </div>
                </div>

                <div className="payment-recent-right">
                  <div
                    className={`payment-recent-amount ${transaction.type}`}
                  >
                    {transaction.amount}
                  </div>

                  <div className="payment-recent-time">
                    {transaction.time}
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </motion.section>
      </div>

      {/* =====================================
          TRANSACTIONS AND PAYMENT SUMMARY
      ===================================== */}

      <div className="payment-bottom-grid">

        {/* ALL TRANSACTIONS */}

        <motion.section
          className="payment-panel payment-table-panel"
          variants={fadeUp}
          initial="hidden"
          animate="visible"
          transition={{ delay: 0.5 }}
        >
          <div className="payment-toolbar">
            <div className="payment-toolbar-title">
              <List size={23} />
              All Transactions
            </div>

            <div className="payment-toolbar-actions">

              {/* SEARCH */}

              <div className="payment-search">
                <Search size={17} />

                <input
                  type="text"
                  placeholder="Search transactions..."
                  value={search}
                  onChange={(e) => setSearch(e.target.value)}
                />

                {search && (
                  <button
                    aria-label="Clear search"
                    onClick={() => setSearch("")}
                    style={{
                      border: "none",
                      background: "transparent",
                      color: "#718096",
                      padding: 0,
                    }}
                  >
                    <X size={14} />
                  </button>
                )}
              </div>

              {/* FILTER */}

              <div className="payment-filter-wrap">
                <button
                  className="payment-action-button"
                  onClick={() => setShowFilter(!showFilter)}
                >
                  <Filter size={16} />
                  Filter
                  <ChevronDown size={14} />
                </button>

                <AnimatePresence>
                  {showFilter && (
                    <motion.div
                      className="payment-filter-dropdown"
                      initial={{ opacity: 0, y: -8 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -8 }}
                    >
                      {[
                        "All",
                        "Success",
                        "Pending",
                        "Refunded",
                        "Failed",
                      ].map((status) => (
                        <button
                          key={status}
                          onClick={() => {
                            setStatusFilter(status);
                            setShowFilter(false);
                          }}
                        >
                          {statusFilter === status ? "✓ " : ""}
                          {status} Transactions
                        </button>
                      ))}
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>

              {/* EXPORT */}

              <button
                className="payment-action-button payment-export-button"
                onClick={exportTransactions}
              >
                <Download size={16} />
                Export
              </button>
            </div>
          </div>

          {/* TABLE */}

          <div className="payment-table-scroll">
            <table className="payment-table">
              <thead>
                <tr>
                  <th>#</th>
                  <th>Customer</th>
                  <th>Vendor</th>
                  <th>Type</th>
                  <th>Amount</th>
                  <th>Date</th>
                  <th>Status</th>
                  <th>Action</th>
                </tr>
              </thead>

              <tbody>
                <AnimatePresence mode="popLayout">
                  {filteredTransactions.map((transaction) => (
                    <motion.tr
                      key={transaction.id}
                      layout
                      initial={{ opacity: 0, x: -10 }}
                      animate={{ opacity: 1, x: 0 }}
                      exit={{ opacity: 0, x: 10 }}
                      transition={{ duration: 0.2 }}
                    >
                      <td style={{ fontWeight: 750 }}>
                        #{transaction.id}
                      </td>

                      {/* CUSTOMER */}

                      <td>
                        <div className="payment-customer">
                          <img
                            className="payment-avatar"
                            src={transaction.customerImage}
                            alt={transaction.customer}
                          />

                          {transaction.customer}
                        </div>
                      </td>

                      {/* VENDOR */}

                      <td>
                        <div className="payment-vendor">
                          {transaction.vendor}
                        </div>
                      </td>

                      {/* TYPE */}

                      <td>
                        <span
                          className={`payment-type ${transaction.type.toLowerCase()}`}
                        >
                          {transaction.type}
                        </span>
                      </td>

                      {/* AMOUNT */}

                      <td className="payment-amount">
                        {formatCurrency(transaction.amount)}
                      </td>

                      {/* DATE */}

                      <td>{transaction.date}</td>

                      {/* STATUS */}

                      <td>
                        <span
                          className={`payment-status ${transaction.status.toLowerCase()}`}
                        >
                          {transaction.status}
                        </span>
                      </td>

                      {/* ACTION MENU */}

                      <td>
                        <div className="payment-menu-wrap">
                          <button
                            className="payment-menu-button"
                            aria-label={`Actions for ${transaction.id}`}
                            onClick={() =>
                              setActiveMenu(
                                activeMenu === transaction.id
                                  ? null
                                  : transaction.id
                              )
                            }
                          >
                            <MoreVertical size={19} />
                          </button>

                          <AnimatePresence>
                            {activeMenu === transaction.id && (
                              <motion.div
                                className="payment-menu-dropdown"
                                initial={{
                                  opacity: 0,
                                  scale: 0.95,
                                  y: -5,
                                }}
                                animate={{
                                  opacity: 1,
                                  scale: 1,
                                  y: 0,
                                }}
                                exit={{
                                  opacity: 0,
                                  scale: 0.95,
                                }}
                              >
                                <button
                                  onClick={() => {
                                    setSelectedTransaction(transaction);
                                    setActiveMenu(null);
                                  }}
                                >
                                  <Eye size={14} />
                                  View Details
                                </button>

                                {transaction.status === "Pending" && (
                                  <button
                                    onClick={() =>
                                      updateStatus(
                                        transaction.id,
                                        "Success"
                                      )
                                    }
                                  >
                                    <Check size={14} />
                                    Mark Successful
                                  </button>
                                )}

                                {transaction.status === "Success" && (
                                  <button
                                    onClick={() =>
                                      updateStatus(
                                        transaction.id,
                                        "Refunded"
                                      )
                                    }
                                  >
                                    <RefreshCw size={14} />
                                    Mark Refunded
                                  </button>
                                )}

                                {transaction.status === "Pending" && (
                                  <button
                                    onClick={() =>
                                      updateStatus(
                                        transaction.id,
                                        "Failed"
                                      )
                                    }
                                  >
                                    <Ban size={14} />
                                    Mark Failed
                                  </button>
                                )}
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

            {filteredTransactions.length === 0 && (
              <div className="payment-empty">
                <Search size={28} />
                <p>No transactions found.</p>
                <span>Try another search term or filter.</span>
              </div>
            )}
          </div>

          <div className="payment-table-footer">
            <span>
              Showing {filteredTransactions.length} of{" "}
              {transactions.length} transactions
            </span>

            <span style={{ fontWeight: 750, color: "#123f68" }}>
              {statusFilter === "All"
                ? "All Transactions"
                : `${statusFilter} Transactions`}
            </span>
          </div>
        </motion.section>

        {/* PAYMENT SUMMARY */}

        <motion.section
          className="payment-panel payment-summary-panel"
          variants={fadeUp}
          initial="hidden"
          animate="visible"
          transition={{ delay: 0.6 }}
        >
          <div className="payment-panel-heading">
            <h3 className="payment-panel-title">
              <TrendingUp size={22} />
              Payment Summary
            </h3>

            <span className="payment-small-select">
              Last 30 days
            </span>
          </div>

          <div className="payment-summary-list">
            {paymentSummary.map((item, index) => {
              const SummaryIcon = item.icon;

              return (
                <motion.div
                  className="payment-summary-item"
                  key={item.name}
                  initial={{ opacity: 0, x: 10 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.7 + index * 0.12 }}
                >
                  <span className="payment-summary-dot" />

                  <div className="payment-summary-top">
                    <div
                      className="payment-summary-icon"
                      style={{ background: item.color }}
                    >
                      <SummaryIcon size={22} />
                    </div>

                    <div className="payment-summary-info">
                      <div className="payment-summary-values">
                        <span className="payment-summary-name">
                          {item.name}
                        </span>

                        <span>{item.amount}</span>
                      </div>

                      <div className="payment-summary-values">
                        <span className="payment-summary-percent">
                          Payment share
                        </span>

                        <span>{item.percentage}%</span>
                      </div>
                    </div>
                  </div>

                  <div className="payment-progress">
                    <motion.div
                      className="payment-progress-fill"
                      style={{ background: item.color }}
                      initial={{ width: 0 }}
                      animate={{ width: `${item.percentage}%` }}
                      transition={{
                        duration: 1,
                        delay: 0.8 + index * 0.15,
                      }}
                    />
                  </div>
                </motion.div>
              );
            })}
          </div>
        </motion.section>
      </div>

      {/* =====================================
          TRANSACTION DETAILS MODAL
      ===================================== */}

      <AnimatePresence>
        {selectedTransaction && (
          <motion.div
            className="payment-modal-overlay"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setSelectedTransaction(null)}
          >
            <motion.div
              className="payment-modal"
              initial={{ opacity: 0, y: 25, scale: 0.95 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 25, scale: 0.95 }}
              onClick={(e) => e.stopPropagation()}
            >
              <button
                className="payment-modal-close"
                onClick={() => setSelectedTransaction(null)}
                aria-label="Close details"
              >
                <X size={18} />
              </button>

              <h2 className="payment-modal-heading">
                Transaction Details
              </h2>

              <p className="payment-modal-id">
                Reference: #{selectedTransaction.id}
              </p>

              <div className="payment-modal-details">
                <div className="payment-modal-detail">
                  <span>Customer</span>
                  <strong>{selectedTransaction.customer}</strong>
                </div>

                <div className="payment-modal-detail">
                  <span>Vendor</span>
                  <strong>{selectedTransaction.vendor}</strong>
                </div>

                <div className="payment-modal-detail">
                  <span>Transaction Type</span>
                  <strong>{selectedTransaction.type}</strong>
                </div>

                <div className="payment-modal-detail">
                  <span>Amount</span>
                  <strong>
                    {formatCurrency(selectedTransaction.amount)}
                  </strong>
                </div>

                <div className="payment-modal-detail">
                  <span>Payment Method</span>
                  <strong>{selectedTransaction.method}</strong>
                </div>

                <div className="payment-modal-detail">
                  <span>Date</span>
                  <strong>{selectedTransaction.date}</strong>
                </div>

                <div className="payment-modal-detail">
                  <span>Status</span>
                  <span
                    className={`payment-status ${selectedTransaction.status.toLowerCase()}`}
                  >
                    {selectedTransaction.status}
                  </span>
                </div>
              </div>

              <div className="payment-modal-description">
                <strong>Description:</strong>
                <br />
                {selectedTransaction.description}
              </div>

              <div className="payment-modal-actions">
                <button
                  className="secondary"
                  onClick={() => setSelectedTransaction(null)}
                >
                  Close
                </button>

                {selectedTransaction.status === "Pending" && (
                  <button
                    onClick={() =>
                      updateStatus(
                        selectedTransaction.id,
                        "Success"
                      )
                    }
                  >
                    Confirm Payment
                  </button>
                )}
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
