
import  { useMemo, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  Search,
  CalendarDays,
  Clock3,
  CheckCircle2,
  XCircle,
  TrendingUp,
  MapPin,
  Download,
  ChevronDown,
  MoreVertical,
  Filter,
  ArrowRight,
  X,
  BarChart3,
  PieChart,
  Eye,
  Ban,
  Check,
} from "lucide-react";

/* =========================
   SAMPLE BOOKING DATA
========================= */

const initialBookings = [
  {
    id: "BK-001",
    customer: "Blessing Okafor",
    customerImage: "https://i.pravatar.cc/100?img=47",
    vendor: "Zainab's Fashion Hub",
    vendorImage: "https://i.pravatar.cc/100?img=44",
    service: "Fashion Design",
    date: "May 28, 2025",
    time: "10:00 AM",
    location: "Lagos",
    amount: 25000,
    status: "Confirmed",
  },
  {
    id: "BK-002",
    customer: "David Martins",
    customerImage: "https://i.pravatar.cc/100?img=12",
    vendor: "Tolu Events & Decor",
    vendorImage: "https://i.pravatar.cc/100?img=13",
    service: "Event Decor",
    date: "May 28, 2025",
    time: "2:00 PM",
    location: "Abuja",
    amount: 40000,
    status: "Pending",
  },
  {
    id: "BK-003",
    customer: "Fatima Ibrahim",
    customerImage: "https://i.pravatar.cc/100?img=45",
    vendor: "Emeka's Photography",
    vendorImage: "https://i.pravatar.cc/100?img=14",
    service: "Photography",
    date: "May 29, 2025",
    time: "9:00 AM",
    location: "Lagos",
    amount: 30000,
    status: "Confirmed",
  },
  {
    id: "BK-004",
    customer: "Chima Duru",
    customerImage: "https://i.pravatar.cc/100?img=11",
    vendor: "Chioma's Makeup",
    vendorImage: "https://i.pravatar.cc/100?img=49",
    service: "Makeup",
    date: "May 29, 2025",
    time: "1:00 PM",
    location: "Abuja",
    amount: 20000,
    status: "Completed",
  },
  {
    id: "BK-005",
    customer: "Ibrahim Bello",
    customerImage: "https://i.pravatar.cc/100?img=68",
    vendor: "Bello Tailoring",
    vendorImage: "https://i.pravatar.cc/100?img=60",
    service: "Tailoring",
    date: "May 30, 2025",
    time: "11:00 AM",
    location: "Port Harcourt",
    amount: 18000,
    status: "Pending",
  },
  {
    id: "BK-006",
    customer: "Amaka Eze",
    customerImage: "https://i.pravatar.cc/100?img=49",
    vendor: "Amaka Catering",
    vendorImage: "https://i.pravatar.cc/100?img=43",
    service: "Catering",
    date: "May 30, 2025",
    time: "12:00 PM",
    location: "Lagos",
    amount: 55000,
    status: "Confirmed",
  },
  {
    id: "BK-007",
    customer: "Samuel James",
    customerImage: "https://i.pravatar.cc/100?img=15",
    vendor: "James Event Planners",
    vendorImage: "https://i.pravatar.cc/100?img=51",
    service: "Event Planning",
    date: "May 31, 2025",
    time: "3:00 PM",
    location: "Ibadan",
    amount: 35000,
    status: "Cancelled",
  },
];

const statistics = [
  {
    title: "Total Bookings",
    value: "2,342",
    change: "+16.7%",
    icon: CalendarDays,
    color: "#ff7900",
    points: "0,48 16,28 32,35 48,15 64,20 80,5 96,12 112,0",
  },
  {
    title: "Pending Bookings",
    value: "487",
    change: "+8.4%",
    icon: Clock3,
    color: "#123f68",
    points: "0,48 16,30 32,35 48,15 64,22 80,8 96,15 112,0",
  },
  {
    title: "Confirmed Bookings",
    value: "1,723",
    change: "+14.2%",
    icon: CheckCircle2,
    color: "#ff7900",
    points: "0,48 16,28 32,35 48,15 64,20 80,5 96,12 112,0",
  },
  {
    title: "Cancelled Bookings",
    value: "132",
    change: "+5.1%",
    icon: XCircle,
    color: "#123f68",
    points: "0,48 16,30 32,35 48,15 64,22 80,8 96,15 112,0",
  },
];

const bookingCategories = [
  { name: "Fashion Designers", percentage: 35, color: "#ff7900" },
  { name: "Caterers", percentage: 25, color: "#123f68" },
  { name: "Photographers", percentage: 20, color: "#ffc18f" },
  { name: "Decorators", percentage: 12, color: "#405d7f" },
  { name: "Others", percentage: 8, color: "#dce3eb" },
];

const locations = [
  { name: "Lagos, Nigeria", percentage: 38, color: "#ff7900" },
  { name: "Abuja, Nigeria", percentage: 32, color: "#405d7f" },
  { name: "Port Harcourt, Nigeria", percentage: 18, color: "#ffc18f" },
  { name: "Others", percentage: 12, color: "#dce3eb" },
];

const growthValues = [300, 750, 670, 1120, 850, 920, 1320, 1050, 1370, 1610, 1430, 1250, 1600, 1900];

