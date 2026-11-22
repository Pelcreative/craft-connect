
import  { useMemo, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  Search,
  Users,
  Store,
  CheckCircle2,
  Star,
  Crown,
  TrendingUp,
  CalendarDays,
  MapPin,
  Download,
  ChevronDown,
  MoreVertical,
  Filter,
  Bell,
  Camera,
  CalendarCheck,
  CreditCard,
  ArrowUpRight,
  ArrowRight,
  X,
  Grid2X2,
  Trophy,
   Eye,
  Ban,
  UserCheck,
} from "lucide-react";

const vendorsData = [
  {
    id: 1,
    name: "Zainab Yusuf",
    business: "Zainab's Fashion Hub",
    category: "Fashion Design",
    location: "Lagos",
    rating: 4.8,
    status: "Active",
    image: "https://i.pravatar.cc/100?img=47",
  },
  {
    id: 2,
    name: "Tolu Adekunle",
    business: "Tolu Events & Decor",
    category: "Events",
    location: "Abuja",
    rating: 4.7,
    status: "Active",
    image: "https://i.pravatar.cc/100?img=12",
  },
  {
    id: 3,
    name: "Emeka Okafor",
    business: "Emeka's Photography",
    category: "Photography",
    location: "Lagos",
    rating: 4.8,
    status: "Active",
    image: "https://i.pravatar.cc/100?img=13",
  },
  {
    id: 4,
    name: "Chioma Daniels",
    business: "Chioma's Makeup",
    category: "Makeup",
    location: "Port Harcourt",
    rating: 4.6,
    status: "Pending",
    image: "https://i.pravatar.cc/100?img=44",
  },
  {
    id: 5,
    name: "Ibrahim Bello",
    business: "Bello Tailoring",
    category: "Tailoring",
    location: "Abuja",
    rating: 4.5,
    status: "Active",
    image: "https://i.pravatar.cc/100?img=68",
  },
  {
    id: 6,
    name: "Amaka Eze",
    business: "Amaka Catering",
    category: "Catering",
    location: "Lagos",
    rating: 4.9,
    status: "Active",
    image: "https://i.pravatar.cc/100?img=49",
  },
  {
    id: 7,
    name: "David James",
    business: "DJ Events & Planning",
    category: "Events",
    location: "Ibadan",
    rating: 4.4,
    status: "Pending",
    image: "https://i.pravatar.cc/100?img=11",
  },
];

const activities = [
  {
    title: "New vendor registration",
    subtitle: "Zainab's Fashion Hub",
    time: "2 mins ago",
    icon: Store,
  },
  {
    title: "Vendor updated profile",
    subtitle: "Emeka's Photography",
    time: "15 mins ago",
    icon: Camera,
  },
  {
    title: "New booking from vendor",
    subtitle: "Tolu Events & Decor",
    time: "1 hour ago",
    icon: CalendarCheck,
  },
  {
    title: "Vendor payment received",
    subtitle: "Chioma's Makeup",
    time: "2 hours ago",
    icon: CreditCard,
  },
];

const stats = [
  {
    title: "Total Vendors",
    value: "532",
    change: "+8.2%",
    icon: Store,
    color: "#ff7900",
    bg: "#fff0e3",
    points: "0,48 16,28 32,35 48,15 64,20 80,5 96,12 112,0",
  },
  {
    title: "Active Vendors",
    value: "489",
    change: "+10.1%",
    icon: CheckCircle2,
    color: "#123f68",
    bg: "#eaf1f8",
    points: "0,48 16,30 32,35 48,15 64,22 80,8 96,15 112,0",
  },
  {
    title: "Top Rated Vendors",
    value: "124",
    change: "+15.3%",
    icon: Star,
    color: "#ff7900",
    bg: "#fff0e3",
    points: "0,48 16,28 32,35 48,15 64,20 80,5 96,12 112,0",
  },
  {
    title: "New This Month",
    value: "68",
    change: "+20.0%",
    icon: Crown,
    color: "#123f68",
    bg: "#eaf1f8",
    points: "0,48 16,30 32,35 48,15 64,22 80,8 96,15 112,0",
  },
];

const growthData = [55, 145, 130, 225, 170, 205, 275, 225, 280, 310, 260, 320, 355];

const categories = [
  { name: "Fashion Designers", value: 35, color: "#ff7900" },
  { name: "Caterers", value: 28, color: "#123f68" },
  { name: "Photographers", value: 20, color: "#ffc18f" },
  { name: "Decorators", value: 10, color: "#405d7f" },
  { name: "Others", value: 7, color: "#dce3eb" },
];

const topVendors = [
  {
    name: "Zainab's Fashion Hub",
    rating: "4.8",
    reviews: "124 reviews",
    growth: "+22%",
    image: "https://i.pravatar.cc/100?img=47",
  },
  {
    name: "Tolu Events & Decor",
    rating: "4.7",
    reviews: "98 reviews",
    growth: "+18%",
    image: "https://i.pravatar.cc/100?img=12",
  },
  {
    name: "Emeka's Photography",
    rating: "4.8",
    reviews: "87 reviews",
    growth: "+25%",
    image: "https://i.pravatar.cc/100?img=13",
  },
];

