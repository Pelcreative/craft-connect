
import { useMemo, useState } from "react";
import { motion } from "framer-motion";
import {
  Search,
  CalendarDays,
  MapPin,
  MoreVertical,
  ArrowLeft,
  Star,
  MessageSquare,
  Phone,
  Trash2,
  CheckCircle2,
  Sparkles,
  RotateCcw,
} from "lucide-react";

/* =====================================================
   BOOKING DATA
===================================================== */

const bookings = [
  {
    id: 1,
    title: "Custom Ankara Dress",
    vendor: "Zainab's Fashion Hub",
    date: "May 28, 2025",
    time: "10:00 AM",
    location: "Lagos, Nigeria",
    price: "₦25,000",
    status: "Confirmed",
    rating: "4.8",
    reviews: "124 reviews",
    image:
      "https://images.unsplash.com/photo-1594633312681-425c7b97ccd1?auto=format&fit=crop&w=900&q=80",
  },
  {
    id: 2,
    title: "Birthday Cake (2kg)",
    vendor: "Sweet Delights",
    date: "May 30, 2025",
    time: "2:00 PM",
    location: "Lekki, Lagos",
    price: "₦18,000",
    status: "Pending",
    rating: "4.9",
    reviews: "87 reviews",
    image:
      "https://images.unsplash.com/photo-1578985545062-69928b1d9587?auto=format&fit=crop&w=900&q=80",
  },
  {
    id: 3,
    title: "Portrait Painting",
    vendor: "Art by Tolu",
    date: "June 2, 2025",
    time: "11:00 AM",
    location: "Victoria Island, Lagos",
    price: "₦40,000",
    status: "Confirmed",
    rating: "4.7",
    reviews: "63 reviews",
    image:
      "https://images.unsplash.com/photo-1577083552431-6e5fd01988f2?auto=format&fit=crop&w=900&q=80",
  },
  {
    id: 4,
    title: "Home Decor Consultation",
    vendor: "Design by Chioma",
    date: "June 5, 2025",
    time: "3:00 PM",
    location: "Ikeja, Lagos",
    price: "₦15,000",
    status: "Completed",
    rating: "4.9",
    reviews: "42 reviews",
    image:
      "https://images.unsplash.com/photo-1618221195710-dd6b41faaea6?auto=format&fit=crop&w=900&q=80",
  },
  {
    id: 5,
    title: "Men's Suit Alteration",
    vendor: "Classic Tailors",
    date: "June 10, 2025",
    time: "9:00 AM",
    location: "Yaba, Lagos",
    price: "₦12,000",
    status: "Cancelled",
    rating: "4.6",
    reviews: "38 reviews",
    image:
      "https://images.unsplash.com/photo-1598808503746-f34c53b9323e?auto=format&fit=crop&w=900&q=80",
  },
  {
    id: 6,
    title: "Braids Hairstyle",
    vendor: "Glamour Hair Studio",
    date: "June 12, 2025",
    time: "11:00 AM",
    location: "Surulere, Lagos",
    price: "₦8,000",
    status: "Completed",
    rating: "4.8",
    reviews: "91 reviews",
    image:
      "https://images.unsplash.com/photo-1605497788044-5a4d783b9239?auto=format&fit=crop&w=900&q=80",
  },
];

/* =====================================================
   TABS
===================================================== */

const tabs = [
  { label: "All", value: "All" },
  { label: "Confirmed", value: "Confirmed" },
  { label: "Completed", value: "Completed" },
  { label: "Cancelled", value: "Cancelled" },
];

/* =====================================================
   STATUS COLORS
===================================================== */

const statusColors = {
  Confirmed: {
    background: "#e2f8ed",
    color: "#07945b",
  },
  Pending: {
    background: "#fff0df",
    color: "#f47717",
  },
  Completed: {
    background: "#e5f1ff",
    color: "#1675dd",
  },
  Cancelled: {
    background: "#ffe8e8",
    color: "#ef4444",
  },
};

/* =====================================================
   MAIN COMPONENT
===================================================== */

