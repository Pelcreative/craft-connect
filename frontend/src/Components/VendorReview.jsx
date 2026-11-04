
import { useState, useMemo } from "react";
import {
  Star,
  Smile,
  Meh,
  Frown,
  Search,
  Filter,
  ChevronDown,
  ChevronLeft,
  ChevronRight,
  MoreVertical,
  Camera,
  Utensils,
  Sparkles,
  TrendingUp,
  MessageCircle,
  ArrowUpRight,
  Eye,
  X,
  Send,
} from "lucide-react";

const reviewsData = [
  {
    id: 1,
    name: "Chioma Eze",
    avatar: "https://i.pravatar.cc/100?img=47",
    date: "May 28, 2025",
    time: "2:14 PM",
    rating: 5,
    service: "Photography",
    comment:
      "Absolutely amazing service! The photographer was professional, creative and made the whole experience enjoyable. The photos came out beautifully.",
    status: "Published",
  },
  {
    id: 2,
    name: "Tolu Adeyemi",
    avatar: "https://i.pravatar.cc/100?img=12",
    date: "May 27, 2025",
    time: "11:32 AM",
    rating: 5,
    service: "Catering",
    comment:
      "The catering service was top notch! The food was delicious and everything was well organized. My guests loved it!",
    status: "Published",
  },
  {
    id: 3,
    name: "Amaka Johnson",
    avatar: "https://i.pravatar.cc/100?img=44",
    date: "May 26, 2025",
    time: "4:17 PM",
    rating: 4,
    service: "Makeup Artistry",
    comment:
      "Great experience overall. The makeup artist was friendly and really skilled. I loved my look!",
    status: "Published",
  },
  {
    id: 4,
    name: "Daniel Okafor",
    avatar: "https://i.pravatar.cc/100?img=13",
    date: "May 25, 2025",
    time: "1:45 PM",
    rating: 5,
    service: "Event Decoration",
    comment:
      "Very professional and delivered exactly what I wanted. The event decoration was stunning!",
    status: "Published",
  },
  {
    id: 5,
    name: "Blessing Uche",
    avatar: "https://i.pravatar.cc/100?img=49",
    date: "May 24, 2025",
    time: "10:22 AM",
    rating: 5,
    service: "Food & Drinks",
    comment:
      "I really appreciate the quick response and excellent service. Will definitely book again!",
    status: "Published",
  },
  {
    id: 6,
    name: "Ifeanyi Chukwudi",
    avatar: "https://i.pravatar.cc/100?img=14",
    date: "May 23, 2025",
    time: "3:08 PM",
    rating: 4,
    service: "Catering",
    comment:
      "Good service and friendly staff. The only reason for 4 stars is that it was slightly delayed, but it was worth it.",
    status: "Published",
  },
];

const metrics = [
  {
    title: "Total Reviews",
    value: "86",
    change: "12%",
    icon: Star,
    color: "#f97316",
    background: "#fff3e8",
  },
  {
    title: "Positive Reviews",
    value: "78",
    change: "18%",
    icon: Smile,
    color: "#16a34a",
    background: "#eaf9ef",
  },
  {
    title: "Neutral Reviews",
    value: "5",
    change: "2%",
    icon: Meh,
    color: "#8b5cf6",
    background: "#f3edff",
  },
  {
    title: "Negative Reviews",
    value: "3",
    change: "1%",
    icon: Frown,
    color: "#ec4899",
    background: "#fff0f6",
    negative: true,
  },
];

