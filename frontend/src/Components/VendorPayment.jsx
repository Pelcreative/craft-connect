
import  { useMemo, useState } from "react";
import {
  Wallet,
  CreditCard,
  CalendarDays,
  CheckCircle2,
  TrendingUp,
  TrendingDown,
//   ArrowUpRight,
//   ArrowDownRight,
  Building2,
  MoreHorizontal,
  ChevronDown,
  ChevronLeft,
  ChevronRight,
  ArrowRight,
  Eye,
  Download,
  Settings,
  FileText,
  Clock,
  Search,
  X,
  Check,
  Banknote,
  Receipt,
} from "lucide-react";

const transactions = [
  {
    id: 1,
    name: "Chioma Eze",
    email: "chiomaeze@gmail.com",
    service: "Photography",
    amount: 40000,
    date: "May 28, 2025",
    time: "2:14 PM",
    status: "Completed",
    method: "Card",
    avatar: "https://i.pravatar.cc/100?img=47",
  },
  {
    id: 2,
    name: "Tolu Adeyemi",
    email: "toluade@gmail.com",
    service: "Catering",
    amount: 25000,
    date: "May 27, 2025",
    time: "11:32 AM",
    status: "Completed",
    method: "Bank Transfer",
    avatar: "https://i.pravatar.cc/100?img=12",
  },
  {
    id: 3,
    name: "Amaka Johnson",
    email: "amaka.johnson@gmail.com",
    service: "Makeup",
    amount: 30000,
    date: "May 26, 2025",
    time: "9:17 PM",
    status: "Pending",
    method: "Card",
    avatar: "https://i.pravatar.cc/100?img=44",
  },
  {
    id: 4,
    name: "Daniel Okafor",
    email: "daniel.okafor@gmail.com",
    service: "Event Planning",
    amount: 50000,
    date: "May 25, 2025",
    time: "4:03 PM",
    status: "Completed",
    method: "Bank Transfer",
    avatar: "https://i.pravatar.cc/100?img=13",
  },
  {
    id: 5,
    name: "Blessing Uche",
    email: "blessing.uche@gmail.com",
    service: "Decoration",
    amount: 35000,
    date: "May 24, 2025",
    time: "1:45 PM",
    status: "Completed",
    method: "Card",
    avatar: "https://i.pravatar.cc/100?img=49",
  },
  {
    id: 6,
    name: "Ifeanyi Chukwudi",
    email: "ifeanyi@gmail.com",
    service: "Photography",
    amount: 20000,
    date: "May 23, 2025",
    time: "10:20 AM",
    status: "Failed",
    method: "Card",
    avatar: "https://i.pravatar.cc/100?img=11",
  },
  {
    id: 7,
    name: "Rita Adebayo",
    email: "ritaad@yahoo.com",
    service: "Catering",
    amount: 28000,
    date: "May 22, 2025",
    time: "3:12 PM",
    status: "Completed",
    method: "Bank Transfer",
    avatar: "https://i.pravatar.cc/100?img=45",
  },
  {
    id: 8,
    name: "Emeka Nwosu",
    email: "emeka.nwosu@gmail.com",
    service: "Event Planning",
    amount: 60000,
    date: "May 21, 2025",
    time: "12:05 PM",
    status: "Completed",
    method: "Card",
    avatar: "https://i.pravatar.cc/100?img=14",
  },
  {
    id: 9,
    name: "Zainab Musa",
    email: "zainab.musa@gmail.com",
    service: "Fashion Design",
    amount: 45000,
    date: "May 20, 2025",
    time: "11:10 AM",
    status: "Pending",
    method: "USSD",
    avatar: "https://i.pravatar.cc/100?img=48",
  },
  {
    id: 10,
    name: "Victor Eze",
    email: "victor.eze@gmail.com",
    service: "Decoration",
    amount: 32000,
    date: "May 19, 2025",
    time: "2:30 PM",
    status: "Completed",
    method: "Cash",
    avatar: "https://i.pravatar.cc/100?img=15",
  },
  {
    id: 11,
    name: "Ngozi Okafor",
    email: "ngozi@gmail.com",
    service: "Makeup",
    amount: 18000,
    date: "May 18, 2025",
    time: "9:30 AM",
    status: "Failed",
    method: "Card",
    avatar: "https://i.pravatar.cc/100?img=43",
  },
  {
    id: 12,
    name: "Tunde Adebayo",
    email: "tunde@gmail.com",
    service: "Photography",
    amount: 55000,
    date: "May 17, 2025",
    time: "4:30 PM",
    status: "Completed",
    method: "Bank Transfer",
    avatar: "https://i.pravatar.cc/100?img=60",
  },
  {
    id: 13,
    name: "Adaeze Okafor",
    email: "adaeze@gmail.com",
    service: "Catering",
    amount: 22000,
    date: "May 16, 2025",
    time: "1:15 PM",
    status: "Completed",
    method: "Card",
    avatar: "https://i.pravatar.cc/100?img=46",
  },
  {
    id: 14,
    name: "Chinedu Nwosu",
    email: "chinedu@gmail.com",
    service: "Event Planning",
    amount: 42000,
    date: "May 15, 2025",
    time: "12:20 PM",
    status: "Pending",
    method: "Bank Transfer",
    avatar: "https://i.pravatar.cc/100?img=68",
  },
  {
    id: 15,
    name: "Fatima Bello",
    email: "fatima@gmail.com",
    service: "Fashion Design",
    amount: 38000,
    date: "May 14, 2025",
    time: "3:40 PM",
    status: "Completed",
    method: "Card",
    avatar: "https://i.pravatar.cc/100?img=41",
  },
  {
    id: 16,
    name: "Samuel James",
    email: "samuel@gmail.com",
    service: "Photography",
    amount: 27000,
    date: "May 13, 2025",
    time: "10:00 AM",
    status: "Completed",
    method: "USSD",
    avatar: "https://i.pravatar.cc/100?img=52",
  },
  {
    id: 17,
    name: "Maryam Yusuf",
    email: "maryam@gmail.com",
    service: "Decoration",
    amount: 33000,
    date: "May 12, 2025",
    time: "2:00 PM",
    status: "Completed",
    method: "Cash",
    avatar: "https://i.pravatar.cc/100?img=42",
  },
  {
    id: 18,
    name: "Ibrahim Musa",
    email: "ibrahim@gmail.com",
    service: "Catering",
    amount: 48000,
    date: "May 11, 2025",
    time: "5:00 PM",
    status: "Completed",
    method: "Bank Transfer",
    avatar: "https://i.pravatar.cc/100?img=53",
  },
];