function CustomerBooking() {
  const [activeTab, setActiveTab] = useState("All");
  const [search, setSearch] = useState("");
  const [selectedBooking, setSelectedBooking] = useState(bookings[0]);

  const filteredBookings = useMemo(() => {
    const searchText = search.trim().toLowerCase();

    return bookings.filter((booking) => {
      const matchesTab =
        activeTab === "All" || booking.status === activeTab;

      const matchesSearch =
        booking.title.toLowerCase().includes(searchText) ||
        booking.vendor.toLowerCase().includes(searchText) ||
        booking.location.toLowerCase().includes(searchText);

      return matchesTab && matchesSearch;
    });
  }, [activeTab, search]);

  const getBookingCount = (status) => {
    if (status === "All") return bookings.length;

    return bookings.filter(
      (booking) => booking.status === status
    ).length;
  };

  const resetFilters = () => {
    setActiveTab("All");
    setSearch("");
  };

  return (
    <>
      <div className="customer-booking">

        {/* PAGE HEADER */}

        <motion.div
          className="booking-heading"
          initial={{ opacity: 0, y: -8 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.2 }}
        >
          <div>
            <h1>My Bookings</h1>
            <p>View and manage all your bookings in one place.</p>
          </div>

          <div className="booking-decoration">
            <div className="decoration-content">
              <Sparkles size={22} />

              <div>
                <strong>Great things</strong>
                <span>are booked here</span>
              </div>
            </div>
          </div>
        </motion.div>

        {/* BOOKING LAYOUT */}

        <div className="booking-layout">

          {/* BOOKING LIST */}

          <section className="booking-section">

            {/* TOOLBAR */}

            <div className="booking-toolbar">

              <div className="booking-tabs">
                {tabs.map((tab) => (
                  <button
                    key={tab.value}
                    className={
                      activeTab === tab.value
                        ? "booking-tab active"
                        : "booking-tab"
                    }
                    onClick={() => setActiveTab(tab.value)}
                  >
                    {tab.label}
                    <span>{getBookingCount(tab.value)}</span>
                  </button>
                ))}
              </div>

              <div className="booking-tools">

                <div className="booking-search">
                  <Search size={17} />

                  <input
                    type="text"
                    placeholder="Search bookings..."
                    value={search}
                    onChange={(event) =>
                      setSearch(event.target.value)
                    }
                  />
                </div>

                <button
                  className="filter-button"
                  onClick={resetFilters}
                  title="Reset filters"
                >
                  <RotateCcw size={15} />
                  <span>Reset</span>
                </button>

              </div>
            </div>

            {/* BOOKING CARDS */}

            <div className="booking-list" id="booking-list">

              {filteredBookings.length > 0 ? (
                filteredBookings.map((booking) => (
                  <BookingCard
                    key={booking.id}
                    booking={booking}
                    selected={selectedBooking?.id === booking.id}
                    onSelect={() => setSelectedBooking(booking)}
                  />
                ))
              ) : (
                <div className="empty-state">
                  <Search size={32} />
                  <h3>No bookings found</h3>
                  <p>Try another search or category.</p>

                  <button onClick={resetFilters}>
                    Clear filters
                  </button>
                </div>
              )}

            </div>
          </section>

          {/* DETAILS PANEL */}

          {selectedBooking && (
            <BookingDetails
              key={selectedBooking.id}
              booking={selectedBooking}
            />
          )}

        </div>
      </div>

      {/* RESPONSIVE CSS */}

      <style>{`

        .customer-booking {
          width: 100%;
          min-width: 0;
          padding: 20px;
          color: #102a43;
          font-family: Inter, Arial, sans-serif;

          /* Measure available dashboard width,
             not the entire browser width. */
          container-type: inline-size;
          container-name: booking;
        }

        .customer-booking * {
          box-sizing: border-box;
        }

        button,
        input {
          font: inherit;
        }

        button {
          -webkit-tap-highlight-color: transparent;
        }

        /* HEADER */

        .booking-heading {
          display: flex;
          align-items: center;
          justify-content: space-between;
          gap: 15px;
          margin-bottom: 20px;
        }

        .booking-heading h1 {
          margin: 0 0 6px;
          color: #102a43;
          font-size: clamp(21px, 2.5cqi, 29px);
          font-weight: 750;
          letter-spacing: -0.6px;
        }

        .booking-heading p {
          margin: 0;
          color: #70869d;
          font-size: 13px;
          line-height: 1.6;
        }

        .booking-decoration {
          flex-shrink: 0;
        }

        .decoration-content {
          display: flex;
          align-items: center;
          gap: 10px;
          padding: 11px 17px;
          border-radius: 13px;
          background: #fff3eb;
        }

        .decoration-content svg {
          color: #ff6712;
        }

        .decoration-content div {
          display: flex;
          flex-direction: column;
          gap: 2px;
          color: #193b5e;
          font-size: 12px;
        }

        .decoration-content span {
          color: #71869d;
        }

        /* MAIN GRID */

        .booking-layout {
          display: grid;
          grid-template-columns: minmax(0, 1.15fr) minmax(300px, 0.85fr);
          align-items: start;
          gap: 18px;
          width: 100%;
          min-width: 0;
        }

        /* LEFT SECTION */

        .booking-section {
          width: 100%;
          min-width: 0;
          padding: 14px;
          border: 1px solid #e5ebf2;
          border-radius: 16px;
          background: #fff;
          box-shadow: 0 4px 18px rgba(15, 39, 65, 0.035);
        }

        /* TOOLBAR */

        .booking-toolbar {
          display: flex;
          flex-direction: column;
          gap: 12px;
          margin-bottom: 15px;
          min-width: 0;
        }

        .booking-tabs {
          display: flex;
          align-items: center;
          gap: 6px;
          width: 100%;
          min-width: 0;
          overflow-x: auto;
          padding-bottom: 3px;
          scrollbar-width: none;
        }

        .booking-tabs::-webkit-scrollbar {
          display: none;
        }

        .booking-tab {
          display: inline-flex;
          align-items: center;
          justify-content: center;
          gap: 5px;
          flex-shrink: 0;
          padding: 9px 12px;
          border: 1px solid #e5ebf2;
          border-radius: 20px;
          background: #f8fafc;
          color: #29435f;
          font-size: 11px;
          font-weight: 600;
          white-space: nowrap;
          cursor: pointer;
          transition: background 0.15s ease, color 0.15s ease;
        }

        .booking-tab span {
          opacity: 0.75;
        }

        .booking-tab.active {
          border-color: #ff6712;
          background: #ff6712;
          color: #fff;
        }

        .booking-tab:hover:not(.active) {
          border-color: #ff6712;
          color: #ff6712;
        }

        /* SEARCH */

        .booking-tools {
          display: flex;
          align-items: center;
          gap: 8px;
          width: 100%;
          min-width: 0;
        }

        .booking-search {
          display: flex;
          align-items: center;
          flex: 1;
          min-width: 0;
          height: 39px;
          gap: 8px;
          padding: 0 11px;
          border: 1px solid #dfe7ef;
          border-radius: 9px;
          background: #fff;
        }

        .booking-search svg {
          flex-shrink: 0;
          color: #8ba0b5;
        }

        .booking-search input {
          width: 100%;
          min-width: 0;
          border: 0;
          outline: 0;
          background: transparent;
          color: #102a43;
          font-size: 12px;
        }

        .booking-search input::placeholder {
          color: #9aabbd;
        }

        .filter-button {
          display: flex;
          align-items: center;
          justify-content: center;
          flex-shrink: 0;
          gap: 7px;
          height: 39px;
          padding: 0 12px;
          border: 1px solid #dfe7ef;
          border-radius: 9px;
          background: #fff;
          color: #29435f;
          font-size: 11px;
          cursor: pointer;
          transition: 0.15s ease;
        }

        .filter-button:hover {
          border-color: #ff6712;
          color: #ff6712;
        }

        /* BOOKING LIST */

        .booking-list {
          display: flex;
          flex-direction: column;
          gap: 10px;
          width: 100%;
          min-width: 0;
        }

        /* BOOKING CARD */

        .booking-card {
          display: grid;
          grid-template-columns: 78px minmax(0, 1fr) auto;
          align-items: center;
          gap: 12px;
          width: 100%;
          min-width: 0;
          padding: 11px;
          border: 1px solid #e5edf4;
          border-radius: 13px;
          background: #fff;
          cursor: pointer;
          transition: border-color 0.15s ease, background 0.15s ease;
        }

        .booking-card:hover {
          border-color: #ffc5a5;
          background: #fffdfb;
        }

        .booking-card.selected {
          border-color: #ffad7e;
          background: #fffdfb;
        }

        .booking-image {
          display: block;
          width: 78px;
          height: 78px;
          object-fit: cover;
          border-radius: 10px;
          background: #f1f5f9;
        }

        .booking-info {
          min-width: 0;
          overflow: hidden;
        }

        .booking-info h3 {
          overflow: hidden;
          margin: 0 0 5px;
          color: #102f52;
          font-size: 13px;
          font-weight: 700;
          text-overflow: ellipsis;
          white-space: nowrap;
        }

        .booking-vendor {
          overflow: hidden;
          margin: 0 0 8px;
          color: #70869d;
          font-size: 10px;
          text-overflow: ellipsis;
          white-space: nowrap;
        }

        .booking-meta {
          display: flex;
          align-items: center;
          gap: 5px;
          min-width: 0;
          margin-top: 5px;
          overflow: hidden;
          color: #66809b;
          font-size: 10px;
          line-height: 1.4;
          white-space: nowrap;
        }

        .booking-meta svg {
          flex-shrink: 0;
          color: #708aa4;
        }

        /* CARD SIDE */

        .booking-card-side {
          display: flex;
          flex-direction: column;
          align-items: flex-end;
          justify-content: center;
          gap: 10px;
          min-width: 0;
        }

        .status {
          display: inline-flex;
          align-items: center;
          justify-content: center;
          width: max-content;
          max-width: 100%;
          padding: 5px 10px;
          border-radius: 20px;
          font-size: 10px;
          font-weight: 700;
          white-space: nowrap;
        }

        .booking-price {
          color: #102f52;
          font-size: 12px;
          font-weight: 750;
          white-space: nowrap;
        }

        .more-button {
          display: none;
          align-items: center;
          justify-content: center;
          width: 28px;
          height: 28px;
          border: 0;
          background: transparent;
          color: #29435f;
          cursor: pointer;
        }

        /* EMPTY STATE */

        .empty-state {
          display: flex;
          flex-direction: column;
          align-items: center;
          justify-content: center;
          min-height: 250px;
          padding: 25px 15px;
          color: #8ba0b4;
          text-align: center;
        }

        .empty-state h3 {
          margin: 12px 0 5px;
          color: #173653;
          font-size: 15px;
        }

        .empty-state p {
          margin: 0 0 14px;
          font-size: 12px;
        }

        .empty-state button {
          padding: 8px 15px;
          border: 0;
          border-radius: 20px;
          background: #ff6712;
          color: white;
          font-size: 11px;
          cursor: pointer;
        }

        /* DETAILS PANEL */

        .booking-details {
          position: sticky;
          top: 15px;
          width: 100%;
          min-width: 0;
          overflow: hidden;
          border: 1px solid #e3eaf1;
          border-radius: 16px;
          background: #fff;
          box-shadow: 0 5px 20px rgba(15, 39, 65, 0.035);
        }

        .details-image {
          position: relative;
          height: 190px;
          margin: 9px;
          overflow: hidden;
          border-radius: 11px;
          background: #f1f5f9;
        }

        .details-image img {
          display: block;
          width: 100%;
          height: 100%;
          object-fit: cover;
        }

        .back-button {
          position: absolute;
          top: 10px;
          left: 10px;
          z-index: 2;
          display: flex;
          align-items: center;
          gap: 5px;
          padding: 8px 11px;
          border: 0;
          border-radius: 20px;
          background: rgba(20, 29, 39, 0.68);
          color: #fff;
          font-size: 10px;
          cursor: pointer;
        }

        .details-content {
          min-width: 0;
          padding: 4px 14px 16px;
        }

        .details-content h2 {
          margin: 9px 0 4px;
          color: #102f52;
          font-size: 17px;
          font-weight: 650;
          overflow-wrap: anywhere;
        }

        .details-vendor {
          margin: 0 0 9px;
          color: #71869d;
          font-size: 11px;
        }

        .rating {
          display: flex;
          align-items: center;
          gap: 5px;
          margin-bottom: 10px;
          color: #ff9f00;
          font-size: 11px;
        }

        .rating span {
          color: #7b8da0;
        }

        .details-location {
          display: flex;
          align-items: center;
          gap: 7px;
          color: #5c748e;
          font-size: 11px;
          min-width: 0;
        }

        .details-location > span {
          min-width: 0;
          overflow-wrap: anywhere;
        }

        .details-location > svg {
          flex-shrink: 0;
        }

        .details-price {
          margin-left: auto;
          color: #102f52;
          font-size: 14px;
          font-weight: 750;
          white-space: nowrap;
        }

        /* APPOINTMENT */

        .appointment-box {
          margin-top: 16px;
          padding: 12px;
          border: 1px solid #e3eaf1;
          border-radius: 11px;
          background: #f9fbfd;
        }

        .appointment-item {
          display: flex;
          align-items: flex-start;
          gap: 9px;
          margin-bottom: 11px;
          color: #4e6985;
          font-size: 10px;
          line-height: 1.5;
        }

        .appointment-item:last-child {
          margin-bottom: 0;
        }

        .appointment-item svg {
          flex-shrink: 0;
          color: #193a5b;
        }

        /* TIMELINE */

        .timeline-section {
          margin-top: 19px;
        }

        .timeline-section h3 {
          margin: 0 0 12px;
          color: #102f52;
          font-size: 13px;
        }

        .timeline {
          position: relative;
          padding-left: 6px;
        }

        .timeline::before {
          position: absolute;
          top: 8px;
          bottom: 8px;
          left: 6px;
          width: 1px;
          background: #d9e1e9;
          content: "";
        }

        .timeline-item {
          position: relative;
          display: flex;
          gap: 13px;
          min-height: 48px;
        }

        .timeline-dot {
          position: relative;
          z-index: 2;
          flex-shrink: 0;
          width: 12px;
          height: 12px;
          margin-top: 3px;
          border-radius: 50%;
          background: #d6e0ea;
        }

        .timeline-item.active .timeline-dot {
          background: #ff6712;
          box-shadow: 0 0 0 4px #fff0e7;
        }

        .timeline-item strong {
          display: block;
          margin-bottom: 3px;
          color: #173c60;
          font-size: 10px;
        }

        .timeline-item span {
          color: #8aa0b7;
          font-size: 9px;
        }

        /* ACTIONS */

        .details-actions {
          display: flex;
          flex-direction: column;
          gap: 8px;
          margin-top: 10px;
        }

        .details-actions button {
          display: flex;
          align-items: center;
          justify-content: center;
          gap: 8px;
          width: 100%;
          min-height: 38px;
          padding: 8px 12px;
          border-radius: 9px;
          font-size: 11px;
          font-weight: 650;
          cursor: pointer;
          transition: background 0.15s ease, color 0.15s ease;
        }

        .message-button {
          border: 1px solid #ff6712;
          background: #ff6712;
          color: #fff;
        }

        .message-button:hover {
          background: #e85b0b;
        }

        .call-button {
          border: 1px solid #dce5ee;
          background: #fff;
          color: #193b5e;
        }

        .call-button:hover {
          border-color: #ff6712;
          color: #ff6712;
        }

        .cancel-button {
          border: 1px solid #dce5ee;
          background: #fff;
          color: #ef4444;
        }

        .cancel-button:hover {
          border-color: #ef4444;
          background: #fff7f7;
        }

        /* =================================================
           CONTAINER RESPONSIVENESS
           Based on available dashboard width.
        ================================================= */

        @container booking (max-width: 900px) {
          .booking-layout {
            grid-template-columns: minmax(0, 1fr);
          }

          .booking-details {
            position: relative;
            top: auto;
          }

          .booking-decoration {
            display: none;
          }

          .details-image {
            height: 230px;
          }
        }

        @container booking (max-width: 560px) {
          .customer-booking {
            padding: 14px 10px 25px;
          }

          .booking-heading {
            margin-bottom: 15px;
          }

          .booking-heading h1 {
            font-size: 23px;
          }

          .booking-heading p {
            font-size: 11px;
          }

          .booking-section {
            padding: 10px;
            border-radius: 13px;
          }

          .booking-toolbar {
            gap: 10px;
          }

          .booking-tab {
            padding: 8px 10px;
            font-size: 10px;
          }

          .booking-card {
            grid-template-columns: 65px minmax(0, 1fr);
            gap: 10px;
            padding: 9px;
          }

          .booking-image {
            grid-column: 1;
            grid-row: 1 / span 2;
            width: 65px;
            height: 70px;
          }

          .booking-info {
            grid-column: 2;
            grid-row: 1;
          }

          .booking-card-side {
            grid-column: 2;
            grid-row: 2;
            flex-direction: row;
            align-items: center;
            justify-content: space-between;
            gap: 8px;
          }

          .booking-price {
            font-size: 11px;
          }

          .status {
            padding: 4px 8px;
            font-size: 9px;
          }

          .booking-info h3 {
            font-size: 12px;
          }

          .booking-vendor {
            margin-bottom: 5px;
            font-size: 9px;
          }

          .booking-meta {
            margin-top: 4px;
            font-size: 9px;
          }

          .details-image {
            height: 200px;
          }

          .details-content {
            padding: 4px 12px 14px;
          }
        }

        @container booking (max-width: 360px) {
          .booking-tools {
            gap: 5px;
          }

          .filter-button {
            width: 38px;
            padding: 0;
          }

          .filter-button span {
            display: none;
          }

          .booking-card {
            grid-template-columns: 55px minmax(0, 1fr);
            gap: 8px;
          }

          .booking-image {
            width: 55px;
            height: 62px;
          }

          .booking-info h3 {
            font-size: 11px;
          }

          .booking-meta {
            font-size: 8px;
          }

          .details-price {
            font-size: 12px;
          }
        }

        /* REDUCE MOTION FOR USERS WHO PREFER IT */

        @media (prefers-reduced-motion: reduce) {
          .customer-booking *,
          .customer-booking *::before,
          .customer-booking *::after {
            scroll-behavior: auto !important;
            animation-duration: 0.01ms !important;
            transition-duration: 0.01ms !important;
          }
        }

      `}</style>
    </>
  );
}