const styles = {
  page: {
    width: "100%",
    minHeight: "100vh",
    padding: "28px",
    background: "#f8fafc",
    boxSizing: "border-box",
    color: "#1e293b",
    fontFamily: "Inter, sans-serif",
  },

  heading: {
    display: "flex",
    alignItems: "center",
    gap: "16px",
    marginBottom: "28px",
    padding: "22px",
    background: "#fff",
    border: "1px solid #edf0f4",
    borderRadius: "16px",
    position: "relative",
    overflow: "hidden",
  },

  headingIcon: {
    width: "58px",
    height: "58px",
    borderRadius: "15px",
    background: "#fff0e4",
    color: "#f97316",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    flexShrink: 0,
  },

  headingTitle: {
    fontSize: "25px",
    fontWeight: 750,
    margin: "0 0 6px",
    color: "#172033",
  },

  headingDescription: {
    fontSize: "13px",
    color: "#8490a2",
    margin: 0,
    lineHeight: 1.6,
  },

  decoration: {
    marginLeft: "auto",
    display: "flex",
    alignItems: "center",
    gap: "12px",
    color: "#f97316",
  },

  stats: {
    display: "grid",
    gridTemplateColumns: "repeat(auto-fit, minmax(190px, 1fr))",
    gap: "18px",
    marginBottom: "25px",
  },

  statCard: {
    display: "flex",
    alignItems: "center",
    gap: "15px",
    padding: "21px",
    borderRadius: "15px",
    background: "#fff",
    border: "1px solid #edf0f4",
    minWidth: 0,
  },

  statIcon: {
    width: "48px",
    height: "48px",
    borderRadius: "13px",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    flexShrink: 0,
  },

  statTitle: {
    fontSize: "12px",
    color: "#8490a2",
    margin: "0 0 7px",
  },

  statValue: {
    fontSize: "26px",
    fontWeight: 750,
    color: "#172033",
    margin: 0,
  },

  statChange: {
    display: "flex",
    alignItems: "center",
    gap: "4px",
    fontSize: "10px",
    color: "#16a34a",
    marginTop: "7px",
  },

  dashboardGrid: {
    display: "grid",
    gridTemplateColumns: "minmax(0, 1fr) minmax(260px, 320px)",
    gap: "22px",
    alignItems: "start",
  },

  panel: {
    background: "#fff",
    border: "1px solid #edf0f4",
    borderRadius: "15px",
    padding: "22px",
    minWidth: 0,
  },

  toolbar: {
    display: "flex",
    alignItems: "center",
    gap: "12px",
    marginBottom: "25px",
    flexWrap: "wrap",
  },

  search: {
    display: "flex",
    alignItems: "center",
    gap: "10px",
    flex: "1 1 230px",
    minWidth: 0,
    padding: "12px 14px",
    border: "1px solid #e8edf3",
    borderRadius: "10px",
    color: "#94a3b8",
    background: "#fff",
  },

  searchInput: {
    width: "100%",
    minWidth: 0,
    border: "none",
    outline: "none",
    fontSize: "12px",
    color: "#334155",
    background: "transparent",
  },

  button: {
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    gap: "7px",
    padding: "11px 14px",
    borderRadius: "9px",
    border: "1px solid #e8edf3",
    background: "#fff",
    color: "#475569",
    fontSize: "12px",
    fontWeight: 600,
    cursor: "pointer",
  },

  panelTitle: {
    display: "flex",
    alignItems: "center",
    justifyContent: "space-between",
    gap: "12px",
    marginBottom: "18px",
  },

  sectionTitle: {
    fontSize: "17px",
    fontWeight: 700,
    color: "#172033",
    margin: "0 0 6px",
  },

  sectionDescription: {
    fontSize: "11px",
    color: "#94a3b8",
    margin: 0,
  },

  count: {
    background: "#fff1e6",
    color: "#f97316",
    padding: "7px 11px",
    borderRadius: "20px",
    fontSize: "11px",
    fontWeight: 700,
    whiteSpace: "nowrap",
  },

  reviewItem: {
    display: "grid",
    gridTemplateColumns: "45px minmax(125px, 1fr) minmax(150px, 1.5fr) auto auto 25px",
    alignItems: "center",
    gap: "13px",
    padding: "18px 0",
    borderBottom: "1px solid #f0f2f5",
    position: "relative",
  },

  avatar: {
    width: "43px",
    height: "43px",
    borderRadius: "50%",
    objectFit: "cover",
  },

  customerName: {
    fontSize: "12px",
    fontWeight: 700,
    color: "#273449",
    margin: "0 0 6px",
  },

  date: {
    fontSize: "10px",
    color: "#94a3b8",
    margin: "0 0 7px",
  },

  stars: {
    display: "flex",
    alignItems: "center",
    gap: "2px",
    color: "#f59e0b",
  },

  starNumber: {
    fontSize: "10px",
    color: "#64748b",
    marginLeft: "4px",
  },

  comment: {
    fontSize: "11px",
    lineHeight: 1.7,
    color: "#64748b",
    margin: 0,
  },

  service: {
    display: "inline-flex",
    alignItems: "center",
    gap: "5px",
    padding: "7px 9px",
    background: "#f5f7fa",
    borderRadius: "7px",
    color: "#64748b",
    fontSize: "10px",
    whiteSpace: "nowrap",
  },

  status: {
    background: "#e9f9ef",
    color: "#16a34a",
    padding: "6px 9px",
    borderRadius: "20px",
    fontSize: "10px",
    fontWeight: 600,
  },

  actionButton: {
    width: "30px",
    height: "30px",
    border: "none",
    background: "transparent",
    color: "#94a3b8",
    cursor: "pointer",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
  },

  pagination: {
    display: "flex",
    alignItems: "center",
    justifyContent: "space-between",
    gap: "12px",
    flexWrap: "wrap",
    marginTop: "22px",
  },

  paginationText: {
    fontSize: "11px",
    color: "#94a3b8",
  },

  pageButtons: {
    display: "flex",
    alignItems: "center",
    gap: "5px",
  },

  pageButton: {
    width: "32px",
    height: "32px",
    borderRadius: "8px",
    border: "1px solid #edf0f4",
    background: "#fff",
    color: "#64748b",
    cursor: "pointer",
    fontSize: "11px",
  },

  sidebar: {
    display: "flex",
    flexDirection: "column",
    gap: "18px",
    minWidth: 0,
  },

  sideCard: {
    background: "#fff",
    border: "1px solid #edf0f4",
    borderRadius: "15px",
    padding: "19px",
  },

  sideTitle: {
    display: "flex",
    alignItems: "center",
    justifyContent: "space-between",
    gap: "8px",
    marginBottom: "20px",
  },

  sideHeading: {
    fontSize: "14px",
    fontWeight: 700,
    color: "#273449",
    margin: 0,
  },

  select: {
    border: "1px solid #edf0f4",
    padding: "7px",
    borderRadius: "7px",
    fontSize: "10px",
    color: "#64748b",
    outline: "none",
    background: "#fff",
  },

  overviewContent: {
    display: "flex",
    alignItems: "center",
    gap: "17px",
    flexWrap: "wrap",
  },

  donut: {
    width: "125px",
    height: "125px",
    borderRadius: "50%",
    background: "conic-gradient(#f97316 0% 90%, #e5e7eb 90% 100%)",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    flexShrink: 0,
  },

  donutInner: {
    width: "92px",
    height: "92px",
    borderRadius: "50%",
    background: "#fff",
    display: "flex",
    flexDirection: "column",
    alignItems: "center",
    justifyContent: "center",
  },

  ratingBreakdown: {
    display: "flex",
    flexDirection: "column",
    gap: "11px",
    flex: 1,
    minWidth: "100px",
  },

  ratingRow: {
    display: "flex",
    alignItems: "center",
    gap: "7px",
    fontSize: "10px",
    color: "#64748b",
    whiteSpace: "nowrap",
  },

  recentItem: {
    display: "flex",
    alignItems: "center",
    gap: "10px",
    width: "100%",
    padding: "12px 0",
    border: "none",
    borderBottom: "1px solid #f0f2f5",
    background: "transparent",
    cursor: "pointer",
    textAlign: "left",
  },

  promo: {
    background: "linear-gradient(135deg, #fff2e6, #ffead8)",
    borderRadius: "15px",
    padding: "22px",
    position: "relative",
    overflow: "hidden",
  },

  promoButton: {
    display: "flex",
    alignItems: "center",
    gap: "7px",
    padding: "10px 14px",
    border: "none",
    borderRadius: "8px",
    background: "#f97316",
    color: "#fff",
    fontWeight: 600,
    fontSize: "11px",
    cursor: "pointer",
  },

  empty: {
    padding: "45px 15px",
    textAlign: "center",
    color: "#94a3b8",
  },

  overlay: {
    position: "fixed",
    inset: 0,
    background: "rgba(15, 23, 42, 0.55)",
    backdropFilter: "blur(4px)",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    padding: "18px",
    zIndex: 9999,
  },

  modal: {
    width: "100%",
    maxWidth: "480px",
    maxHeight: "90vh",
    overflowY: "auto",
    background: "#fff",
    borderRadius: "17px",
    padding: "25px",
    boxShadow: "0 20px 60px rgba(0,0,0,0.15)",
  },

  modalHeader: {
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: "22px",
  },

  textarea: {
    width: "100%",
    minHeight: "100px",
    resize: "vertical",
    boxSizing: "border-box",
    padding: "13px",
    border: "1px solid #e2e8f0",
    borderRadius: "9px",
    outline: "none",
    fontFamily: "inherit",
    fontSize: "12px",
    marginTop: "10px",
  },
};