const formatMoney = (amount) =>
  `₦${amount.toLocaleString("en-NG")}`;

function VendorPayment() {
  const [page, setPage] = useState(1);
  const [search, setSearch] = useState("");
  const [statusFilter, setStatusFilter] = useState("All");
  const [period, setPeriod] = useState("This Month");
  const [showPeriod, setShowPeriod] = useState(false);
  const [showFilter, setShowFilter] = useState(false);
  const [activeMenu, setActiveMenu] = useState(null);
  const [showWithdraw, setShowWithdraw] = useState(false);
  const [withdrawAmount, setWithdrawAmount] = useState("");
  const [notice, setNotice] = useState("");
  const [selectedTransaction, setSelectedTransaction] = useState(null);

  const filteredTransactions = useMemo(() => {
    return transactions.filter((transaction) => {
      const matchesSearch =
        transaction.name.toLowerCase().includes(search.toLowerCase()) ||
        transaction.service.toLowerCase().includes(search.toLowerCase()) ||
        transaction.email.toLowerCase().includes(search.toLowerCase());

      const matchesStatus =
        statusFilter === "All" ||
        transaction.status === statusFilter;

      return matchesSearch && matchesStatus;
    });
  }, [search, statusFilter]);

  const itemsPerPage = 8;
  const totalPages = Math.max(
    1,
    Math.ceil(filteredTransactions.length / itemsPerPage)
  );

  const currentTransactions = filteredTransactions.slice(
    (page - 1) * itemsPerPage,
    page * itemsPerPage
  );

  const changeFilter = (value) => {
    setStatusFilter(value);
    setPage(1);
    setShowFilter(false);
  };

  const handleExport = () => {
    const headers = [
      "Customer",
      "Email",
      "Service",
      "Amount",
      "Date",
      "Status",
      "Payment Method",
    ];

    const rows = filteredTransactions.map((t) => [
      t.name,
      t.email,
      t.service,
      t.amount,
      t.date,
      t.status,
      t.method,
    ]);

    const csv = [
      headers,
      ...rows,
    ]
      .map((row) =>
        row.map((value) => `"${String(value).replace(/"/g, '""')}"`).join(",")
      )
      .join("\n");

    const blob = new Blob([csv], {
      type: "text/csv;charset=utf-8;",
    });

    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.href = url;
    link.download = "craftconnect-transactions.csv";
    link.click();
    URL.revokeObjectURL(url);
  };

  const stats = [
    {
      title: "Total Earnings",
      value: "₦320,000",
      change: "12%",
      icon: Wallet,
      color: "green",
      positive: true,
      data: "4, 8, 6, 12, 10, 16, 24",
    },
    {
      title: "Pending Payments",
      value: "₦45,000",
      change: "8%",
      icon: CreditCard,
      color: "blue",
      positive: false,
      data: "4, 9, 7, 13, 11, 18, 15",
    },
    {
      title: "Completed Payments",
      value: "₦275,000",
      change: "15%",
      icon: CheckCircle2,
      color: "purple",
      positive: true,
      data: "5, 8, 7, 14, 11, 19, 24",
    },
    {
      title: "Total Transactions",
      value: "18",
      change: "6%",
      icon: CalendarDays,
      color: "orange",
      positive: true,
      data: "4, 7, 6, 12, 10, 17, 23",
    },
  ];

  const chartPoints = [
    [0, 115],
    [34, 104],
    [67, 88],
    [100, 91],
    [133, 81],
    [166, 91],
    [200, 66],
    [233, 66],
    [266, 52],
    [300, 55],
    [333, 43],
    [366, 29],
    [400, 32],
    [433, 18],
    [466, 4],
  ];

  const chartPath = chartPoints
    .map(([x, y], index) =>
      `${index === 0 ? "M" : "L"} ${x} ${y}`
    )
    .join(" ");

  const showNotice = (message) => {
    setNotice(message);
    setTimeout(() => setNotice(""), 3000);
  };

  const handleWithdraw = (e) => {
    e.preventDefault();

    const amount = Number(withdrawAmount);

    if (!amount || amount <= 0) {
      showNotice("Please enter a valid withdrawal amount.");
      return;
    }

    if (amount > 320000) {
      showNotice("Insufficient available balance.");
      return;
    }

    showNotice(
      `Withdrawal request of ${formatMoney(amount)} submitted successfully.`
    );
    setShowWithdraw(false);
    setWithdrawAmount("");
  };

  return (
    <div className="vp-page">
      <style>{`
        .vp-page {
          --vp-primary: #ff4d00;
          --vp-blue: #2588ff;
          --vp-dark: #092b67;
          --vp-muted: #7092c7;
          --vp-border: #e1edfc;
          --vp-bg: #f2f9ff;
          width: 100%;
          min-height: 100%;
          padding: 18px 22px 28px;
          color: var(--vp-dark);
          font-family: inherit;
          box-sizing: border-box;
          animation: vpFade .5s ease both;
        }

        .vp-page * {
          box-sizing: border-box;
        }

        @keyframes vpFade {
          from { opacity: 0; transform: translateY(12px); }
          to { opacity: 1; transform: translateY(0); }
        }

        @keyframes vpSlide {
          from { opacity: 0; transform: translateY(18px); }
          to { opacity: 1; transform: translateY(0); }
        }

        @keyframes vpPulse {
          0%, 100% { transform: scale(1); }
          50% { transform: scale(1.06); }
        }

        @keyframes vpDraw {
          from { stroke-dashoffset: 1200; }
          to { stroke-dashoffset: 0; }
        }

        @keyframes vpSpin {
          to { transform: rotate(360deg); }
        }

        .vp-page button,
        .vp-page input,
        .vp-page select {
          font: inherit;
        }

        .vp-page button {
          cursor: pointer;
        }

        .vp-heading {
          display: flex;
          align-items: center;
          justify-content: space-between;
          gap: 15px;
          padding: 16px 12px;
          margin-bottom: 18px;
          border: 1px solid var(--vp-border);
          border-radius: 17px;
          background: rgba(255,255,255,.8);
          animation: vpSlide .5s ease both;
        }

        .vp-heading-left {
          display: flex;
          align-items: center;
          gap: 14px;
        }

        .vp-heading-icon {
          width: 58px;
          height: 58px;
          flex-shrink: 0;
          display: grid;
          place-items: center;
          color: var(--vp-primary);
          background: #fff0e6;
          border-radius: 50%;
        }

        .vp-heading-icon svg {
          width: 27px;
          height: 27px;
        }

        .vp-heading h1 {
          margin: 0;
          font-size: 27px;
          font-weight: 750;
          letter-spacing: -.8px;
          color: #092c70;
        }

        .vp-heading p {
          margin: 4px 0 0;
          color: #5482c4;
          font-size: 13px;
        }

        .vp-heading-actions {
          display: flex;
          align-items: center;
          gap: 12px;
        }

        .vp-primary-btn {
          border: 0;
          border-radius: 12px;
          padding: 12px 18px;
          display: inline-flex;
          align-items: center;
          justify-content: center;
          gap: 9px;
          background: linear-gradient(135deg,#ff640e,#ff3c00);
          color: white;
          font-size: 12px;
          font-weight: 700;
          box-shadow: 0 5px 14px rgba(255,77,0,.14);
          transition: .25s ease;
          white-space: nowrap;
        }

        .vp-primary-btn:hover {
          transform: translateY(-3px);
          box-shadow: 0 9px 20px rgba(255,77,0,.23);
        }

        .vp-primary-btn svg {
          width: 16px;
          height: 16px;
        }

        .vp-date-wrap,
        .vp-filter-wrap {
          position: relative;
        }

        .vp-date-btn,
        .vp-filter-btn {
          border: 1px solid var(--vp-border);
          background: white;
          border-radius: 11px;
          padding: 11px 13px;
          color: #4675b9;
          font-size: 11px;
          display: flex;
          align-items: center;
          gap: 9px;
          transition: .2s;
        }

        .vp-date-btn:hover,
        .vp-filter-btn:hover {
          border-color: #83b6ff;
          background: #f7fbff;
        }

        .vp-dropdown {
          position: absolute;
          top: calc(100% + 9px);
          right: 0;
          z-index: 20;
          min-width: 155px;
          padding: 7px;
          background: white;
          border: 1px solid var(--vp-border);
          border-radius: 12px;
          box-shadow: 0 12px 35px rgba(19,67,130,.13);
          animation: vpSlide .2s ease;
        }

        .vp-dropdown button {
          display: flex;
          width: 100%;
          justify-content: space-between;
          padding: 10px;
          border: none;
          background: transparent;
          color: var(--vp-dark);
          border-radius: 8px;
          font-size: 12px;
          text-align: left;
        }

        .vp-dropdown button:hover {
          background: #f1f7ff;
        }

        .vp-stats {
          display: grid;
          grid-template-columns: repeat(4,minmax(0,1fr));
          gap: 14px;
          margin-bottom: 16px;
        }

        .vp-stat {
          position: relative;
          overflow: hidden;
          min-width: 0;
          display: flex;
          align-items: flex-start;
          gap: 13px;
          padding: 17px 15px;
          min-height: 124px;
          border: 1px solid var(--vp-border);
          background: rgba(255,255,255,.88);
          border-radius: 13px;
          transition: transform .3s, box-shadow .3s;
          animation: vpSlide .6s ease both;
        }

        .vp-stat:nth-child(2) { animation-delay: .08s; }
        .vp-stat:nth-child(3) { animation-delay: .16s; }
        .vp-stat:nth-child(4) { animation-delay: .24s; }

        .vp-stat:hover {
          transform: translateY(-5px);
          box-shadow: 0 10px 28px rgba(38,104,180,.09);
        }

        .vp-stat-icon {
          width: 48px;
          height: 48px;
          flex-shrink: 0;
          display: grid;
          place-items: center;
          border-radius: 50%;
        }

        .vp-stat-icon svg {
          width: 24px;
          height: 24px;
        }

        .vp-green { color: #08bd77; background: #dcf9ec; }
        .vp-blue { color: #238cff; background: #e1f0ff; }
        .vp-purple { color: #8b40f7; background: #eee3ff; }
        .vp-orange { color: #ff6a14; background: #fff0e3; }

        .vp-stat-info {
          min-width: 0;
          padding-top: 8px;
        }

        .vp-stat-title {
          color: #5278b7;
          font-size: 12px;
          white-space: nowrap;
        }

        .vp-stat-value {
          font-size: 22px;
          font-weight: 750;
          color: #092d70;
          margin-top: 8px;
          white-space: nowrap;
        }

        .vp-stat-change {
          display: flex;
          align-items: center;
          gap: 5px;
          font-size: 10px;
          margin-top: 9px;
          white-space: nowrap;
          color: #7392c1;
        }

        .vp-stat-change svg {
          width: 13px;
          height: 13px;
        }

        .vp-up { color: #08b96c; }
        .vp-down { color: #ff3b3b; }

        .vp-main-grid {
          display: grid;
          grid-template-columns: minmax(0, 1.9fr) minmax(290px,.86fr);
          gap: 13px;
          align-items: start;
        }

        .vp-panel {
          border: 1px solid var(--vp-border);
          border-radius: 13px;
          background: rgba(255,255,255,.88);
          overflow: hidden;
          animation: vpSlide .65s ease both;
        }

        .vp-transactions {
          min-width: 0;
        }

        .vp-panel-header {
          padding: 16px;
          display: flex;
          align-items: center;
          justify-content: space-between;
          gap: 10px;
          border-bottom: 1px solid #edf3fb;
        }

        .vp-panel-header h3 {
          font-size: 15px;
          margin: 0;
          font-weight: 750;
          color: #092d70;
        }

        .vp-link-btn {
          border: none;
          background: none;
          color: #0875f8;
          font-size: 11px;
          font-weight: 600;
          display: flex;
          align-items: center;
          gap: 6px;
        }

        .vp-link-btn:hover {
          color: var(--vp-primary);
        }

        .vp-toolbar {
          display: flex;
          align-items: center;
          gap: 10px;
          padding: 12px 14px;
        }

        .vp-search {
          height: 40px;
          border: 1px solid var(--vp-border);
          border-radius: 11px;
          display: flex;
          align-items: center;
          gap: 9px;
          padding: 0 12px;
          flex: 1;
          min-width: 0;
          transition: .2s;
          background: white;
        }

        .vp-search:focus-within {
          border-color: #7eb5ff;
          box-shadow: 0 0 0 3px rgba(37,136,255,.08);
        }

        .vp-search svg {
          color: #5790d9;
          flex-shrink: 0;
          width: 17px;
        }

        .vp-search input {
          border: 0;
          outline: none;
          width: 100%;
          min-width: 0;
          color: var(--vp-dark);
          font-size: 11px;
          background: transparent;
        }

        .vp-search input::placeholder {
          color: #88a6cf;
        }

        .vp-filter-btn {
          height: 40px;
          font-weight: 600;
        }

        .vp-table-scroll {
          overflow-x: auto;
          width: 100%;
        }

        .vp-table {
          width: 100%;
          border-collapse: collapse;
          min-width: 750px;
        }

        .vp-table th {
          padding: 14px 12px;
          background: #f6faff;
          color: #3867a8;
          font-size: 10px;
          font-weight: 650;
          text-align: left;
          white-space: nowrap;
        }

        .vp-table td {
          padding: 12px;
          border-bottom: 1px solid #edf3fb;
          font-size: 11px;
          color: #315c9e;
          white-space: nowrap;
        }

        .vp-table tbody tr {
          transition: background .2s;
          animation: vpFade .35s ease both;
        }

        .vp-table tbody tr:hover {
          background: #f6faff;
        }

        .vp-customer {
          display: flex;
          align-items: center;
          gap: 10px;
        }

        .vp-avatar {
          width: 40px;
          height: 40px;
          flex-shrink: 0;
          object-fit: cover;
          border-radius: 50%;
          border: 2px solid #edf5ff;
          background: #edf4ff;
        }

        .vp-customer-name {
          font-size: 10px;
          color: #092e72;
          font-weight: 700;
          margin-bottom: 4px;
        }

        .vp-customer-email {
          color: #7797c5;
          font-size: 9px;
        }

        .vp-amount {
          color: #082e75 !important;
          font-weight: 750;
        }

        .vp-status {
          display: inline-flex;
          align-items: center;
          justify-content: center;
          padding: 6px 12px;
          min-width: 73px;
          border-radius: 30px;
          font-size: 10px;
          font-weight: 650;
        }

        .vp-status.completed {
          color: #05a964;
          background: #ddf9ec;
        }

        .vp-status.pending {
          color: #e68b14;
          background: #fff3df;
        }

        .vp-status.failed {
          color: #ed4242;
          background: #ffebeb;
        }

        .vp-method {
          display: flex;
          align-items: center;
          gap: 8px;
          font-size: 10px;
        }

        .vp-method svg {
          width: 16px;
          color: #287ce3;
        }

        .vp-more-btn {
          width: 30px;
          height: 30px;
          border: none;
          border-radius: 8px;
          background: transparent;
          color: #397bd0;
          display: grid;
          place-items: center;
        }

        .vp-more-btn:hover {
          background: #edf5ff;
        }

        .vp-action-cell {
          position: relative;
        }

        .vp-table-menu {
          position: absolute;
          right: 15px;
          top: 45px;
          width: 145px;
          padding: 6px;
          z-index: 10;
          background: white;
          border: 1px solid var(--vp-border);
          border-radius: 10px;
          box-shadow: 0 10px 25px rgba(18,60,110,.13);
        }

        .vp-table-menu button {
          width: 100%;
          padding: 9px;
          border: 0;
          background: transparent;
          color: #315c9e;
          font-size: 11px;
          display: flex;
          align-items: center;
          gap: 8px;
          border-radius: 6px;
        }

        .vp-table-menu button:hover {
          background: #f1f7ff;
        }

        .vp-pagination {
          display: flex;
          align-items: center;
          justify-content: space-between;
          padding: 14px;
          gap: 10px;
        }

        .vp-pagination-label {
          color: #7295c9;
          font-size: 10px;
        }

        .vp-pagination-buttons {
          display: flex;
          align-items: center;
          gap: 6px;
        }

        .vp-page-btn {
          width: 32px;
          height: 32px;
          border: 1px solid var(--vp-border);
          background: white;
          color: #3166ad;
          border-radius: 10px;
          font-size: 11px;
          display: grid;
          place-items: center;
          transition: .2s;
        }

        .vp-page-btn:hover:not(:disabled) {
          border-color: #ff5a15;
          color: #ff5a15;
        }

        .vp-page-btn.active {
          color: white;
          background: linear-gradient(135deg,#ff650e,#ff3d00);
          border-color: transparent;
          box-shadow: 0 4px 10px rgba(255,77,0,.2);
        }

        .vp-page-btn:disabled {
          opacity: .4;
          cursor: not-allowed;
        }

        .vp-side {
          display: flex;
          flex-direction: column;
          gap: 12px;
          min-width: 0;
        }

        .vp-side-panel {
          padding: 14px;
        }

        .vp-side-title {
          display: flex;
          justify-content: space-between;
          align-items: center;
          gap: 8px;
          margin-bottom: 14px;
        }

        .vp-side-title h3 {
          font-size: 14px;
          font-weight: 750;
          margin: 0;
          color: #092e72;
        }

        .vp-small-select {
          border: 1px solid var(--vp-border);
          padding: 6px 9px;
          color: #3168b5;
          border-radius: 9px;
          background: white;
          font-size: 10px;
          outline: none;
        }

        .vp-chart {
          width: 100%;
          overflow: hidden;
        }

        .vp-chart svg {
          width: 100%;
          display: block;
          overflow: visible;
        }

        .vp-chart-line {
          fill: none;
          stroke: #ff610e;
          stroke-width: 2.5;
          stroke-linecap: round;
          stroke-linejoin: round;
          stroke-dasharray: 1200;
          stroke-dashoffset: 1200;
          animation: vpDraw 1.8s ease forwards;
        }

        .vp-chart-grid {
          stroke: #eaf1fa;
          stroke-width: 1;
        }

        .vp-chart-dot {
          fill: #ff5a00;
          animation: vpPulse 2s infinite;
          transform-box: fill-box;
          transform-origin: center;
        }

        .vp-chart-label {
          font-size: 9px;
          fill: #6486bb;
        }

        .vp-donut-wrap {
          display: flex;
          align-items: center;
          justify-content: space-around;
          gap: 12px;
          padding: 3px 0;
        }

        .vp-donut {
          width: 125px;
          height: 125px;
          border-radius: 50%;
          background: conic-gradient(
            #278af5 0deg 201deg,
            #ffab17 201deg 321deg,
            #9846f9 321deg 342deg,
            #08c580 342deg 354deg,
            #a6e3c7 354deg 360deg
          );
          display: grid;
          place-items: center;
          position: relative;
          flex-shrink: 0;
          animation: vpFade .9s ease both;
        }

        .vp-donut::before {
          content: "";
          position: absolute;
          inset: 12px;
          border-radius: 50%;
          background: white;
        }

        .vp-donut-center {
          position: relative;
          z-index: 1;
          text-align: center;
        }

        .vp-donut-center strong {
          display: block;
          font-size: 19px;
          color: #092d70;
        }

        .vp-donut-center span {
          font-size: 10px;
          color: #7392c1;
        }

        .vp-legend {
          display: flex;
          flex-direction: column;
          gap: 12px;
          flex: 1;
          min-width: 0;
        }

        .vp-legend-row {
          display: flex;
          align-items: center;
          gap: 8px;
          font-size: 10px;
          color: #5279b8;
          min-width: 0;
        }

        .vp-legend-dot {
          width: 10px;
          height: 10px;
          border-radius: 50%;
          flex-shrink: 0;
        }

        .vp-legend-row span:nth-child(2) {
          flex: 1;
        }

        .vp-legend-row strong {
          color: #315d9f;
          font-weight: 650;
          white-space: nowrap;
        }

        .vp-quick-grid {
          display: grid;
          grid-template-columns: repeat(2,minmax(0,1fr));
          gap: 9px;
        }

        .vp-quick-card {
          border: 1px solid var(--vp-border);
          background: white;
          padding: 11px 9px;
          border-radius: 11px;
          display: flex;
          align-items: center;
          gap: 9px;
          text-align: left;
          transition: .25s ease;
          min-width: 0;
        }

        .vp-quick-card:hover {
          border-color: #a7ceff;
          background: #f7fbff;
          transform: translateY(-3px);
          box-shadow: 0 5px 14px rgba(30,100,180,.07);
        }

        .vp-quick-icon {
          width: 34px;
          height: 34px;
          border-radius: 50%;
          background: #fff1df;
          color: #ff790e;
          display: grid;
          place-items: center;
          flex-shrink: 0;
        }

        .vp-quick-icon svg {
          width: 17px;
          height: 17px;
        }

        .vp-quick-card strong {
          display: block;
          color: #123b79;
          font-size: 10px;
        }

        .vp-quick-card small {
          display: block;
          color: #8aa6cc;
          font-size: 9px;
          margin-top: 4px;
        }

        .vp-promo {
          padding: 16px;
          border: 1px solid #ffe7d8;
          background: linear-gradient(120deg,#fff2e7,#fffaf6);
          border-radius: 13px;
          display: flex;
          align-items: center;
          gap: 12px;
          position: relative;
          overflow: hidden;
        }

        .vp-promo-icon {
          width: 65px;
          height: 65px;
          flex-shrink: 0;
          border-radius: 50%;
          background: #ffeadb;
          color: #ff5900;
          display: grid;
          place-items: center;
        }

        .vp-promo-icon svg {
          width: 30px;
          height: 30px;
        }

        .vp-promo-content {
          position: relative;
          z-index: 1;
        }

        .vp-promo-content h4 {
          margin: 0;
          font-size: 12px;
          color: #143a76;
        }

        .vp-promo-content p {
          color: #7596c4;
          font-size: 9px;
          line-height: 1.6;
          margin: 5px 0 10px;
        }

        .vp-promo-content button {
          border: 0;
          border-radius: 20px;
          background: linear-gradient(120deg,#ff670d,#ff3d00);
          color: white;
          padding: 9px 13px;
          font-size: 10px;
          font-weight: 700;
          transition: .2s;
        }

        .vp-promo-content button:hover {
          transform: translateY(-2px);
          box-shadow: 0 5px 12px rgba(255,77,0,.2);
        }

        .vp-empty {
          padding: 40px 15px;
          text-align: center;
          color: #7898c5;
          font-size: 12px;
        }

        .vp-empty svg {
          display: block;
          margin: 0 auto 10px;
          width: 30px;
          height: 30px;
          color: #9ab8df;
        }

        .vp-modal-overlay {
          position: fixed;
          inset: 0;
          z-index: 1000;
          background: rgba(5,25,55,.5);
          backdrop-filter: blur(5px);
          display: grid;
          place-items: center;
          padding: 16px;
          animation: vpFade .2s ease;
        }

        .vp-modal {
          background: white;
          width: 100%;
          max-width: 430px;
          border-radius: 18px;
          padding: 24px;
          box-shadow: 0 20px 60px rgba(0,0,0,.2);
          animation: vpSlide .3s ease;
        }

        .vp-modal-header {
          display: flex;
          align-items: center;
          justify-content: space-between;
          margin-bottom: 20px;
        }

        .vp-modal-header h2 {
          margin: 0;
          color: #092d70;
          font-size: 19px;
        }

        .vp-close {
          width: 34px;
          height: 34px;
          display: grid;
          place-items: center;
          border: 1px solid var(--vp-border);
          background: white;
          border-radius: 9px;
          color: #5278b7;
        }

        .vp-modal label {
          display: block;
          color: #5477ac;
          font-size: 12px;
          font-weight: 600;
          margin-bottom: 8px;
        }

        .vp-modal input {
          width: 100%;
          border: 1px solid var(--vp-border);
          padding: 13px;
          border-radius: 10px;
          outline: none;
          color: var(--vp-dark);
          margin-bottom: 17px;
        }

        .vp-modal input:focus {
          border-color: #70aaff;
        }

        .vp-balance {
          padding: 16px;
          border-radius: 12px;
          background: #f1f7ff;
          margin-bottom: 18px;
        }

        .vp-balance small {
          color: #7794bf;
          font-size: 11px;
        }

        .vp-balance strong {
          display: block;
          margin-top: 5px;
          font-size: 23px;
          color: #092d70;
        }

        .vp-modal-submit {
          width: 100%;
          padding: 13px;
        }

        .vp-notice {
          position: fixed;
          right: 25px;
          bottom: 25px;
          z-index: 1100;
          padding: 14px 20px;
          border-radius: 12px;
          background: #092d70;
          color: white;
          font-size: 12px;
          box-shadow: 0 8px 30px rgba(0,0,0,.15);
          animation: vpSlide .3s ease;
          max-width: calc(100vw - 40px);
        }

        .vp-detail-row {
          display: flex;
          justify-content: space-between;
          gap: 12px;
          padding: 12px 0;
          border-bottom: 1px solid #edf3fb;
          font-size: 12px;
        }

        .vp-detail-row span {
          color: #7794bf;
        }

        .vp-detail-row strong {
          color: #123b79;
          text-align: right;
        }

        @media(max-width: 1150px) {
          .vp-main-grid {
            grid-template-columns: minmax(0,1.6fr) minmax(260px,.85fr);
          }

          .vp-stats {
            grid-template-columns: repeat(2,minmax(0,1fr));
          }
        }

        @media(max-width: 850px) {
          .vp-page {
            padding: 14px;
          }

          .vp-main-grid {
            grid-template-columns: 1fr;
          }

          .vp-side {
            display: grid;
            grid-template-columns: repeat(2,minmax(0,1fr));
            align-items: start;
          }
        }

        @media(max-width: 580px) {
          .vp-page {
            padding: 10px;
          }

          .vp-heading {
            align-items: flex-start;
            flex-direction: column;
            padding: 14px;
          }

          .vp-heading-actions {
            width: 100%;
            justify-content: space-between;
          }

          .vp-heading h1 {
            font-size: 23px;
          }

          .vp-heading p {
            font-size: 11px;
            line-height: 1.5;
          }

          .vp-heading-icon {
            width: 48px;
            height: 48px;
          }

          .vp-date-btn {
            font-size: 10px;
            padding: 10px;
          }

          .vp-primary-btn {
            padding: 11px 12px;
            font-size: 10px;
          }

          .vp-stats {
            gap: 9px;
          }

          .vp-stat {
            min-height: 110px;
            padding: 12px 9px;
            gap: 8px;
          }

          .vp-stat-icon {
            width: 37px;
            height: 37px;
          }

          .vp-stat-icon svg {
            width: 19px;
          }

          .vp-stat-info {
            padding-top: 4px;
          }

          .vp-stat-title {
            font-size: 10px;
            white-space: normal;
          }

          .vp-stat-value {
            font-size: 17px;
          }

          .vp-stat-change {
            font-size: 9px;
            white-space: normal;
          }

          .vp-toolbar {
            flex-wrap: wrap;
          }

          .vp-search {
            flex-basis: 100%;
          }

          .vp-filter-btn {
            flex: 1;
            justify-content: center;
          }

          .vp-side {
            grid-template-columns: 1fr;
          }

          .vp-pagination {
            flex-direction: column;
            align-items: flex-start;
          }

          .vp-pagination-buttons {
            width: 100%;
            justify-content: flex-end;
          }

          .vp-donut {
            width: 110px;
            height: 110px;
          }

          .vp-legend {
            gap: 10px;
          }

          .vp-panel-header {
            padding: 13px;
          }
        }

        @media(prefers-reduced-motion: reduce) {
          .vp-page *,
          .vp-page *::before,
          .vp-page *::after {
            animation-duration: .01ms !important;
            animation-iteration-count: 1 !important;
            transition-duration: .01ms !important;
          }
        }
      `}</style>

      {/* PAGE HEADING */}
      <div className="vp-heading">
        <div className="vp-heading-left">
          <div className="vp-heading-icon">
            <Wallet />
          </div>
          <div>
            <h1>Payments</h1>
            <p>
              Track your earnings, manage transactions and view payment history.
            </p>
          </div>
        </div>

        <div className="vp-heading-actions">
          <div className="vp-date-wrap">
            <button
              className="vp-date-btn"
              onClick={() => setShowPeriod(!showPeriod)}
            >
              <CalendarDays size={16} />
              {period === "This Month"
                ? "May 1, 2025 – May 31, 2025"
                : period}
              <ChevronDown size={14} />
            </button>

            {showPeriod && (
              <div className="vp-dropdown">
                {["This Month", "Last Month", "Last 7 Days", "This Year"].map(
                  (item) => (
                    <button
                      key={item}
                      onClick={() => {
                        setPeriod(item);
                        setShowPeriod(false);
                      }}
                    >
                      {item}
                      {period === item && <Check size={14} />}
                    </button>
                  )
                )}
              </div>
            )}
          </div>

          <button
            className="vp-primary-btn"
            onClick={() => setShowWithdraw(true)}
          >
            <Wallet size={16} />
            Withdraw Funds
          </button>
        </div>
      </div>

      {/* STATISTICS */}
      <div className="vp-stats">
        {stats.map((stat, index) => {
          const Icon = stat.icon;

          return (
            <div className="vp-stat" key={stat.title}>
              <div className={`vp-stat-icon vp-${stat.color}`}>
                <Icon />
              </div>

              <div className="vp-stat-info">
                <div className="vp-stat-title">{stat.title}</div>
                <div className="vp-stat-value">{stat.value}</div>

                <div className="vp-stat-change">
                  {stat.positive ? (
                    <TrendingUp className="vp-up" />
                  ) : (
                    <TrendingDown className="vp-down" />
                  )}

                  <strong className={stat.positive ? "vp-up" : "vp-down"}>
                    {stat.change}
                  </strong>
                  from last month
                </div>
              </div>
            </div>
          );
        })}
      </div>

      {/* MAIN CONTENT */}
      <div className="vp-main-grid">

        {/* TRANSACTIONS TABLE */}
        <section className="vp-panel vp-transactions">
          <div className="vp-panel-header">
            <h3>Recent Transactions</h3>

            <button
              className="vp-link-btn"
              onClick={() => {
                setSearch("");
                setStatusFilter("All");
                setPage(1);
              }}
            >
              View All <ArrowRight size={14} />
            </button>
          </div>

          <div className="vp-toolbar">
            <div className="vp-search">
              <Search />
              <input
                type="text"
                placeholder="Search by customer, service, or payment..."
                value={search}
                onChange={(e) => {
                  setSearch(e.target.value);
                  setPage(1);
                }}
              />

              {search && (
                <button
                  onClick={() => setSearch("")}
                  style={{
                    border: 0,
                    background: "none",
                    color: "#7194c3",
                    display: "grid",
                    placeItems: "center",
                  }}
                >
                  <X size={15} />
                </button>
              )}
            </div>

            <div className="vp-filter-wrap">
              <button
                className="vp-filter-btn"
                onClick={() => setShowFilter(!showFilter)}
              >
                <Settings size={14} />
                {statusFilter === "All" ? "Filter" : statusFilter}
                <ChevronDown size={13} />
              </button>

              {showFilter && (
                <div className="vp-dropdown">
                  {["All", "Completed", "Pending", "Failed"].map((item) => (
                    <button
                      key={item}
                      onClick={() => changeFilter(item)}
                    >
                      {item}
                      {statusFilter === item && <Check size={14} />}
                    </button>
                  ))}
                </div>
              )}
            </div>

            <button
              className="vp-filter-btn"
              onClick={handleExport}
              title="Export transactions as CSV"
            >
              <Download size={14} />
              Export
            </button>
          </div>

          <div className="vp-table-scroll">
            <table className="vp-table">
              <thead>
                <tr>
                  <th>Date</th>
                  <th>Customer</th>
                  <th>Service</th>
                  <th>Amount</th>
                  <th>Status</th>
                  <th>Payment Method</th>
                  <th>Action</th>
                </tr>
              </thead>

              <tbody>
                {currentTransactions.map((transaction) => (
                  <tr key={transaction.id}>
                    <td>
                      <div>{transaction.date}</div>
                      <div style={{
                        fontSize: 9,
                        color: "#86a2c9",
                        marginTop: 4
                      }}>
                        {transaction.time}
                      </div>
                    </td>

                    <td>
                      <div className="vp-customer">
                        <img
                          className="vp-avatar"
                          src={transaction.avatar}
                          alt={transaction.name}
                        />

                        <div>
                          <div className="vp-customer-name">
                            {transaction.name}
                          </div>
                          <div className="vp-customer-email">
                            {transaction.email}
                          </div>
                        </div>
                      </div>
                    </td>

                    <td>{transaction.service}</td>

                    <td className="vp-amount">
                      {formatMoney(transaction.amount)}
                    </td>

                    <td>
                      <span
                        className={`vp-status ${transaction.status.toLowerCase()}`}
                      >
                        {transaction.status}
                      </span>
                    </td>

                    <td>
                      <div className="vp-method">
                        {transaction.method === "Bank Transfer" ? (
                          <Building2 />
                        ) : transaction.method === "Cash" ? (
                          <Banknote />
                        ) : transaction.method === "USSD" ? (
                          <Receipt />
                        ) : (
                          <CreditCard />
                        )}

                        {transaction.method}
                      </div>
                    </td>

                    <td className="vp-action-cell">
                      <button
                        className="vp-more-btn"
                        onClick={() =>
                          setActiveMenu(
                            activeMenu === transaction.id
                              ? null
                              : transaction.id
                          )
                        }
                      >
                        <MoreHorizontal size={19} />
                      </button>

                      {activeMenu === transaction.id && (
                        <div className="vp-table-menu">
                          <button
                            onClick={() => {
                              setSelectedTransaction(transaction);
                              setActiveMenu(null);
                            }}
                          >
                            <Eye size={14} /> View Details
                          </button>

                          <button
                            onClick={() => {
                              showNotice(
                                `Receipt for ${transaction.name} selected.`
                              );
                              setActiveMenu(null);
                            }}
                          >
                            <Download size={14} /> Download Receipt
                          </button>
                        </div>
                      )}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>

            {currentTransactions.length === 0 && (
              <div className="vp-empty">
                <Search />
                No transactions found.
                <p>Try another search term or filter.</p>
              </div>
            )}
          </div>

          <div className="vp-pagination">
            <span className="vp-pagination-label">
              Showing{" "}
              {filteredTransactions.length === 0
                ? 0
                : (page - 1) * itemsPerPage + 1}
              {" - "}
              {Math.min(
                page * itemsPerPage,
                filteredTransactions.length
              )}{" "}
              of {filteredTransactions.length} transactions
            </span>

            <div className="vp-pagination-buttons">
              <button
                className="vp-page-btn"
                disabled={page === 1}
                onClick={() => setPage((p) => Math.max(1, p - 1))}
              >
                <ChevronLeft size={16} />
              </button>

              {Array.from(
                { length: totalPages },
                (_, index) => index + 1
              ).map((number) => (
                <button
                  key={number}
                  className={`vp-page-btn ${
                    page === number ? "active" : ""
                  }`}
                  onClick={() => setPage(number)}
                >
                  {number}
                </button>
              ))}

              <button
                className="vp-page-btn"
                disabled={page === totalPages}
                onClick={() =>
                  setPage((p) => Math.min(totalPages, p + 1))
                }
              >
                <ChevronRight size={16} />
              </button>
            </div>
          </div>
        </section>

        {/* RIGHT SIDEBAR */}
        <aside className="vp-side">

          {/* EARNINGS OVERVIEW */}
          <section className="vp-panel vp-side-panel">
            <div className="vp-side-title">
              <h3>Earnings Overview</h3>

              <select
                className="vp-small-select"
                value={period}
                onChange={(e) => setPeriod(e.target.value)}
              >
                <option>This Month</option>
                <option>Last Month</option>
                <option>Last 7 Days</option>
                <option>This Year</option>
              </select>
            </div>

            <div className="vp-chart">
              <svg viewBox="0 0 500 195" preserveAspectRatio="none">
                <defs>
                  <linearGradient
                    id="vpChartGradient"
                    x1="0"
                    x2="0"
                    y1="0"
                    y2="1"
                  >
                    <stop offset="0%" stopColor="#ff7b30" stopOpacity=".25" />
                    <stop offset="100%" stopColor="#ff7b30" stopOpacity=".01" />
                  </linearGradient>
                </defs>

                {[10, 50, 90, 130, 170].map((y) => (
                  <line
                    key={y}
                    x1="45"
                    y1={y}
                    x2="475"
                    y2={y}
                    className="vp-chart-grid"
                  />
                ))}

                {[0, 20, 40, 60, 80].map((label, i) => (
                  <text
                    key={label}
                    x="8"
                    y={174 - i * 40}
                    className="vp-chart-label"
                  >
                    {label}K
                  </text>
                ))}

                <path
                  d={`${chartPath.replaceAll(
                    /(\d+) (\d+)/g,
                    (_, x, y) => `${Number(x) + 45} ${Number(y) + 10}`
                  )} L 511 180 L 45 180 Z`}
                  fill="url(#vpChartGradient)"
                  transform="translate(-45,0)"
                />

                <path
                  d={chartPath}
                  className="vp-chart-line"
                  transform="translate(45,10)"
                />

                {chartPoints.map(([x, y], index) => (
                  <circle
                    key={index}
                    cx={x + 45}
                    cy={y + 10}
                    r={index === chartPoints.length - 1 ? 5 : 3}
                    className="vp-chart-dot"
                  />
                ))}

                {["May 1", "May 7", "May 14", "May 21", "May 31"].map(
                  (label, i) => (
                    <text
                      key={label}
                      x={45 + i * 105}
                      y="193"
                      textAnchor="middle"
                      className="vp-chart-label"
                    >
                      {label}
                    </text>
                  )
                )}
              </svg>
            </div>
          </section>

          {/* PAYMENT METHODS */}
          <section className="vp-panel vp-side-panel">
            <div className="vp-side-title">
              <h3>Payment Methods</h3>
            </div>

            <div className="vp-donut-wrap">
              <div className="vp-donut">
                <div className="vp-donut-center">
                  <strong>18</strong>
                  <span>Transactions</span>
                </div>
              </div>

              <div className="vp-legend">
                {[
                  ["Card", "10 (56%)", "#278af5"],
                  ["Bank Transfer", "6 (33%)", "#ffab17"],
                  ["USSD", "1 (6%)", "#9846f9"],
                  ["Cash", "1 (6%)", "#08c580"],
                ].map(([name, value, color]) => (
                  <div className="vp-legend-row" key={name}>
                    <span
                      className="vp-legend-dot"
                      style={{ background: color }}
                    />
                    <span>{name}</span>
                    <strong>{value}</strong>
                  </div>
                ))}
              </div>
            </div>
          </section>

          {/* QUICK ACTIONS */}
          <section className="vp-panel vp-side-panel">
            <div className="vp-side-title">
              <h3>Quick Actions</h3>
            </div>

            <div className="vp-quick-grid">
              <button
                className="vp-quick-card"
                onClick={() => setShowWithdraw(true)}
              >
                <div className="vp-quick-icon">
                  <Wallet />
                </div>
                <div>
                  <strong>Withdraw Funds</strong>
                  <small>Transfer your earnings</small>
                </div>
              </button>

              <button
                className="vp-quick-card"
                onClick={handleExport}
              >
                <div className="vp-quick-icon">
                  <FileText />
                </div>
                <div>
                  <strong>View Transactions</strong>
                  <small>See full history</small>
                </div>
              </button>

              <button
                className="vp-quick-card"
                onClick={() => showNotice("Payment settings opened.")}
              >
                <div className="vp-quick-icon">
                  <Settings />
                </div>
                <div>
                  <strong>Payment Settings</strong>
                  <small>Manage payment info</small>
                </div>
              </button>

              <button
                className="vp-quick-card"
                onClick={handleExport}
              >
                <div className="vp-quick-icon">
                  <Download />
                </div>
                <div>
                  <strong>Generate Report</strong>
                  <small>Download statement</small>
                </div>
              </button>
            </div>
          </section>

          {/* PROMOTION */}
          <section className="vp-promo">
            <div className="vp-promo-icon">
              <Wallet />
            </div>

            <div className="vp-promo-content">
              <h4>Get Paid Faster</h4>
              <p>
                Set up your preferred payment method and receive your
                earnings instantly.
              </p>

              <button
                onClick={() => showNotice("Payment settings opened.")}
              >
                Update Payment Settings <ArrowRight size={12} />
              </button>
            </div>
          </section>

        </aside>
      </div>

      {/* WITHDRAWAL MODAL */}
      {showWithdraw && (
        <div
          className="vp-modal-overlay"
          onClick={(e) => {
            if (e.target === e.currentTarget) {
              setShowWithdraw(false);
            }
          }}
        >
          <form
            className="vp-modal"
            onSubmit={handleWithdraw}
          >
            <div className="vp-modal-header">
              <h2>Withdraw Funds</h2>

              <button
                type="button"
                className="vp-close"
                onClick={() => setShowWithdraw(false)}
              >
                <X size={18} />
              </button>
            </div>

            <div className="vp-balance">
              <small>Available Balance</small>
              <strong>₦320,000</strong>
            </div>

            <label htmlFor="vp-withdraw-amount">
              Withdrawal Amount (₦)
            </label>

            <input
              id="vp-withdraw-amount"
              type="number"
              min="1"
              max="320000"
              placeholder="Enter amount"
              value={withdrawAmount}
              onChange={(e) => setWithdrawAmount(e.target.value)}
              required
            />

            <button
              className="vp-primary-btn vp-modal-submit"
              type="submit"
            >
              <Wallet size={16} />
              Continue Withdrawal
            </button>

            <p style={{
              fontSize: 10,
              color: "#88a1c5",
              textAlign: "center",
              marginTop: 13,
            }}>
              Demo interface: connect your payment backend to process
              real withdrawals.
            </p>
          </form>
        </div>
      )}

      {/* TRANSACTION DETAILS */}
      {selectedTransaction && (
        <div
          className="vp-modal-overlay"
          onClick={(e) => {
            if (e.target === e.currentTarget) {
              setSelectedTransaction(null);
            }
          }}
        >
          <div className="vp-modal">
            <div className="vp-modal-header">
              <h2>Transaction Details</h2>

              <button
                className="vp-close"
                onClick={() => setSelectedTransaction(null)}
              >
                <X size={18} />
              </button>
            </div>

            <div style={{
              display: "flex",
              alignItems: "center",
              gap: 12,
              marginBottom: 18,
            }}>
              <img
                src={selectedTransaction.avatar}
                alt={selectedTransaction.name}
                className="vp-avatar"
                style={{ width: 48, height: 48 }}
              />
              <div>
                <strong style={{ fontSize: 14 }}>
                  {selectedTransaction.name}
                </strong>
                <div style={{
                  fontSize: 11,
                  color: "#7794bf",
                  marginTop: 4,
                }}>
                  {selectedTransaction.email}
                </div>
              </div>
            </div>

            <div className="vp-balance">
              <small>Transaction Amount</small>
              <strong>{formatMoney(selectedTransaction.amount)}</strong>
            </div>

            {[
              ["Transaction ID", `CC-${selectedTransaction.id}0525`],
              ["Service", selectedTransaction.service],
              ["Date", selectedTransaction.date],
              ["Time", selectedTransaction.time],
              ["Payment Method", selectedTransaction.method],
              ["Status", selectedTransaction.status],
            ].map(([label, value]) => (
              <div className="vp-detail-row" key={label}>
                <span>{label}</span>
                <strong>{value}</strong>
              </div>
            ))}

            <button
              className="vp-primary-btn vp-modal-submit"
              style={{ marginTop: 20 }}
              onClick={() => setSelectedTransaction(null)}
            >
              Close Details
            </button>
          </div>
        </div>
      )}

      {/* NOTIFICATION */}
      {notice && (
        <div className="vp-notice">
          {notice}
        </div>
      )}
    </div>
  );
}

export default VendorPayment;