const fadeUp = {
  hidden: { opacity: 0, y: 22 },
  visible: { opacity: 1, y: 0 },
};

const stagger = {
  hidden: {},
  visible: {
    transition: {
      staggerChildren: 0.08,
    },
  },
};

export default function AdminVendor() {
  const [search, setSearch] = useState("");
  const [statusFilter, setStatusFilter] = useState("All");
  const [showFilter, setShowFilter] = useState(false);
  const [activeMenu, setActiveMenu] = useState(null);
  const [selectedPeriod, setSelectedPeriod] = useState("Last 30 days");
  const [selectedVendor, setSelectedVendor] = useState(null);
  const [vendors, setVendors] = useState(vendorsData);

  const filteredVendors = useMemo(() => {
    return vendors.filter((vendor) => {
      const searchMatch = [
        vendor.name,
        vendor.business,
        vendor.category,
        vendor.location,
      ]
        .join(" ")
        .toLowerCase()
        .includes(search.toLowerCase());

      const statusMatch =
        statusFilter === "All" || vendor.status === statusFilter;

      return searchMatch && statusMatch;
    });
  }, [vendors, search, statusFilter]);

  const exportVendors = () => {
    const headers = [
      "Vendor",
      "Business Name",
      "Category",
      "Location",
      "Rating",
      "Status",
    ];

    const rows = filteredVendors.map((vendor) => [
      vendor.name,
      vendor.business,
      vendor.category,
      vendor.location,
      vendor.rating,
      vendor.status,
    ]);

    const csv = [
      headers.join(","),
      ...rows.map((row) =>
        row.map((value) => `"${String(value).replace(/"/g, '""')}"`).join(",")
      ),
    ].join("\n");

    const blob = new Blob([csv], {
      type: "text/csv;charset=utf-8;",
    });

    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");

    link.href = url;
    link.download = "craftconnect-vendors.csv";
    link.click();

    URL.revokeObjectURL(url);
  };

  const updateVendorStatus = (id, newStatus) => {
    setVendors((previous) =>
      previous.map((vendor) =>
        vendor.id === id ? { ...vendor, status: newStatus } : vendor
      )
    );
    setActiveMenu(null);
  };

  return (
    <div className="vendor-page">
      <style>{`
        .vendor-page {
          --orange: #ff7900;
          --orange-dark: #ef6800;
          --navy: #102f59;
          --muted: #718096;
          --border: #f1e9e2;
          --green: #08a94d;
          width: 100%;
          min-height: 100%;
          padding: 26px 24px 35px;
          box-sizing: border-box;
          color: var(--navy);
          font-family: Inter, "Segoe UI", Arial, sans-serif;
          background: #fffaf6;
          overflow-x: hidden;
        }

        .vendor-page * {
          box-sizing: border-box;
        }

        .vendor-page button,
        .vendor-page input,
        .vendor-page select {
          font: inherit;
        }

        .vendor-page button {
          cursor: pointer;
        }

        .vendor-page .vendor-header {
          display: flex;
          justify-content: space-between;
          align-items: center;
          gap: 16px;
          margin-bottom: 23px;
        }

        .vendor-page .page-title {
          font-size: clamp(25px, 3vw, 35px);
          font-weight: 800;
          letter-spacing: -1px;
          margin: 0 0 5px;
          color: var(--navy);
        }

        .vendor-page .page-subtitle {
          font-size: 15px;
          color: #526b8b;
          margin: 0;
        }

        .vendor-page .period-select {
          display: flex;
          align-items: center;
          gap: 9px;
          background: white;
          color: var(--navy);
          border: 1px solid var(--border);
          padding: 12px 15px;
          border-radius: 30px;
          box-shadow: 0 3px 12px rgba(40, 30, 20, .04);
          font-size: 13px;
          font-weight: 700;
        }

        .vendor-page .stats-grid {
          display: grid;
          grid-template-columns: repeat(4, minmax(0, 1fr));
          gap: 14px;
          margin-bottom: 17px;
        }

        .vendor-page .stat-card {
          position: relative;
          min-width: 0;
          display: flex;
          align-items: center;
          gap: 15px;
          padding: 19px 15px;
          border: 1px solid #f5eee8;
          border-radius: 19px;
          background: white;
          box-shadow: 0 5px 20px rgba(90, 55, 25, .035);
          overflow: hidden;
          transition: box-shadow .25s, transform .25s;
        }

        .vendor-page .stat-card:hover {
          box-shadow: 0 12px 28px rgba(90, 55, 25, .09);
        }

        .vendor-page .stat-icon {
          width: 61px;
          height: 61px;
          min-width: 61px;
          border-radius: 50%;
          display: grid;
          place-items: center;
          color: white;
        }

        .vendor-page .stat-title {
          font-size: 13px;
          font-weight: 600;
          color: #40536e;
          margin-bottom: 5px;
          white-space: nowrap;
        }

        .vendor-page .stat-value {
          font-size: 27px;
          line-height: 1.1;
          font-weight: 800;
          color: var(--navy);
          margin-bottom: 7px;
        }

        .vendor-page .stat-change {
          font-size: 12px;
          color: var(--green);
          font-weight: 700;
        }

        .vendor-page .mini-chart {
          width: 100px;
          height: 53px;
          position: absolute;
          right: 12px;
          bottom: 13px;
          opacity: .95;
        }

        .vendor-page .dashboard-grid {
          display: grid;
          grid-template-columns: 1.45fr 1.05fr 1.05fr;
          gap: 14px;
          margin-bottom: 17px;
          align-items: stretch;
        }

        .vendor-page .panel {
          background: white;
          border: 1px solid #f2ebe5;
          border-radius: 19px;
          padding: 17px;
          box-shadow: 0 5px 18px rgba(90, 55, 25, .035);
          min-width: 0;
        }

        .vendor-page .panel-heading {
          display: flex;
          justify-content: space-between;
          align-items: center;
          gap: 10px;
          margin-bottom: 19px;
        }

        .vendor-page .panel-title {
          display: flex;
          align-items: center;
          gap: 10px;
          font-size: 16px;
          font-weight: 800;
          margin: 0;
          color: var(--navy);
        }

        .vendor-page .panel-title svg {
          color: var(--orange);
        }

        .vendor-page .small-select {
          border: 1px solid #eee8e3;
          border-radius: 25px;
          padding: 8px 11px;
          background: #fff;
          color: var(--navy);
          font-size: 11px;
          font-weight: 700;
          outline: none;
        }

        .vendor-page .growth-chart {
          height: 207px;
          width: 100%;
          position: relative;
        }

        .vendor-page .growth-chart svg {
          width: 100%;
          height: 100%;
          overflow: visible;
        }

        .vendor-page .chart-legend {
          position: absolute;
          right: 7px;
          top: -5px;
          padding: 7px 12px;
          border-radius: 25px;
          background: #fff3e7;
          font-size: 11px;
          font-weight: 700;
          color: var(--navy);
        }

        .vendor-page .donut-content {
          display: flex;
          align-items: center;
          justify-content: space-around;
          gap: 15px;
          min-height: 210px;
        }

        .vendor-page .donut {
          width: 170px;
          height: 170px;
          flex-shrink: 0;
          border-radius: 50%;
          background: conic-gradient(
            #ff7900 0% 35%,
            white 35% 35.8%,
            #123f68 35.8% 63.8%,
            white 63.8% 64.6%,
            #ffc18f 64.6% 84.6%,
            white 84.6% 85.4%,
            #405d7f 85.4% 95.4%,
            white 95.4% 96.2%,
            #dce3eb 96.2% 100%
          );
          display: grid;
          place-items: center;
        }

        .vendor-page .donut-inner {
          width: 105px;
          height: 105px;
          background: white;
          border-radius: 50%;
          display: flex;
          flex-direction: column;
          align-items: center;
          justify-content: center;
        }

        .vendor-page .donut-inner strong {
          font-size: 25px;
          font-weight: 800;
        }

        .vendor-page .donut-inner span {
          font-size: 12px;
          font-weight: 700;
        }

        .vendor-page .legend-list {
          display: flex;
          flex-direction: column;
          gap: 17px;
          min-width: 135px;
        }

        .vendor-page .legend-item {
          display: flex;
          align-items: center;
          gap: 8px;
          font-size: 11px;
          white-space: nowrap;
          color: #334966;
        }

        .vendor-page .legend-dot {
          width: 10px;
          height: 10px;
          border-radius: 50%;
          flex-shrink: 0;
        }

        .vendor-page .legend-item strong {
          margin-left: auto;
          color: var(--navy);
        }

        .vendor-page .top-vendor {
          display: flex;
          align-items: center;
          gap: 11px;
          padding: 10px 0;
          border-bottom: 1px solid #f4f0ed;
        }

        .vendor-page .top-vendor:last-child {
          border-bottom: none;
        }

        .vendor-page .avatar {
          width: 45px;
          height: 45px;
          border-radius: 50%;
          object-fit: cover;
          background: #f1e7dc;
          flex-shrink: 0;
        }

        .vendor-page .top-vendor-name {
          font-size: 12px;
          font-weight: 750;
          margin-bottom: 5px;
        }

        .vendor-page .top-vendor-rating {
          font-size: 11px;
          color: #536b8a;
        }

        .vendor-page .top-vendor-rating span {
          color: #ff9900;
          font-size: 15px;
        }

        .vendor-page .growth-pill {
          margin-left: auto;
          white-space: nowrap;
          padding: 7px 9px;
          border-radius: 20px;
          background: #fff1e3;
          color: var(--orange);
          font-size: 11px;
          font-weight: 800;
        }

        .vendor-page .text-link {
          color: var(--orange);
          font-weight: 700;
          font-size: 12px;
          display: flex;
          align-items: center;
          gap: 5px;
          border: none;
          background: transparent;
          white-space: nowrap;
        }

        .vendor-page .bottom-grid {
          display: grid;
          grid-template-columns: minmax(0, 2.6fr) minmax(270px, 1fr);
          gap: 14px;
          align-items: stretch;
        }

        .vendor-page .table-panel {
          padding: 0;
          overflow: visible;
        }

        .vendor-page .table-toolbar {
          display: flex;
          justify-content: space-between;
          align-items: center;
          gap: 12px;
          flex-wrap: wrap;
          padding: 15px;
          border-bottom: 1px solid #f2eeea;
        }

        .vendor-page .toolbar-title {
          display: flex;
          align-items: center;
          gap: 10px;
          font-size: 17px;
          font-weight: 800;
          white-space: nowrap;
        }

        .vendor-page .toolbar-title svg {
          color: var(--orange);
        }

        .vendor-page .toolbar-actions {
          display: flex;
          align-items: center;
          gap: 9px;
          flex-wrap: wrap;
        }

        .vendor-page .search-box {
          display: flex;
          align-items: center;
          gap: 8px;
          padding: 9px 11px;
          width: 190px;
          border: 1px solid #eee9e5;
          border-radius: 25px;
          background: #fff;
          color: #7a8da5;
        }

        .vendor-page .search-box input {
          width: 100%;
          min-width: 0;
          border: none;
          outline: none;
          color: var(--navy);
          font-size: 11px;
          background: transparent;
        }

        .vendor-page .action-button {
          display: flex;
          align-items: center;
          justify-content: center;
          gap: 7px;
          padding: 9px 13px;
          border-radius: 25px;
          border: 1px solid #eee9e5;
          background: white;
          color: var(--navy);
          font-size: 12px;
          font-weight: 700;
        }

        .vendor-page .export-button {
          background: var(--orange);
          border-color: var(--orange);
          color: white;
          padding-left: 17px;
          padding-right: 17px;
        }

        .vendor-page .export-button:hover {
          background: var(--orange-dark);
        }

        .vendor-page .filter-wrap,
        .vendor-page .menu-wrap {
          position: relative;
        }

        .vendor-page .filter-dropdown,
        .vendor-page .vendor-dropdown {
          position: absolute;
          right: 0;
          top: calc(100% + 9px);
          z-index: 20;
          min-width: 155px;
          padding: 8px;
          border: 1px solid var(--border);
          border-radius: 13px;
          background: white;
          box-shadow: 0 12px 30px rgba(20, 35, 50, .13);
        }

        .vendor-page .filter-dropdown button,
        .vendor-page .vendor-dropdown button {
          width: 100%;
          padding: 10px;
          border: none;
          border-radius: 8px;
          background: white;
          color: var(--navy);
          text-align: left;
          font-size: 12px;
        }

        .vendor-page .filter-dropdown button:hover,
        .vendor-page .vendor-dropdown button:hover {
          background: #fff4e9;
          color: var(--orange);
        }

        .vendor-page .table-scroll {
          width: 100%;
          overflow-x: auto;
        }

        .vendor-page table {
          width: 100%;
          border-collapse: collapse;
          min-width: 740px;
        }

        .vendor-page th {
          padding: 13px 10px;
          background: #fffdfb;
          color: #50617a;
          font-size: 11px;
          font-weight: 800;
          text-align: left;
          white-space: nowrap;
        }

        .vendor-page td {
          padding: 8px 10px;
          border-top: 1px solid #f4f1ee;
          font-size: 12px;
          color: var(--navy);
          white-space: nowrap;
        }

        .vendor-page tbody tr {
          transition: background .2s;
        }

        .vendor-page tbody tr:hover {
          background: #fffaf5;
        }

        .vendor-page .vendor-person {
          display: flex;
          align-items: center;
          gap: 9px;
          font-weight: 650;
        }

        .vendor-page .table-avatar {
          width: 36px;
          height: 36px;
          border-radius: 50%;
          object-fit: cover;
        }

        .vendor-page .location-cell {
          display: flex;
          align-items: center;
          gap: 6px;
        }

        .vendor-page .location-cell svg {
          color: var(--orange);
          fill: var(--orange);
          stroke: white;
        }

        .vendor-page .rating-cell {
          color: #ff9900;
          font-weight: 800;
        }

        .vendor-page .rating-cell span {
          color: var(--navy);
          margin-left: 5px;
          font-weight: 600;
        }

        .vendor-page .status {
          display: inline-block;
          padding: 6px 12px;
          border-radius: 20px;
          font-size: 11px;
          font-weight: 750;
        }

        .vendor-page .status.active {
          color: #079844;
          background: #dcf8e6;
        }

        .vendor-page .status.pending {
          color: #ed7000;
          background: #fff0df;
        }

        .vendor-page .menu-button {
          border: none;
          background: transparent;
          color: var(--navy);
          display: grid;
          place-items: center;
          padding: 5px;
        }

        .vendor-page .empty-state {
          text-align: center;
          padding: 35px 15px;
          color: var(--muted);
          font-size: 13px;
        }

        .vendor-page .activity-panel {
          height: 100%;
        }

        .vendor-page .activity-list {
          position: relative;
          display: flex;
          flex-direction: column;
          gap: 18px;
        }

        .vendor-page .activity-list::before {
          content: "";
          position: absolute;
          left: 7px;
          top: 16px;
          bottom: 17px;
          width: 2px;
          background: #f5d6bd;
        }

        .vendor-page .activity-item {
          position: relative;
          display: flex;
          align-items: center;
          gap: 10px;
        }

        .vendor-page .activity-dot {
          width: 11px;
          height: 11px;
          border-radius: 50%;
          background: var(--orange);
          border: 2px solid white;
          flex-shrink: 0;
          z-index: 1;
        }

        .vendor-page .activity-icon {
          width: 43px;
          height: 43px;
          border-radius: 50%;
          background: #fff2e7;
          color: var(--orange);
          display: grid;
          place-items: center;
          flex-shrink: 0;
        }

        .vendor-page .activity-text {
          min-width: 0;
          flex: 1;
        }

        .vendor-page .activity-title {
          font-size: 11px;
          font-weight: 800;
          margin-bottom: 4px;
        }

        .vendor-page .activity-subtitle {
          font-size: 10px;
          color: #60738e;
          overflow: hidden;
          text-overflow: ellipsis;
        }

        .vendor-page .activity-time {
          font-size: 10px;
          color: #6f829b;
          white-space: nowrap;
          align-self: flex-start;
          margin-top: 5px;
        }

        .vendor-page .modal-overlay {
          position: fixed;
          inset: 0;
          background: rgba(9, 25, 48, .45);
          z-index: 100;
          display: grid;
          place-items: center;
          padding: 20px;
        }

        .vendor-page .vendor-modal {
          width: 100%;
          max-width: 410px;
          background: white;
          border-radius: 20px;
          padding: 25px;
          box-shadow: 0 20px 60px rgba(0,0,0,.2);
          position: relative;
        }

        .vendor-page .modal-close {
          position: absolute;
          top: 15px;
          right: 15px;
          border: none;
          background: #f6f6f6;
          width: 32px;
          height: 32px;
          border-radius: 50%;
          display: grid;
          place-items: center;
          color: var(--navy);
        }

        .vendor-page .modal-avatar {
          width: 75px;
          height: 75px;
          object-fit: cover;
          border-radius: 50%;
          margin-bottom: 13px;
        }

        .vendor-page .modal-details {
          display: flex;
          flex-direction: column;
          gap: 13px;
          margin-top: 20px;
        }

        .vendor-page .modal-detail {
          display: flex;
          justify-content: space-between;
          gap: 12px;
          padding-bottom: 10px;
          border-bottom: 1px solid #f1eeeb;
          font-size: 13px;
        }

        .vendor-page .modal-detail span:first-child {
          color: var(--muted);
        }

        @media (max-width: 1150px) {
          .vendor-page .stats-grid {
            grid-template-columns: repeat(2, minmax(0, 1fr));
          }

          .vendor-page .dashboard-grid {
            grid-template-columns: repeat(2, minmax(0, 1fr));
          }

          .vendor-page .growth-panel {
            grid-column: span 2;
          }

          .vendor-page .bottom-grid {
            grid-template-columns: 1fr;
          }
        }

        @media (max-width: 760px) {
          .vendor-page {
            padding: 20px 14px 30px;
          }

          .vendor-page .vendor-header {
            align-items: flex-start;
            flex-direction: column;
          }

          .vendor-page .stats-grid {
            gap: 10px;
          }

          .vendor-page .stat-card {
            padding: 14px 10px;
            gap: 9px;
          }

          .vendor-page .stat-icon {
            width: 43px;
            height: 43px;
            min-width: 43px;
          }

          .vendor-page .stat-title {
            font-size: 11px;
          }

          .vendor-page .stat-value {
            font-size: 22px;
          }

          .vendor-page .mini-chart {
            display: none;
          }

          .vendor-page .dashboard-grid {
            grid-template-columns: 1fr;
          }

          .vendor-page .growth-panel {
            grid-column: auto;
          }

          .vendor-page .donut-content {
            justify-content: center;
            flex-wrap: wrap;
            gap: 20px;
          }

          .vendor-page .table-toolbar {
            align-items: flex-start;
            flex-direction: column;
          }

          .vendor-page .toolbar-actions {
            width: 100%;
          }

          .vendor-page .search-box {
            flex: 1;
            min-width: 140px;
          }
        }

        @media (max-width: 430px) {
          .vendor-page .stats-grid {
            grid-template-columns: 1fr 1fr;
          }

          .vendor-page .stat-card {
            align-items: flex-start;
            flex-direction: column;
          }

          .vendor-page .stat-icon {
            width: 39px;
            height: 39px;
            min-width: 39px;
          }

          .vendor-page .stat-value {
            font-size: 21px;
          }

          .vendor-page .action-button {
            padding: 9px 10px;
            font-size: 11px;
          }

          .vendor-page .toolbar-actions {
            gap: 6px;
          }

          .vendor-page .activity-time {
            font-size: 9px;
          }
        }
      `}</style>

      {/* PAGE HEADER */}
      <motion.div
        className="vendor-header"
        variants={fadeUp}
        initial="hidden"
        animate="visible"
      >
        <div>
          <h1 className="page-title">Vendors Management</h1>
          <p className="page-subtitle">
            Manage and monitor your platform vendors{" "}
            <Store
              size={17}
              color="#ff7900"
              style={{ display: "inline", verticalAlign: "middle" }}
            />
          </p>
        </div>

        <button className="period-select">
          <CalendarDays size={17} />
          <select
            value={selectedPeriod}
            onChange={(e) => setSelectedPeriod(e.target.value)}
            style={{
              border: "none",
              outline: "none",
              background: "transparent",
              color: "inherit",
              fontWeight: 700,
              cursor: "pointer",
            }}
          >
            <option>Last 7 days</option>
            <option>Last 30 days</option>
            <option>Last 90 days</option>
            <option>This year</option>
          </select>
          <ChevronDown size={15} />
        </button>
      </motion.div>

      {/* STATISTICS */}
      <motion.div
        className="stats-grid"
        variants={stagger}
        initial="hidden"
        animate="visible"
      >
        {stats.map((stat, index) => {
          const StatIcon = stat.icon;

          return (
            <motion.div
              className="stat-card"
              variants={fadeUp}
              key={stat.title}
              whileHover={{ y: -5 }}
              transition={{ duration: 0.25 }}
            >
              <div
                className="stat-icon"
                style={{ background: stat.color }}
              >
                <StatIcon size={27} strokeWidth={2.5} />
              </div>

              <div style={{ position: "relative", zIndex: 1 }}>
                <div className="stat-title">{stat.title}</div>
                <div className="stat-value">{stat.value}</div>
                <div className="stat-change">
                  <TrendingUp
                    size={14}
                    style={{ verticalAlign: "middle" }}
                  />{" "}
                  {stat.change}
                </div>
              </div>

              <svg className="mini-chart" viewBox="0 0 115 55">
                <defs>
                  <linearGradient id={`miniGradient${index}`} x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0%" stopColor={stat.color} stopOpacity=".25" />
                    <stop offset="100%" stopColor={stat.color} stopOpacity="0" />
                  </linearGradient>
                </defs>
                <polygon
                  points={`0,55 ${stat.points} 112,55`}
                  fill={`url(#miniGradient${index})`}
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
      </motion.div>

      {/* CHARTS AND TOP VENDORS */}
      <div className="dashboard-grid">

        {/* GROWTH CHART */}
        <motion.section
          className="panel growth-panel"
          variants={fadeUp}
          initial="hidden"
          animate="visible"
          transition={{ delay: 0.2 }}
        >
          <div className="panel-heading">
            <h3 className="panel-title">
              <TrendingUp size={21} />
              Vendors Growth
            </h3>
            <span className="small-select">{selectedPeriod}</span>
          </div>

          <div className="growth-chart">
            <div className="chart-legend">
              <span style={{ color: "#ff7900" }}>●</span> 532 Vendors
            </div>

            <svg viewBox="0 0 520 220" preserveAspectRatio="none">
              <defs>
                <linearGradient id="growthFill" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stopColor="#ff7900" stopOpacity=".23" />
                  <stop offset="100%" stopColor="#ff7900" stopOpacity="0" />
                </linearGradient>
              </defs>

              {[35, 75, 115, 155, 195].map((y, i) => (
                <g key={y}>
                  <line
                    x1="43"
                    y1={y}
                    x2="510"
                    y2={y}
                    stroke="#edf0f3"
                    strokeWidth="1"
                  />
                  <text
                    x="29"
                    y={y + 4}
                    textAnchor="end"
                    fill="#52647d"
                    fontSize="12"
                  >
                    {(4 - i) * 100}
                  </text>
                </g>
              ))}

              {[43, 137, 231, 325, 419, 510].map((x) => (
                <line
                  key={x}
                  x1={x}
                  y1="35"
                  x2={x}
                  y2="195"
                  stroke="#edf0f3"
                  strokeWidth="1"
                />
              ))}

              <motion.polygon
                points={`43,195 ${growthData
                  .map((value, i) => {
                    const x = 43 + i * 38.9;
                    const y = 195 - (value / 400) * 160;
                    return `${x},${y}`;
                  })
                  .join(" ")} 510,195`}
                fill="url(#growthFill)"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ duration: 1 }}
              />

              <motion.polyline
                points={growthData
                  .map((value, i) => {
                    const x = 43 + i * 38.9;
                    const y = 195 - (value / 400) * 160;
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

              {growthData.map((value, i) => {
                const x = 43 + i * 38.9;
                const y = 195 - (value / 400) * 160;

                return (
                  <circle
                    key={i}
                    cx={x}
                    cy={y}
                    r="4.5"
                    fill="white"
                    stroke="#ff7900"
                    strokeWidth="2.5"
                  />
                );
              })}

              {[
                ["May 1", 43],
                ["May 7", 160],
                ["May 14", 277],
                ["May 21", 394],
                ["May 30", 510],
              ].map(([label, x]) => (
                <text
                  key={label}
                  x={x}
                  y="216"
                  textAnchor="middle"
                  fill="#334966"
                  fontSize="11"
                >
                  {label}
                </text>
              ))}
            </svg>
          </div>
        </motion.section>

        {/* VENDOR CATEGORIES */}
        <motion.section
          className="panel"
          variants={fadeUp}
          initial="hidden"
          animate="visible"
          transition={{ delay: 0.3 }}
        >
          <div className="panel-heading">
            <h3 className="panel-title">
              <Grid2X2 size={21} />
              Vendor Categories
            </h3>
          </div>

          <div className="donut-content">
            <div className="donut">
              <div className="donut-inner">
                <strong>532</strong>
                <span>Vendors</span>
              </div>
            </div>

            <div className="legend-list">
              {categories.map((category) => (
                <div className="legend-item" key={category.name}>
                  <span
                    className="legend-dot"
                    style={{ background: category.color }}
                  />
                  <span>{category.name}</span>
                  <strong>{category.value}%</strong>
                </div>
              ))}
            </div>
          </div>
        </motion.section>

        {/* TOP PERFORMING VENDORS */}
        <motion.section
          className="panel"
          variants={fadeUp}
          initial="hidden"
          animate="visible"
          transition={{ delay: 0.4 }}
        >
          <div className="panel-heading">
            <h3 className="panel-title">
              <Trophy size={21} />
              Top Performing Vendors
            </h3>
            <button className="text-link">
              View all <ArrowRight size={15} />
            </button>
          </div>

          {topVendors.map((vendor) => (
            <motion.div
              className="top-vendor"
              key={vendor.name}
              whileHover={{ x: 4 }}
            >
              <img
                className="avatar"
                src={vendor.image}
                alt={vendor.name}
              />

              <div style={{ minWidth: 0, flex: 1 }}>
                <div className="top-vendor-name">{vendor.name}</div>
                <div className="top-vendor-rating">
                  <span>★</span> {vendor.rating} ({vendor.reviews})
                </div>
              </div>

              <span className="growth-pill">
                <ArrowUpRight size={13} style={{ verticalAlign: "middle" }} />
                {vendor.growth}
              </span>
            </motion.div>
          ))}
        </motion.section>
      </div>

      {/* VENDORS TABLE AND RECENT ACTIVITY */}
      <div className="bottom-grid">

        {/* ALL VENDORS */}
        <motion.section
          className="panel table-panel"
          variants={fadeUp}
          initial="hidden"
          animate="visible"
          transition={{ delay: 0.5 }}
        >
          <div className="table-toolbar">
            <div className="toolbar-title">
              <Users size={23} />
              All Vendors
            </div>

            <div className="toolbar-actions">
              <div className="search-box">
                <Search size={17} />
                <input
                  type="text"
                  placeholder="Search vendors..."
                  value={search}
                  onChange={(e) => setSearch(e.target.value)}
                />
                {search && (
                  <button
                    onClick={() => setSearch("")}
                    style={{
                      border: "none",
                      background: "transparent",
                      color: "#718096",
                      padding: 0,
                    }}
                    aria-label="Clear search"
                  >
                    <X size={14} />
                  </button>
                )}
              </div>

              <div className="filter-wrap">
                <button
                  className="action-button"
                  onClick={() => setShowFilter(!showFilter)}
                >
                  <Filter size={16} />
                  Filter
                  <ChevronDown size={14} />
                </button>

                <AnimatePresence>
                  {showFilter && (
                    <motion.div
                      className="filter-dropdown"
                      initial={{ opacity: 0, y: -8 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -8 }}
                    >
                      {["All", "Active", "Pending"].map((status) => (
                        <button
                          key={status}
                          onClick={() => {
                            setStatusFilter(status);
                            setShowFilter(false);
                          }}
                        >
                          {statusFilter === status ? "✓ " : ""}
                          {status} Vendors
                        </button>
                      ))}
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>

              <button
                className="action-button export-button"
                onClick={exportVendors}
              >
                <Download size={16} />
                Export
              </button>
            </div>
          </div>

          <div className="table-scroll">
            <table>
              <thead>
                <tr>
                  <th>Vendor</th>
                  <th>Business Name</th>
                  <th>Category</th>
                  <th>Location</th>
                  <th>Rating</th>
                  <th>Status</th>
                  <th>Actions</th>
                </tr>
              </thead>

              <tbody>
                {filteredVendors.map((vendor) => (
                  <motion.tr
                    key={vendor.id}
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    layout
                  >
                    <td>
                      <div className="vendor-person">
                        <img
                          className="table-avatar"
                          src={vendor.image}
                          alt={vendor.name}
                        />
                        {vendor.name}
                      </div>
                    </td>

                    <td>{vendor.business}</td>
                    <td>{vendor.category}</td>

                    <td>
                      <div className="location-cell">
                        <MapPin size={16} />
                        {vendor.location}
                      </div>
                    </td>

                    <td className="rating-cell">
                      ★ <span>{vendor.rating}</span>
                    </td>

                    <td>
                      <span
                        className={`status ${vendor.status.toLowerCase()}`}
                      >
                        {vendor.status}
                      </span>
                    </td>

                    <td>
                      <div className="menu-wrap">
                        <button
                          className="menu-button"
                          onClick={() =>
                            setActiveMenu(
                              activeMenu === vendor.id ? null : vendor.id
                            )
                          }
                          aria-label={`Actions for ${vendor.name}`}
                        >
                          <MoreVertical size={19} />
                        </button>

                        <AnimatePresence>
                          {activeMenu === vendor.id && (
                            <motion.div
                              className="vendor-dropdown"
                              initial={{ opacity: 0, scale: 0.95, y: -5 }}
                              animate={{ opacity: 1, scale: 1, y: 0 }}
                              exit={{ opacity: 0, scale: 0.95 }}
                            >
                              <button
                                onClick={() => {
                                  setSelectedVendor(vendor);
                                  setActiveMenu(null);
                                }}
                              >
                                <Eye size={14} style={{ marginRight: 7 }} />
                                View Details
                              </button>

                              {vendor.status === "Active" ? (
                                <button
                                  onClick={() =>
                                    updateVendorStatus(vendor.id, "Pending")
                                  }
                                >
                                  <Ban size={14} style={{ marginRight: 7 }} />
                                  Set Pending
                                </button>
                              ) : (
                                <button
                                  onClick={() =>
                                    updateVendorStatus(vendor.id, "Active")
                                  }
                                >
                                  <UserCheck
                                    size={14}
                                    style={{ marginRight: 7 }}
                                  />
                                  Activate Vendor
                                </button>
                              )}
                            </motion.div>
                          )}
                        </AnimatePresence>
                      </div>
                    </td>
                  </motion.tr>
                ))}
              </tbody>
            </table>

            {filteredVendors.length === 0 && (
              <div className="empty-state">
                <Search size={28} style={{ marginBottom: 8 }} />
                <p>No vendors found.</p>
                <span>Try a different search or filter.</span>
              </div>
            )}
          </div>

          <div
            style={{
              padding: "13px 16px",
              borderTop: "1px solid #f2eeea",
              display: "flex",
              justifyContent: "space-between",
              alignItems: "center",
              fontSize: 11,
              color: "#718096",
            }}
          >
            <span>
              Showing {filteredVendors.length} of {vendors.length} vendors
            </span>
            <span style={{ fontWeight: 700, color: "#123f68" }}>
              {statusFilter === "All" ? "All Vendors" : `${statusFilter} Vendors`}
            </span>
          </div>
        </motion.section>

        {/* RECENT ACTIVITY */}
        <motion.section
          className="panel activity-panel"
          variants={fadeUp}
          initial="hidden"
          animate="visible"
          transition={{ delay: 0.6 }}
        >
          <div className="panel-heading">
            <h3 className="panel-title">
              <Bell size={22} />
              Recent Activity
            </h3>

            <button className="text-link">
              View all <ArrowRight size={15} />
            </button>
          </div>

          <div className="activity-list">
            {activities.map((activity, index) => {
              const ActivityIcon = activity.icon;

              return (
                <motion.div
                  className="activity-item"
                  key={activity.title}
                  initial={{ opacity: 0, x: 15 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.7 + index * 0.1 }}
                >
                  <span className="activity-dot" />

                  <div className="activity-icon">
                    <ActivityIcon size={19} />
                  </div>

                  <div className="activity-text">
                    <div className="activity-title">
                      {activity.title}
                    </div>
                    <div className="activity-subtitle">
                      {activity.subtitle}
                    </div>
                  </div>

                  <span className="activity-time">
                    {activity.time}
                  </span>
                </motion.div>
              );
            })}
          </div>
        </motion.section>
      </div>

      {/* VENDOR DETAILS MODAL */}
      <AnimatePresence>
        {selectedVendor && (
          <motion.div
            className="modal-overlay"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setSelectedVendor(null)}
          >
            <motion.div
              className="vendor-modal"
              initial={{ opacity: 0, y: 25, scale: 0.95 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 25, scale: 0.95 }}
              onClick={(e) => e.stopPropagation()}
            >
              <button
                className="modal-close"
                onClick={() => setSelectedVendor(null)}
              >
                <X size={18} />
              </button>

              <div style={{ textAlign: "center" }}>
                <img
                  className="modal-avatar"
                  src={selectedVendor.image}
                  alt={selectedVendor.name}
                />
                <h2 style={{ fontSize: 19, margin: "0 0 5px" }}>
                  {selectedVendor.name}
                </h2>
                <p style={{ color: "#718096", fontSize: 13, margin: 0 }}>
                  {selectedVendor.business}
                </p>
              </div>

              <div className="modal-details">
                <div className="modal-detail">
                  <span>Category</span>
                  <strong>{selectedVendor.category}</strong>
                </div>
                <div className="modal-detail">
                  <span>Location</span>
                  <strong>{selectedVendor.location}</strong>
                </div>
                <div className="modal-detail">
                  <span>Rating</span>
                  <strong style={{ color: "#ff9900" }}>
                    ★ {selectedVendor.rating}
                  </strong>
                </div>
                <div className="modal-detail">
                  <span>Status</span>
                  <strong>{selectedVendor.status}</strong>
                </div>
              </div>

              <button
                className="action-button export-button"
                style={{
                  width: "100%",
                  marginTop: 20,
                  justifyContent: "center",
                  padding: 12,
                }}
                onClick={() => setSelectedVendor(null)}
              >
                Close Details
              </button>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