/* =====================================================
   BOOKING CARD
===================================================== */

function BookingCard({ booking, selected, onSelect }) {
  return (
    <article
      className={
        selected
          ? "booking-card selected"
          : "booking-card"
      }
      onClick={onSelect}
    >
      <img
        className="booking-image"
        src={booking.image}
        alt={booking.title}
        loading="lazy"
      />

      <div className="booking-info">
        <h3>{booking.title}</h3>

        <p className="booking-vendor">
          By {booking.vendor}
        </p>

        <div className="booking-meta">
          <CalendarDays size={12} />
          <span>{booking.date}</span>
          <span>•</span>
          <span>{booking.time}</span>
        </div>

        <div className="booking-meta">
          <MapPin size={12} />
          <span>{booking.location}</span>
        </div>
      </div>

      <div className="booking-card-side">
        <span
          className="status"
          style={statusColors[booking.status]}
        >
          {booking.status}
        </span>

        <span className="booking-price">
          {booking.price}
        </span>
      </div>
    </article>
  );
}

/* =====================================================
   BOOKING DETAILS
===================================================== */

function BookingDetails({ booking }) {
  const scrollToBookings = () => {
    document.getElementById("booking-list")?.scrollIntoView({
      behavior: "smooth",
      block: "start",
    });
  };

  return (
    <motion.aside
      className="booking-details"
      initial={{ opacity: 0, y: 8 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.2 }}
    >
      <div className="details-image">
        <img
          src={booking.image}
          alt={booking.title}
          loading="lazy"
        />

        <button
          className="back-button"
          onClick={scrollToBookings}
        >
          <ArrowLeft size={14} />
          Back to Bookings
        </button>
      </div>

      <div className="details-content">

        <span
          className="status"
          style={statusColors[booking.status]}
        >
          {booking.status}
        </span>

        <h2>{booking.title}</h2>

        <p className="details-vendor">
          By {booking.vendor}
        </p>

        <div className="rating">
          <Star size={15} fill="currentColor" />
          <strong>{booking.rating}</strong>
          <span>({booking.reviews})</span>
        </div>

        <div className="details-location">
          <MapPin size={15} />

          <span>{booking.location}</span>

          <strong className="details-price">
            {booking.price}
          </strong>
        </div>

        {/* APPOINTMENT */}

        <div className="appointment-box">

          <div className="appointment-item">
            <CalendarDays size={16} />
            <span>
              {booking.date} • {booking.time}
            </span>
          </div>

          <div className="appointment-item">
            <MapPin size={16} />
            <span>{booking.location}</span>
          </div>

          <div className="appointment-item">
            <CheckCircle2 size={16} />
            <span>
              Elegant service booked for your special occasion.
            </span>
          </div>

        </div>

        {/* TIMELINE */}

        <div className="timeline-section">
          <h3>Booking Timeline</h3>

          <div className="timeline">

            <TimelineItem
              active
              title="Booking Confirmed"
              date="May 24, 2025 • 9:12 AM"
            />

            <TimelineItem
              title="In Progress"
              date={`${booking.date} • ${booking.time}`}
            />

            <TimelineItem
              title="Completed"
              date="N/A"
            />

          </div>
        </div>

        {/* ACTIONS */}

        <div className="details-actions">

          <button className="message-button">
            <MessageSquare size={16} />
            Message Vendor
          </button>

          <button className="call-button">
            <Phone size={16} />
            Call Vendor
          </button>

          <button className="cancel-button">
            <Trash2 size={15} />
            Cancel Booking
          </button>

        </div>

      </div>
    </motion.aside>
  );
}

/* =====================================================
   TIMELINE ITEM
===================================================== */

function TimelineItem({ active = false, title, date }) {
  return (
    <div
      className={
        active
          ? "timeline-item active"
          : "timeline-item"
      }
    >
      <div className="timeline-dot" />

      <div>
        <strong>{title}</strong>
        <span>{date}</span>
      </div>
    </div>
  );
}

export default CustomerBooking;