const fadeUp = {
  hidden: { opacity: 0, y: 20 },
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

const formatCurrency = (amount) =>
  `₦${Number(amount).toLocaleString("en-NG")}`;

/* =========================
   MAIN COMPONENT
========================= */

export default function AdminBooking() {
  const [bookings, setBookings] = useState(initialBookings);
  const [search, setSearch] = useState("");
  const [statusFilter, setStatusFilter] = useState("All");
  const [showFilter, setShowFilter] = useState(false);
  const [activeMenu, setActiveMenu] = useState(null);
  const [selectedBooking, setSelectedBooking] = useState(null);
  const [selectedPeriod, setSelectedPeriod] = useState("Last 30 days");

  /* SEARCH AND FILTER */

  const filteredBookings = useMemo(() => {
    return bookings.filter((booking) => {
      const searchText = [
        booking.id,
        booking.customer,
        booking.vendor,
        booking.service,
        booking.location,
        booking.status,
      ]
        .join(" ")
        .toLowerCase();

      const matchesSearch = searchText.includes(search.toLowerCase());

      const matchesStatus =
        statusFilter === "All" || booking.status === statusFilter;

      return matchesSearch && matchesStatus;
    });
  }, [bookings, search, statusFilter]);

  /* UPDATE BOOKING STATUS */

  const updateStatus = (id, newStatus) => {
    setBookings((previous) =>
      previous.map((booking) =>
        booking.id === id
          ? { ...booking, status: newStatus }
          : booking
      )
    );

    setActiveMenu(null);

    setSelectedBooking((previous) =>
      previous?.id === id
        ? { ...previous, status: newStatus }
        : previous
    );
  };

  /* EXPORT BOOKINGS */

  const exportBookings = () => {
    const headers = [
      "Booking ID",
      "Customer",
      "Vendor",
      "Service",
      "Date",
      "Time",
      "Location",
      "Amount",
      "Status",
    ];

    const rows = filteredBookings.map((booking) => [
      booking.id,
      booking.customer,
      booking.vendor,
      booking.service,
      booking.date,
      booking.time,
      booking.location,
      booking.amount,
      booking.status,
    ]);

    const csvContent = [
      headers.join(","),
      ...rows.map((row) =>
        row
          .map((value) => `"${String(value).replace(/"/g, '""')}"`)
          .join(",")
      ),
    ].join("\n");

    const blob = new Blob(["\uFEFF" + csvContent], {
      type: "text/csv;charset=utf-8;",
    });

    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");

    link.href = url;
    link.download = "craftconnect-bookings.csv";
    link.click();

    URL.revokeObjectURL(url);
  };

  return (
    <div className="admin-booking">
      <style>{`
        .admin-booking {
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

        .admin-booking * {
          box-sizing: border-box;
        }

        .admin-booking button,
        .admin-booking input,
        .admin-booking select {
          font: inherit;
        }

        .admin-booking button {
          cursor: pointer;
        }

        /* HEADER */

        .booking-header {
          display: flex;
          align-items: flex-end;
          justify-content: space-between;
          gap: 15px;
          margin-bottom: 18px;
        }

        .booking-eyebrow {
          display: flex;
          align-items: center;
          gap: 6px;
          color: var(--orange);
          font-size: 12px;
          font-weight: 800;
          letter-spacing: .4px;
          margin-bottom: 4px;
        }

        .booking-title {
          font-size: clamp(25px, 3vw, 33px);
          line-height: 1.2;
          font-weight: 800;
          letter-spacing: -.8px;
          margin: 0 0 3px;
        }

        .booking-subtitle {
          color: #536c8a;
          font-size: 15px;
          margin: 0;
        }

        .booking-period {
          display: flex;
          align-items: center;
          gap: 9px;
          border: 1px solid var(--border);
          border-radius: 25px;
          padding: 10px 13px;
          background: white;
          color: var(--navy);
          box-shadow: 0 3px 12px rgba(30, 40, 50, .04);
        }

        .booking-period svg {
          color: var(--navy);
          flex-shrink: 0;
        }

        .booking-period select {
          border: none;
          outline: none;
          background: transparent;
          color: var(--navy);
          font-size: 12px;
          font-weight: 750;
          cursor: pointer;
        }

        /* STATISTICS */

        .booking-stats {
          display: grid;
          grid-template-columns: repeat(4, minmax(0, 1fr));
          gap: 14px;
          margin-bottom: 17px;
        }

        .booking-stat {
          position: relative;
          display: flex;
          align-items: center;
          gap: 15px;
          min-width: 0;
          padding: 18px 15px;
          background: white;
          border: 1px solid #f3ebe5;
          border-radius: 19px;
          box-shadow: 0 5px 18px rgba(90, 55, 25, .035);
          overflow: hidden;
          transition: box-shadow .25s;
        }

        .booking-stat:hover {
          box-shadow: 0 12px 28px rgba(90, 55, 25, .09);
        }

        .booking-stat-icon {
          width: 60px;
          height: 60px;
          min-width: 60px;
          border-radius: 50%;
          display: grid;
          place-items: center;
          color: white;
        }

        .booking-stat-title {
          color: #40536e;
          font-size: 13px;
          font-weight: 650;
          margin-bottom: 5px;
          white-space: nowrap;
        }

        .booking-stat-value {
          color: var(--navy);
          font-size: 27px;
          font-weight: 800;
          line-height: 1.1;
          margin-bottom: 7px;
        }

        .booking-stat-change {
          color: var(--green);
          font-size: 12px;
          font-weight: 750;
          white-space: nowrap;
        }

        .booking-mini-chart {
          position: absolute;
          width: 100px;
          height: 53px;
          right: 10px;
          bottom: 12px;
          opacity: .9;
        }

        /* GENERAL PANELS */

        .booking-dashboard-grid {
          display: grid;
          grid-template-columns: 1.45fr 1.1fr .9fr;
          gap: 14px;
          margin-bottom: 17px;
          align-items: stretch;
        }

        .booking-panel {
          min-width: 0;
          padding: 17px;
          border: 1px solid #f2ebe5;
          border-radius: 19px;
          background: white;
          box-shadow: 0 5px 18px rgba(90, 55, 25, .035);
        }

        .booking-panel-heading {
          display: flex;
          align-items: center;
          justify-content: space-between;
          gap: 10px;
          margin-bottom: 18px;
        }

        .booking-panel-title {
          display: flex;
          align-items: center;
          gap: 10px;
          color: var(--navy);
          font-size: 15px;
          font-weight: 800;
          margin: 0;
          white-space: nowrap;
        }

        .booking-panel-title svg {
          color: var(--orange);
          flex-shrink: 0;
        }

        .booking-small-select {
          border: 1px solid #eee8e3;
          border-radius: 22px;
          padding: 8px 11px;
          background: white;
          color: var(--navy);
          font-size: 11px;
          font-weight: 750;
          outline: none;
        }

        .booking-link {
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

        /* LINE CHART */

        .booking-chart {
          height: 213px;
          width: 100%;
          position: relative;
        }

        .booking-chart svg {
          width: 100%;
          height: 100%;
          overflow: visible;
        }

        .booking-chart-legend {
          position: absolute;
          top: -5px;
          right: 5px;
          padding: 7px 11px;
          border-radius: 20px;
          background: #fff1e4;
          color: var(--navy);
          font-size: 11px;
          font-weight: 750;
          z-index: 1;
        }

        /* CATEGORY DONUT */

        .booking-donut-content {
          min-height: 220px;
          display: flex;
          justify-content: space-around;
          align-items: center;
          gap: 15px;
        }

        .booking-donut {
          width: 177px;
          height: 177px;
          min-width: 177px;
          border-radius: 50%;
          background: conic-gradient(
            #ff7900 0% 35%,
            white 35% 35.7%,
            #123f68 35.7% 60.7%,
            white 60.7% 61.4%,
            #ffc18f 61.4% 81.4%,
            white 81.4% 82.1%,
            #405d7f 82.1% 94.1%,
            white 94.1% 94.8%,
            #dce3eb 94.8% 100%
          );
          display: grid;
          place-items: center;
        }

        .booking-donut-center {
          width: 108px;
          height: 108px;
          border-radius: 50%;
          background: white;
          display: flex;
          flex-direction: column;
          align-items: center;
          justify-content: center;
        }

        .booking-donut-center strong {
          font-size: 24px;
          font-weight: 850;
        }

        .booking-donut-center span {
          font-size: 12px;
          font-weight: 700;
        }

        .booking-legend {
          display: flex;
          flex-direction: column;
          gap: 17px;
          min-width: 145px;
        }

        .booking-legend-item {
          display: flex;
          align-items: center;
          gap: 8px;
          color: #344c6b;
          font-size: 11px;
          white-space: nowrap;
        }

        .booking-legend-dot {
          width: 10px;
          height: 10px;
          border-radius: 50%;
          flex-shrink: 0;
        }

        .booking-legend-item strong {
          margin-left: auto;
          color: var(--navy);
        }

        /* SERVICE LOCATIONS */

        .booking-map {
          height: 120px;
          position: relative;
          border-radius: 12px;
          overflow: hidden;
          background:
            radial-gradient(ellipse at 50% 50%, #edf4f8 0%, #f8fbfd 65%, white 100%);
          margin-bottom: 10px;
        }

        .booking-map svg {
          width: 100%;
          height: 100%;
        }

        .booking-map-pin {
          position: absolute;
          color: var(--orange);
          filter: drop-shadow(0 2px 3px rgba(0,0,0,.12));
          transform: translate(-50%, -100%);
        }

        .booking-location-list {
          display: flex;
          flex-direction: column;
          gap: 9px;
        }

        .booking-location-item {
          display: flex;
          align-items: center;
          gap: 8px;
          color: #344c6b;
          font-size: 11px;
          white-space: nowrap;
        }

        .booking-location-dot {
          width: 10px;
          height: 10px;
          border-radius: 50%;
          flex-shrink: 0;
        }

        .booking-location-item strong {
          margin-left: auto;
          color: var(--navy);
        }

        /* TABLE */

        .booking-table-panel {
          padding: 0;
          overflow: visible;
        }

        .booking-toolbar {
          display: flex;
          align-items: center;
          justify-content: space-between;
          gap: 12px;
          flex-wrap: wrap;
          padding: 14px 16px;
          border-bottom: 1px solid #f1eeeb;
        }

        .booking-toolbar-title {
          display: flex;
          align-items: center;
          gap: 10px;
          font-size: 17px;
          font-weight: 800;
          white-space: nowrap;
        }

        .booking-toolbar-title svg {
          color: var(--orange);
        }

        .booking-toolbar-actions {
          display: flex;
          align-items: center;
          gap: 9px;
          flex-wrap: wrap;
        }

        .booking-search {
          display: flex;
          align-items: center;
          gap: 8px;
          width: 245px;
          padding: 9px 11px;
          border: 1px solid #eee9e5;
          border-radius: 25px;
          color: #718096;
          background: white;
        }

        .booking-search input {
          width: 100%;
          min-width: 0;
          border: none;
          outline: none;
          background: transparent;
          color: var(--navy);
          font-size: 11px;
        }

        .booking-action-button {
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

        .booking-export-button {
          background: var(--orange);
          border-color: var(--orange);
          color: white;
          padding-left: 17px;
          padding-right: 17px;
        }

        .booking-export-button:hover {
          background: var(--orange-dark);
        }

        .booking-filter-wrap,
        .booking-menu-wrap {
          position: relative;
        }

        .booking-filter-dropdown,
        .booking-menu-dropdown {
          position: absolute;
          top: calc(100% + 8px);
          right: 0;
          z-index: 30;
          min-width: 165px;
          padding: 7px;
          background: white;
          border: 1px solid var(--border);
          border-radius: 13px;
          box-shadow: 0 12px 30px rgba(20, 35, 50, .13);
        }

        .booking-filter-dropdown button,
        .booking-menu-dropdown button {
          display: flex;
          align-items: center;
          gap: 7px;
          width: 100%;
          padding: 10px;
          border: none;
          border-radius: 8px;
          background: white;
          color: var(--navy);
          text-align: left;
          font-size: 12px;
        }

        .booking-filter-dropdown button:hover,
        .booking-menu-dropdown button:hover {
          background: #fff4e9;
          color: var(--orange);
        }

        .booking-table-scroll {
          width: 100%;
          overflow-x: auto;
        }

        .booking-table {
          width: 100%;
          min-width: 1050px;
          border-collapse: collapse;
        }

        .booking-table th {
          padding: 13px 11px;
          background: #fffdfb;
          color: #53647c;
          font-size: 11px;
          font-weight: 800;
          text-align: left;
          white-space: nowrap;
        }

        .booking-table td {
          padding: 9px 11px;
          border-top: 1px solid #f3f0ed;
          color: var(--navy);
          font-size: 11px;
          font-weight: 550;
          white-space: nowrap;
        }

        .booking-table tbody tr {
          transition: background .2s;
        }

        .booking-table tbody tr:hover {
          background: #fffaf5;
        }

        .booking-customer,
        .booking-vendor {
          display: flex;
          align-items: center;
          gap: 9px;
          font-weight: 700;
        }

        .booking-avatar {
          width: 34px;
          height: 34px;
          object-fit: cover;
          border-radius: 50%;
          background: #f3e9df;
          flex-shrink: 0;
        }

        .booking-vendor-icon {
          width: 29px;
          height: 29px;
          border-radius: 9px;
          display: grid;
          place-items: center;
          background: #fff0e5;
          color: var(--orange);
          flex-shrink: 0;
        }

        .booking-date {
          color: #344c6b;
          font-size: 11px;
        }

        .booking-location {
          display: flex;
          align-items: center;
          gap: 5px;
        }

        .booking-location svg {
          color: var(--orange);
          flex-shrink: 0;
        }

        .booking-amount {
          font-weight: 800;
        }

        .booking-status {
          display: inline-flex;
          align-items: center;
          justify-content: center;
          min-width: 95px;
          padding: 6px 11px;
          border-radius: 20px;
          font-size: 11px;
          font-weight: 750;
        }

        .booking-status.confirmed {
          background: #dcf8e6;
          color: #079844;
        }

        .booking-status.pending {
          background: #fff0df;
          color: #ed7000;
        }

        .booking-status.completed {
          background: #e0f3ff;
          color: #0783d3;
        }

        .booking-status.cancelled {
          background: #ffe6e6;
          color: #d93636;
        }

        .booking-menu-button {
          display: grid;
          place-items: center;
          padding: 5px;
          border: none;
          background: transparent;
          color: var(--navy);
        }

        .booking-empty {
          text-align: center;
          padding: 35px 15px;
          color: var(--muted);
          font-size: 13px;
        }

        .booking-table-footer {
          display: flex;
          justify-content: space-between;
          align-items: center;
          gap: 10px;
          padding: 13px 16px;
          border-top: 1px solid #f1eeeb;
          color: var(--muted);
          font-size: 11px;
        }

        /* RECENT ACTIVITY */

        .booking-activity {
          display: flex;
          flex-direction: column;
          gap: 19px;
        }

        .booking-activity-item {
          display: flex;
          align-items: center;
          gap: 10px;
          min-width: 0;
        }

        .booking-activity-icon {
          width: 43px;
          height: 43px;
          border-radius: 50%;
          display: grid;
          place-items: center;
          background: #fff1e5;
          color: var(--orange);
          flex-shrink: 0;
        }

        .booking-activity-text {
          min-width: 0;
          flex: 1;
        }

        .booking-activity-title {
          font-size: 11px;
          font-weight: 800;
          margin-bottom: 4px;
        }

        .booking-activity-subtitle {
          color: #667b95;
          font-size: 10px;
        }

        .booking-activity-time {
          color: #718096;
          font-size: 10px;
          white-space: nowrap;
          align-self: flex-start;
          margin-top: 5px;
        }

        /* DETAILS MODAL */

        .booking-modal-overlay {
          position: fixed;
          inset: 0;
          z-index: 1000;
          display: grid;
          place-items: center;
          padding: 20px;
          background: rgba(9, 25, 48, .48);
        }

        .booking-modal {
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

        .booking-modal-close {
          position: absolute;
          top: 15px;
          right: 15px;
          width: 33px;
          height: 33px;
          display: grid;
          place-items: center;
          border: none;
          border-radius: 50%;
          background: #f3f5f7;
          color: var(--navy);
        }

        .booking-modal-heading {
          font-size: 20px;
          font-weight: 800;
          margin: 0 0 5px;
        }

        .booking-modal-id {
          font-size: 12px;
          color: var(--muted);
        }

        .booking-modal-details {
          display: flex;
          flex-direction: column;
          gap: 14px;
          margin-top: 22px;
        }

        .booking-modal-detail {
          display: flex;
          justify-content: space-between;
          gap: 12px;
          padding-bottom: 11px;
          border-bottom: 1px solid #f1eeeb;
          font-size: 13px;
        }

        .booking-modal-detail span:first-child {
          color: var(--muted);
        }

        .booking-modal-actions {
          display: flex;
          gap: 10px;
          margin-top: 20px;
        }

        .booking-modal-actions button {
          flex: 1;
          padding: 11px;
          border: none;
          border-radius: 25px;
          background: var(--orange);
          color: white;
          font-size: 12px;
          font-weight: 750;
        }

        .booking-modal-actions button.secondary {
          background: #eef2f6;
          color: var(--navy);
        }

        /* RESPONSIVE */

        @media (max-width: 1200px) {
          .booking-stats {
            grid-template-columns: repeat(2, minmax(0, 1fr));
          }

          .booking-dashboard-grid {
            grid-template-columns: repeat(2, minmax(0, 1fr));
          }

          .booking-growth-panel {
            grid-column: span 2;
          }
        }

        @media (max-width: 900px) {
          .booking-dashboard-grid {
            grid-template-columns: 1fr 1fr;
          }

          .booking-growth-panel {
            grid-column: span 2;
          }

          .booking-location-panel {
            grid-column: span 2;
          }

          .booking-location-panel .booking-map {
            height: 150px;
          }
        }

        @media (max-width: 650px) {
          .admin-booking {
            padding: 19px 13px 28px;
          }

          .booking-header {
            flex-direction: column;
            align-items: flex-start;
          }

          .booking-stats {
            gap: 10px;
          }

          .booking-stat {
            padding: 13px 10px;
            gap: 9px;
          }

          .booking-stat-icon {
            width: 43px;
            height: 43px;
            min-width: 43px;
          }

          .booking-stat-title {
            font-size: 11px;
          }

          .booking-stat-value {
            font-size: 22px;
          }

          .booking-mini-chart {
            display: none;
          }

          .booking-dashboard-grid {
            grid-template-columns: 1fr;
          }

          .booking-growth-panel,
          .booking-location-panel {
            grid-column: auto;
          }

          .booking-donut-content {
            flex-wrap: wrap;
            justify-content: center;
            gap: 22px;
          }

          .booking-toolbar {
            align-items: flex-start;
            flex-direction: column;
          }

          .booking-toolbar-actions {
            width: 100%;
          }

          .booking-search {
            flex: 1;
            width: auto;
            min-width: 130px;
          }

          .booking-table {
            min-width: 1050px;
          }
        }

        @media (max-width: 420px) {
          .booking-stats {
            grid-template-columns: 1fr 1fr;
          }

          .booking-stat {
            align-items: flex-start;
            flex-direction: column;
          }

          .booking-stat-value {
            font-size: 21px;
          }

          .booking-action-button {
            padding: 9px 10px;
            font-size: 11px;
          }

          .booking-toolbar-actions {
            gap: 6px;
          }

          .booking-period {
            padding: 9px 11px;
          }
        }
      `}</style>

      {/* =========================
          PAGE HEADER
      ========================= */}

      <motion.header
        className="booking-header"
        variants={fadeUp}
        initial="hidden"
        animate="visible"
      >
        <div>
          <div className="booking-eyebrow">
            BOOKINGS MANAGEMENT
            <CheckCircle2 size={12} />
          </div>

          <h1 className="booking-title">
            Bookings Management
          </h1>

          <p className="booking-subtitle">
            Manage and track all customer bookings
          </p>
        </div>

        <div className="booking-period">
          <CalendarDays size={17} />

          <select
            value={selectedPeriod}
            onChange={(e) => setSelectedPeriod(e.target.value)}
          >
            <option>Last 7 days</option>
            <option>Last 30 days</option>
            <option>Last 90 days</option>
            <option>This year</option>
          </select>

          <ChevronDown size={14} />
        </div>
      </motion.header>

      {/* =========================
          STATISTICS CARDS
      ========================= */}

      <motion.section
        className="booking-stats"
        variants={stagger}
        initial="hidden"
        animate="visible"
      >
        {statistics.map((stat, index) => {
          const StatIcon = stat.icon;

          return (
            <motion.div
              className="booking-stat"
              variants={fadeUp}
              key={stat.title}
              whileHover={{ y: -5 }}
              transition={{ duration: 0.25 }}
            >
              <div
                className="booking-stat-icon"
                style={{ background: stat.color }}
              >
                <StatIcon size={27} strokeWidth={2.5} />
              </div>

              <div style={{ position: "relative", zIndex: 1 }}>
                <div className="booking-stat-title">
                  {stat.title}
                </div>

                <div className="booking-stat-value">
                  {stat.value}
                </div>

                <div className="booking-stat-change">
                  <TrendingUp
                    size={14}
                    style={{ verticalAlign: "middle" }}
                  />{" "}
                  {stat.change}
                </div>
              </div>

              <svg
                className="booking-mini-chart"
                viewBox="0 0 115 55"
              >
                <defs>
                  <linearGradient
                    id={`bookingMiniGradient${index}`}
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
                  fill={`url(#bookingMiniGradient${index})`}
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

      {/* =========================
          CHARTS SECTION
      ========================= */}

      <div className="booking-dashboard-grid">

        {/* BOOKINGS OVERVIEW */}

        <motion.section
          className="booking-panel booking-growth-panel"
          variants={fadeUp}
          initial="hidden"
          animate="visible"
          transition={{ delay: 0.2 }}
        >
          <div className="booking-panel-heading">
            <h3 className="booking-panel-title">
              <BarChart3 size={21} />
              Bookings Overview
            </h3>

            <span className="booking-small-select">
              {selectedPeriod}
            </span>
          </div>

          <div className="booking-chart">
            <div className="booking-chart-legend">
              <span style={{ color: "#ff7900" }}>●</span> 2,342 Bookings
            </div>

            <svg
              viewBox="0 0 540 230"
              preserveAspectRatio="none"
            >
              <defs>
                <linearGradient
                  id="bookingChartFill"
                  x1="0"
                  y1="0"
                  x2="0"
                  y2="1"
                >
                  <stop
                    offset="0%"
                    stopColor="#ff7900"
                    stopOpacity=".22"
                  />
                  <stop
                    offset="100%"
                    stopColor="#ff7900"
                    stopOpacity="0"
                  />
                </linearGradient>
              </defs>

              {/* GRID LINES */}

              {[35, 77, 119, 161, 203].map((y, index) => (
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
                    x="34"
                    y={y + 4}
                    textAnchor="end"
                    fill="#52647d"
                    fontSize="12"
                  >
                    {["2K", "1.5K", "1K", "500", "0"][index]}
                  </text>
                </g>
              ))}

              {[45, 142, 239, 336, 433, 530].map((x) => (
                <line
                  key={x}
                  x1={x}
                  y1="35"
                  x2={x}
                  y2="203"
                  stroke="#edf0f3"
                  strokeWidth="1"
                />
              ))}

              {/* AREA */}

              <motion.polygon
                points={`45,203 ${growthValues
                  .map((value, index) => {
                    const x = 45 + index * 37.3;
                    const y = 203 - (value / 2000) * 168;
                    return `${x},${y}`;
                  })
                  .join(" ")} 530,203`}
                fill="url(#bookingChartFill)"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ duration: 1.2 }}
              />

              {/* LINE */}

              <motion.polyline
                points={growthValues
                  .map((value, index) => {
                    const x = 45 + index * 37.3;
                    const y = 203 - (value / 2000) * 168;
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

              {/* DATA POINTS */}

              {growthValues.map((value, index) => {
                const x = 45 + index * 37.3;
                const y = 203 - (value / 2000) * 168;

                return (
                  <circle
                    key={index}
                    cx={x}
                    cy={y}
                    r="4"
                    fill="white"
                    stroke="#ff7900"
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
                  y="225"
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

        {/* BOOKINGS BY CATEGORY */}

        <motion.section
          className="booking-panel"
          variants={fadeUp}
          initial="hidden"
          animate="visible"
          transition={{ delay: 0.3 }}
        >
          <div className="booking-panel-heading">
            <h3 className="booking-panel-title">
              <PieChart size={22} />
              Bookings by Category
            </h3>
          </div>

          <div className="booking-donut-content">
            <motion.div
              className="booking-donut"
              initial={{ rotate: -90, scale: 0.8 }}
              animate={{ rotate: 0, scale: 1 }}
              transition={{ duration: 1, ease: "easeOut" }}
            >
              <div className="booking-donut-center">
                <strong>2,342</strong>
                <span>Bookings</span>
              </div>
            </motion.div>

            <div className="booking-legend">
              {bookingCategories.map((category) => (
                <div
                  className="booking-legend-item"
                  key={category.name}
                >
                  <span
                    className="booking-legend-dot"
                    style={{ background: category.color }}
                  />

                  <span>{category.name}</span>

                  <strong>{category.percentage}%</strong>
                </div>
              ))}
            </div>
          </div>
        </motion.section>

        {/* TOP SERVICE LOCATIONS */}

        <motion.section
          className="booking-panel booking-location-panel"
          variants={fadeUp}
          initial="hidden"
          animate="visible"
          transition={{ delay: 0.4 }}
        >
          <div className="booking-panel-heading">
            <h3 className="booking-panel-title">
              <MapPin size={21} />
              Top Service Locations
            </h3>

            <button className="booking-link">
              View all <ArrowRight size={14} />
            </button>
          </div>

          <div className="booking-map">
            <svg viewBox="0 0 350 140" preserveAspectRatio="none">
              <path
                d="M20 35 L38 22 L60 27 L77 14 L99 24 L115 17 L139 30 L155 15 L180 26 L199 18 L222 29 L241 17 L261 27 L283 20 L308 33 L325 47 L310 63 L323 78 L303 94 L284 87 L268 109 L242 104 L222 119 L201 107 L183 120 L160 108 L140 119 L119 101 L98 109 L78 93 L57 102 L41 84 L25 76 L33 56 Z"
                fill="#edf1f5"
                stroke="#e1e8ef"
                strokeWidth="1"
              />

              <path
                d="M48 45 L82 61 L100 42 L125 58 L148 43 L170 65 L195 44 L218 60 L243 42 L275 58 L296 43"
                stroke="#dce6ee"
                strokeWidth="1"
                fill="none"
              />

              <path
                d="M80 88 L109 73 L135 92 L164 76 L189 95 L215 78 L240 94 L267 75"
                stroke="#dce6ee"
                strokeWidth="1"
                fill="none"
              />
            </svg>

            {/* Location markers */}

            {[
              { left: "38%", top: "58%" },
              { left: "55%", top: "45%" },
              { left: "69%", top: "63%" },
              { left: "81%", top: "39%" },
            ].map((pin, index) => (
              <motion.div
                className="booking-map-pin"
                key={index}
                style={{ left: pin.left, top: pin.top }}
                animate={{ y: [0, -5, 0] }}
                transition={{
                  duration: 2,
                  repeat: Infinity,
                  delay: index * 0.25,
                }}
              >
                <MapPin size={20} fill="#ff7900" color="#ff7900" />
              </motion.div>
            ))}
          </div>

          <div className="booking-location-list">
            {locations.map((location) => (
              <div
                className="booking-location-item"
                key={location.name}
              >
                <span
                  className="booking-location-dot"
                  style={{ background: location.color }}
                />

                <span>{location.name}</span>

                <strong>{location.percentage}%</strong>
              </div>
            ))}
          </div>
        </motion.section>
      </div>

      {/* =========================
          ALL BOOKINGS TABLE
      ========================= */}

      <motion.section
        className="booking-panel booking-table-panel"
        variants={fadeUp}
        initial="hidden"
        animate="visible"
        transition={{ delay: 0.5 }}
      >
        <div className="booking-toolbar">
          <div className="booking-toolbar-title">
            <CalendarDays size={23} />
            All Bookings
          </div>

          <div className="booking-toolbar-actions">

            {/* SEARCH */}

            <div className="booking-search">
              <Search size={17} />

              <input
                type="text"
                placeholder="Search bookings..."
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

            <div className="booking-filter-wrap">
              <button
                className="booking-action-button"
                onClick={() => setShowFilter(!showFilter)}
              >
                <Filter size={16} />
                Filter
                <ChevronDown size={14} />
              </button>

              <AnimatePresence>
                {showFilter && (
                  <motion.div
                    className="booking-filter-dropdown"
                    initial={{ opacity: 0, y: -8 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -8 }}
                  >
                    {[
                      "All",
                      "Confirmed",
                      "Pending",
                      "Completed",
                      "Cancelled",
                    ].map((status) => (
                      <button
                        key={status}
                        onClick={() => {
                          setStatusFilter(status);
                          setShowFilter(false);
                        }}
                      >
                        {statusFilter === status ? "✓ " : ""}
                        {status} Bookings
                      </button>
                    ))}
                  </motion.div>
                )}
              </AnimatePresence>
            </div>

            {/* EXPORT */}

            <button
              className="booking-action-button booking-export-button"
              onClick={exportBookings}
            >
              <Download size={16} />
              Export
            </button>
          </div>
        </div>

        {/* TABLE CONTENT */}

        <div className="booking-table-scroll">
          <table className="booking-table">
            <thead>
              <tr>
                <th>#</th>
                <th>Customer</th>
                <th>Vendor</th>
                <th>Service</th>
                <th>Date & Time</th>
                <th>Location</th>
                <th>Amount</th>
                <th>Status</th>
                <th>Action</th>
              </tr>
            </thead>

            <tbody>
              <AnimatePresence mode="popLayout">
                {filteredBookings.map((booking) => (
                  <motion.tr
                    key={booking.id}
                    layout
                    initial={{ opacity: 0, x: -10 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0, x: 10 }}
                    transition={{ duration: 0.2 }}
                  >
                    <td style={{ fontWeight: 750 }}>
                      #{booking.id}
                    </td>

                    {/* CUSTOMER */}

                    <td>
                      <div className="booking-customer">
                        <img
                          className="booking-avatar"
                          src={booking.customerImage}
                          alt={booking.customer}
                        />
                        {booking.customer}
                      </div>
                    </td>

                    {/* VENDOR */}

                    <td>
                      <div className="booking-vendor">
                        <img
                          className="booking-avatar"
                          src={booking.vendorImage}
                          alt={booking.vendor}
                        />
                        {booking.vendor}
                      </div>
                    </td>

                    {/* SERVICE */}

                    <td>{booking.service}</td>

                    {/* DATE AND TIME */}

                    <td>
                      <div className="booking-date">
                        {booking.date} • {booking.time}
                      </div>
                    </td>

                    {/* LOCATION */}

                    <td>
                      <div className="booking-location">
                        <MapPin size={15} />
                        {booking.location}
                      </div>
                    </td>

                    {/* AMOUNT */}

                    <td className="booking-amount">
                      {formatCurrency(booking.amount)}
                    </td>

                    {/* STATUS */}

                    <td>
                      <span
                        className={`booking-status ${booking.status.toLowerCase()}`}
                      >
                        {booking.status}
                      </span>
                    </td>

                    {/* ACTION MENU */}

                    <td>
                      <div className="booking-menu-wrap">
                        <button
                          className="booking-menu-button"
                          aria-label={`Actions for ${booking.id}`}
                          onClick={() =>
                            setActiveMenu(
                              activeMenu === booking.id
                                ? null
                                : booking.id
                            )
                          }
                        >
                          <MoreVertical size={19} />
                        </button>

                        <AnimatePresence>
                          {activeMenu === booking.id && (
                            <motion.div
                              className="booking-menu-dropdown"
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
                                  setSelectedBooking(booking);
                                  setActiveMenu(null);
                                }}
                              >
                                <Eye size={14} />
                                View Details
                              </button>

                              {booking.status !== "Confirmed" && (
                                <button
                                  onClick={() =>
                                    updateStatus(
                                      booking.id,
                                      "Confirmed"
                                    )
                                  }
                                >
                                  <Check size={14} />
                                  Confirm Booking
                                </button>
                              )}

                              {booking.status !== "Completed" && (
                                <button
                                  onClick={() =>
                                    updateStatus(
                                      booking.id,
                                      "Completed"
                                    )
                                  }
                                >
                                  <CheckCircle2 size={14} />
                                  Mark Completed
                                </button>
                              )}

                              {booking.status !== "Cancelled" && (
                                <button
                                  onClick={() =>
                                    updateStatus(
                                      booking.id,
                                      "Cancelled"
                                    )
                                  }
                                >
                                  <Ban size={14} />
                                  Cancel Booking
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

          {filteredBookings.length === 0 && (
            <div className="booking-empty">
              <Search size={28} />
              <p>No bookings found.</p>
              <span>Try another search term or filter.</span>
            </div>
          )}
        </div>

        <div className="booking-table-footer">
          <span>
            Showing {filteredBookings.length} of {bookings.length} bookings
          </span>

          <span style={{ fontWeight: 750, color: "#123f68" }}>
            {statusFilter === "All"
              ? "All Bookings"
              : `${statusFilter} Bookings`}
          </span>
        </div>
      </motion.section>

      {/* =========================
          BOOKING DETAILS MODAL
      ========================= */}

      <AnimatePresence>
        {selectedBooking && (
          <motion.div
            className="booking-modal-overlay"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setSelectedBooking(null)}
          >
            <motion.div
              className="booking-modal"
              initial={{ opacity: 0, y: 25, scale: 0.95 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 25, scale: 0.95 }}
              onClick={(e) => e.stopPropagation()}
            >
              <button
                className="booking-modal-close"
                onClick={() => setSelectedBooking(null)}
                aria-label="Close details"
              >
                <X size={18} />
              </button>

              <h2 className="booking-modal-heading">
                Booking Details
              </h2>

              <p className="booking-modal-id">
                Booking reference: #{selectedBooking.id}
              </p>

              <div className="booking-modal-details">
                <div className="booking-modal-detail">
                  <span>Customer</span>
                  <strong>{selectedBooking.customer}</strong>
                </div>

                <div className="booking-modal-detail">
                  <span>Vendor</span>
                  <strong>{selectedBooking.vendor}</strong>
                </div>

                <div className="booking-modal-detail">
                  <span>Service</span>
                  <strong>{selectedBooking.service}</strong>
                </div>

                <div className="booking-modal-detail">
                  <span>Date</span>
                  <strong>{selectedBooking.date}</strong>
                </div>

                <div className="booking-modal-detail">
                  <span>Time</span>
                  <strong>{selectedBooking.time}</strong>
                </div>

                <div className="booking-modal-detail">
                  <span>Location</span>
                  <strong>{selectedBooking.location}</strong>
                </div>

                <div className="booking-modal-detail">
                  <span>Amount</span>
                  <strong>{formatCurrency(selectedBooking.amount)}</strong>
                </div>

                <div className="booking-modal-detail">
                  <span>Status</span>
                  <span
                    className={`booking-status ${selectedBooking.status.toLowerCase()}`}
                  >
                    {selectedBooking.status}
                  </span>
                </div>
              </div>

              <div className="booking-modal-actions">
                <button
                  className="secondary"
                  onClick={() => setSelectedBooking(null)}
                >
                  Close
                </button>

                {selectedBooking.status === "Pending" && (
                  <button
                    onClick={() =>
                      updateStatus(selectedBooking.id, "Confirmed")
                    }
                  >
                    Confirm Booking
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