function RatingStars({ rating }) {
  return (
    <div style={styles.stars}>
      {[1, 2, 3, 4, 5].map((star) => (
        <Star
          key={star}
          size={14}
          fill={star <= rating ? "currentColor" : "none"}
          strokeWidth={2}
          color={star <= rating ? "#f59e0b" : "#cbd5e1"}
        />
      ))}
      <span style={styles.starNumber}>{rating.toFixed(1)}</span>
    </div>
  );
}

function VendorReview() {
  const [search, setSearch] = useState("");
  const [filter, setFilter] = useState("All Reviews");
  const [period, setPeriod] = useState("This Month");
  const [currentPage, setCurrentPage] = useState(1);
  const [activeMenu, setActiveMenu] = useState(null);
  const [selectedReview, setSelectedReview] = useState(null);
  const [showFilter, setShowFilter] = useState(false);
  const [reply, setReply] = useState("");
  const [responses, setResponses] = useState({});

  const filteredReviews = useMemo(() => {
    return reviewsData.filter((review) => {
      const matchesSearch =
        review.name.toLowerCase().includes(search.toLowerCase()) ||
        review.service.toLowerCase().includes(search.toLowerCase()) ||
        review.comment.toLowerCase().includes(search.toLowerCase());

      const matchesFilter =
        filter === "All Reviews" ||
        (filter === "5 Stars" && review.rating === 5) ||
        (filter === "4 Stars" && review.rating === 4) ||
        (filter === "Positive" && review.rating >= 4) ||
        (filter === "Negative" && review.rating <= 2);

      return matchesSearch && matchesFilter;
    });
  }, [search, filter]);

  const reviewsPerPage = 6;

  const totalPages = Math.max(
    1,
    Math.ceil(filteredReviews.length / reviewsPerPage)
  );

  const displayedReviews = filteredReviews.slice(
    (currentPage - 1) * reviewsPerPage,
    currentPage * reviewsPerPage
  );

  const handleSearch = (value) => {
    setSearch(value);
    setCurrentPage(1);
  };

  const handleFilter = (value) => {
    setFilter(value);
    setCurrentPage(1);
    setShowFilter(false);
  };

  const handleReply = () => {
    if (!reply.trim() || !selectedReview) return;

    setResponses((previous) => ({
      ...previous,
      [selectedReview.id]: reply.trim(),
    }));

    setReply("");
    setSelectedReview(null);
  };

  const openReview = (review) => {
    setSelectedReview(review);
    setReply(responses[review.id] || "");
    setActiveMenu(null);
  };

  return (
    <main style={styles.page}>
      {/* Responsive layout adjustments */}
      <style>{`
        @media (max-width: 1100px) {
          .vr-inline-grid {
            grid-template-columns: minmax(0, 1fr) !important;
          }
        }

        @media (max-width: 760px) {
          .vr-inline-page {
            padding: 15px !important;
          }

          .vr-inline-heading {
            padding: 16px !important;
          }

          .vr-inline-decoration {
            display: none !important;
          }

          .vr-inline-review {
            grid-template-columns: 42px minmax(0, 1fr) 25px !important;
            gap: 10px !important;
          }

          .vr-inline-review-comment {
            grid-column: 2 / 4;
          }

          .vr-inline-review-service {
            grid-column: 2;
          }

          .vr-inline-review-status {
            grid-column: 3;
          }

          .vr-inline-toolbar {
            align-items: stretch !important;
          }

          .vr-inline-toolbar > * {
            max-width: 100%;
          }
        }

        @media (max-width: 450px) {
          .vr-inline-page {
            padding: 10px !important;
          }

          .vr-inline-panel {
            padding: 14px !important;
          }

          .vr-inline-heading h1 {
            font-size: 21px !important;
          }

          .vr-inline-review {
            grid-template-columns: 38px minmax(0, 1fr) 25px !important;
          }
        }

        .vr-inline-button:hover {
          background: #fff3e8 !important;
          color: #f97316 !important;
        }

        .vr-inline-page-button:hover:not(:disabled) {
          border-color: #f97316 !important;
          color: #f97316 !important;
        }

        .vr-inline-promo-button:hover {
          background: #ea580c !important;
        }
      `}</style>

      {/* PAGE HEADING */}
      <section
        className="vr-inline-heading"
        style={styles.heading}
      >
        <div style={styles.headingIcon}>
          <Star size={27} fill="currentColor" />
        </div>

        <div>
          <h1 style={styles.headingTitle}>Reviews</h1>
          <p style={styles.headingDescription}>
            See what your customers are saying about your services and work.
          </p>
        </div>

        <div
          className="vr-inline-decoration"
          style={styles.decoration}
        >
          {[1, 2, 3, 4, 5].map((star) => (
            <Star key={star} size={17} fill="currentColor" />
          ))}
          <Sparkles size={25} />
        </div>
      </section>

      {/* STATISTICS */}
      <section style={styles.stats}>
        {metrics.map((item) => {
          const Icon = item.icon;

          return (
            <div
              key={item.title}
              style={styles.statCard}
            >
              <div
                style={{
                  ...styles.statIcon,
                  background: item.background,
                  color: item.color,
                }}
              >
                <Icon size={23} />
              </div>

              <div>
                <p style={styles.statTitle}>{item.title}</p>
                <h2 style={styles.statValue}>{item.value}</h2>

                <div
                  style={{
                    ...styles.statChange,
                    color: item.negative ? "#e11d48" : "#16a34a",
                  }}
                >
                  <TrendingUp size={13} />
                  <strong>{item.change}</strong>
                  <span>from last month</span>
                </div>
              </div>
            </div>
          );
        })}
      </section>

      {/* MAIN DASHBOARD */}
      <section
        className="vr-inline-grid"
        style={styles.dashboardGrid}
      >
        {/* REVIEWS PANEL */}
        <div
          className="vr-inline-panel"
          style={styles.panel}
        >
          {/* SEARCH AND FILTER */}
          <div
            className="vr-inline-toolbar"
            style={styles.toolbar}
          >
            <div style={styles.search}>
              <Search size={18} />

              <input
                type="text"
                placeholder="Search reviews..."
                value={search}
                onChange={(e) => handleSearch(e.target.value)}
                style={styles.searchInput}
              />

              {search && (
                <button
                  onClick={() => handleSearch("")}
                  style={styles.actionButton}
                  aria-label="Clear search"
                >
                  <X size={16} />
                </button>
              )}
            </div>

            <div style={{ position: "relative" }}>
              <button
                className="vr-inline-button"
                style={styles.button}
                onClick={() => setShowFilter(!showFilter)}
              >
                <Filter size={15} />
                {filter}
                <ChevronDown size={15} />
              </button>

              {showFilter && (
                <div
                  style={{
                    position: "absolute",
                    top: "45px",
                    right: 0,
                    width: "165px",
                    background: "#fff",
                    border: "1px solid #edf0f4",
                    borderRadius: "10px",
                    padding: "6px",
                    boxShadow: "0 8px 25px rgba(0,0,0,0.1)",
                    zIndex: 20,
                  }}
                >
                  {[
                    "All Reviews",
                    "5 Stars",
                    "4 Stars",
                    "Positive",
                    "Negative",
                  ].map((option) => (
                    <button
                      key={option}
                      onClick={() => handleFilter(option)}
                      style={{
                        width: "100%",
                        padding: "11px",
                        border: "none",
                        background:
                          filter === option ? "#fff3e8" : "#fff",
                        color:
                          filter === option ? "#f97316" : "#475569",
                        textAlign: "left",
                        borderRadius: "7px",
                        cursor: "pointer",
                        fontSize: "12px",
                      }}
                    >
                      {option}
                    </button>
                  ))}
                </div>
              )}
            </div>
          </div>

          {/* PANEL HEADER */}
          <div style={styles.panelTitle}>
            <div>
              <h2 style={styles.sectionTitle}>Customer Reviews</h2>
              <p style={styles.sectionDescription}>
                Manage and respond to customer feedback.
              </p>
            </div>

            <span style={styles.count}>
              {filteredReviews.length} Reviews
            </span>
          </div>

          {/* REVIEW LIST */}
          <div>
            {displayedReviews.length > 0 ? (
              displayedReviews.map((review) => (
                <article
                  key={review.id}
                  className="vr-inline-review"
                  style={styles.reviewItem}
                >
                  <img
                    src={review.avatar}
                    alt={review.name}
                    style={styles.avatar}
                  />

                  <div>
                    <h3 style={styles.customerName}>
                      {review.name}
                    </h3>

                    <p style={styles.date}>
                      {review.date} • {review.time}
                    </p>

                    <RatingStars rating={review.rating} />
                  </div>

                  <div className="vr-inline-review-comment">
                    <p style={styles.comment}>
                      {review.comment}
                    </p>
                  </div>

                  <div className="vr-inline-review-service">
                    <span style={styles.service}>
                      {review.service === "Photography" ? (
                        <Camera size={13} />
                      ) : review.service === "Catering" ||
                        review.service === "Food & Drinks" ? (
                        <Utensils size={13} />
                      ) : (
                        <Sparkles size={13} />
                      )}

                      {review.service}
                    </span>
                  </div>

                  <div className="vr-inline-review-status">
                    <span style={styles.status}>
                      {review.status}
                    </span>
                  </div>

                  <div style={{ position: "relative" }}>
                    <button
                      style={styles.actionButton}
                      onClick={() =>
                        setActiveMenu(
                          activeMenu === review.id ? null : review.id
                        )
                      }
                      aria-label="Review actions"
                    >
                      <MoreVertical size={19} />
                    </button>

                    {activeMenu === review.id && (
                      <div
                        style={{
                          position: "absolute",
                          top: "30px",
                          right: 0,
                          width: "150px",
                          background: "#fff",
                          border: "1px solid #edf0f4",
                          borderRadius: "9px",
                          boxShadow: "0 8px 25px rgba(0,0,0,0.1)",
                          padding: "6px",
                          zIndex: 10,
                        }}
                      >
                        <button
                          onClick={() => openReview(review)}
                          style={{
                            ...styles.button,
                            width: "100%",
                            justifyContent: "flex-start",
                            border: "none",
                          }}
                        >
                          <Eye size={14} />
                          View / Respond
                        </button>

                        <button
                          onClick={() => openReview(review)}
                          style={{
                            ...styles.button,
                            width: "100%",
                            justifyContent: "flex-start",
                            border: "none",
                          }}
                        >
                          <MessageCircle size={14} />
                          Reply
                        </button>
                      </div>
                    )}
                  </div>
                </article>
              ))
            ) : (
              <div style={styles.empty}>
                <Search size={35} />
                <h3>No reviews found</h3>
                <p>Try changing your search or filter.</p>
              </div>
            )}
          </div>

          {/* PAGINATION */}
          <div style={styles.pagination}>
            <p style={styles.paginationText}>
              Showing{" "}
              {filteredReviews.length > 0
                ? (currentPage - 1) * reviewsPerPage + 1
                : 0}
              {" - "}
              {Math.min(
                currentPage * reviewsPerPage,
                filteredReviews.length
              )}
              {" of "}
              {filteredReviews.length} reviews
            </p>

            <div style={styles.pageButtons}>
              <button
                className="vr-inline-page-button"
                disabled={currentPage === 1}
                onClick={() => setCurrentPage((p) => p - 1)}
                style={{
                  ...styles.pageButton,
                  opacity: currentPage === 1 ? 0.4 : 1,
                  cursor: currentPage === 1 ? "not-allowed" : "pointer",
                }}
              >
                <ChevronLeft size={17} />
              </button>

              {Array.from(
                { length: totalPages },
                (_, i) => i + 1
              ).map((page) => (
                <button
                  key={page}
                  className="vr-inline-page-button"
                  onClick={() => setCurrentPage(page)}
                  style={{
                    ...styles.pageButton,
                    background:
                      currentPage === page ? "#f97316" : "#fff",
                    color: currentPage === page ? "#fff" : "#64748b",
                    borderColor:
                      currentPage === page ? "#f97316" : "#edf0f4",
                  }}
                >
                  {page}
                </button>
              ))}

              <button
                className="vr-inline-page-button"
                disabled={currentPage === totalPages}
                onClick={() => setCurrentPage((p) => p + 1)}
                style={{
                  ...styles.pageButton,
                  opacity: currentPage === totalPages ? 0.4 : 1,
                  cursor:
                    currentPage === totalPages
                      ? "not-allowed"
                      : "pointer",
                }}
              >
                <ChevronRight size={17} />
              </button>
            </div>
          </div>
        </div>

        {/* RIGHT SIDEBAR */}
        <aside style={styles.sidebar}>
          {/* REVIEW OVERVIEW */}
          <div style={styles.sideCard}>
            <div style={styles.sideTitle}>
              <h2 style={styles.sideHeading}>Review Overview</h2>

              <select
                value={period}
                onChange={(e) => setPeriod(e.target.value)}
                style={styles.select}
              >
                <option>This Month</option>
                <option>Last Month</option>
                <option>This Year</option>
                <option>All Time</option>
              </select>
            </div>

            <div style={styles.overviewContent}>
              <div style={styles.donut}>
                <div style={styles.donutInner}>
                  <h3
                    style={{
                      fontSize: "25px",
                      fontWeight: 750,
                      margin: 0,
                      color: "#172033",
                    }}
                  >
                    86
                  </h3>
                  <span
                    style={{
                      fontSize: "9px",
                      color: "#94a3b8",
                    }}
                  >
                    Total Reviews
                  </span>
                </div>
              </div>

              <div style={styles.ratingBreakdown}>
                {[
                  ["5 Stars", "78 (90%)", "#ffad37"],
                  ["4 Stars", "5 (6%)", "#2698fa"],
                  ["3 Stars", "2 (2%)", "#9254ff"],
                  ["2 Stars", "1 (1%)", "#ff5722"],
                  ["1 Star", "0 (0%)", "#ff4775"],
                ].map(([label, value, color]) => (
                  <div key={label} style={styles.ratingRow}>
                    <span
                      style={{
                        width: "8px",
                        height: "8px",
                        borderRadius: "50%",
                        background: color,
                        flexShrink: 0,
                      }}
                    />
                    <span>{label}</span>
                    <strong
                      style={{
                        marginLeft: "auto",
                        color: "#334155",
                      }}
                    >
                      {value}
                    </strong>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* RECENT REVIEWS */}
          <div style={styles.sideCard}>
            <div style={styles.sideTitle}>
              <h2 style={styles.sideHeading}>Recent Reviews</h2>

              <button
                onClick={() => {
                  setSearch("");
                  setFilter("All Reviews");
                  setCurrentPage(1);
                }}
                style={{
                  border: "none",
                  background: "transparent",
                  color: "#f97316",
                  fontSize: "10px",
                  fontWeight: 700,
                  cursor: "pointer",
                  display: "flex",
                  alignItems: "center",
                  gap: "4px",
                }}
              >
                View All <ArrowUpRight size={14} />
              </button>
            </div>

            {reviewsData.slice(0, 5).map((review) => (
              <button
                key={review.id}
                style={styles.recentItem}
                onClick={() => openReview(review)}
              >
                <img
                  src={review.avatar}
                  alt={review.name}
                  style={{
                    width: "37px",
                    height: "37px",
                    borderRadius: "50%",
                    objectFit: "cover",
                  }}
                />

                <div style={{ flex: 1 }}>
                  <h3 style={styles.customerName}>
                    {review.name}
                  </h3>
                  <RatingStars rating={review.rating} />
                </div>

                <ChevronRight size={17} color="#94a3b8" />
              </button>
            ))}
          </div>

          {/* PROMOTIONAL CARD */}
          <div style={styles.promo}>
            <Star
              size={29}
              color="#f97316"
              fill="#f97316"
              style={{ marginBottom: "13px" }}
            />

            <h3
              style={{
                fontSize: "17px",
                fontWeight: 750,
                color: "#273449",
                margin: "0 0 9px",
              }}
            >
              Respond to Reviews
            </h3>

            <p
              style={{
                fontSize: "11px",
                color: "#8a6a54",
                lineHeight: 1.7,
                margin: "0 0 17px",
              }}
            >
              Show your customers you care by responding to their feedback.
            </p>

            <button
              className="vr-inline-promo-button"
              style={styles.promoButton}
              onClick={() =>
                document.querySelector(".vr-inline-review")?.scrollIntoView({
                  behavior: "smooth",
                  block: "start",
                })
              }
            >
              Manage Reviews <ArrowUpRight size={15} />
            </button>

            <Sparkles
              size={24}
              color="#f97316"
              style={{
                position: "absolute",
                top: "15px",
                right: "15px",
                opacity: 0.5,
              }}
            />
          </div>
        </aside>
      </section>

      {/* REVIEW DETAILS MODAL */}
      {selectedReview && (
        <div
          style={styles.overlay}
          onClick={() => setSelectedReview(null)}
        >
          <div
            style={styles.modal}
            onClick={(e) => e.stopPropagation()}
          >
            <div style={styles.modalHeader}>
              <h2
                style={{
                  fontSize: "18px",
                  fontWeight: 750,
                  margin: 0,
                  color: "#172033",
                }}
              >
                Customer Review
              </h2>

              <button
                onClick={() => setSelectedReview(null)}
                style={styles.actionButton}
              >
                <X size={20} />
              </button>
            </div>

            <div
              style={{
                display: "flex",
                alignItems: "center",
                gap: "12px",
                marginBottom: "17px",
              }}
            >
              <img
                src={selectedReview.avatar}
                alt={selectedReview.name}
                style={{
                  width: "48px",
                  height: "48px",
                  borderRadius: "50%",
                  objectFit: "cover",
                }}
              />

              <div>
                <h3 style={styles.customerName}>
                  {selectedReview.name}
                </h3>

                <p style={styles.date}>
                  {selectedReview.date} • {selectedReview.time}
                </p>
              </div>
            </div>

            <RatingStars rating={selectedReview.rating} />

            <div
              style={{
                ...styles.service,
                marginTop: "15px",
              }}
            >
              <Sparkles size={14} />
              {selectedReview.service}
            </div>

            <p
              style={{
                fontSize: "13px",
                lineHeight: 1.8,
                color: "#64748b",
                margin: "18px 0",
              }}
            >
              {selectedReview.comment}
            </p>

            {responses[selectedReview.id] && (
              <div
                style={{
                  background: "#f0fdf4",
                  borderRadius: "9px",
                  padding: "13px",
                  marginBottom: "15px",
                }}
              >
                <strong
                  style={{
                    fontSize: "11px",
                    color: "#15803d",
                  }}
                >
                  Your previous response
                </strong>

                <p
                  style={{
                    fontSize: "12px",
                    lineHeight: 1.6,
                    color: "#475569",
                    marginBottom: 0,
                  }}
                >
                  {responses[selectedReview.id]}
                </p>
              </div>
            )}

            <div>
              <label
                htmlFor="vr-reply"
                style={{
                  fontSize: "12px",
                  fontWeight: 700,
                  color: "#334155",
                }}
              >
                Your response
              </label>

              <textarea
                id="vr-reply"
                placeholder="Write a thoughtful response to your customer..."
                value={reply}
                onChange={(e) => setReply(e.target.value)}
                style={styles.textarea}
              />

              <button
                onClick={handleReply}
                disabled={!reply.trim()}
                style={{
                  ...styles.promoButton,
                  marginTop: "13px",
                  opacity: reply.trim() ? 1 : 0.5,
                  cursor: reply.trim() ? "pointer" : "not-allowed",
                }}
              >
                <Send size={15} />
                Send Response
              </button>
            </div>
          </div>
        </div>
      )}
    </main>
  );
}

export default VendorReview;
