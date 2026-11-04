
import { useMemo, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  Star,
  Search,
  SlidersHorizontal,
  ChevronRight,
  MoreVertical,
  CheckCircle2,
  MessageSquare,
  Clock3,
  ShieldCheck,
  Users,
  X,
  ArrowRight,
  Sparkles,
} from "lucide-react";

const reviews = [
  {
    id: 1,
    vendor: "Zainab's Fashion Hub",
    service: "Fashion Designer & Tailor",
    rating: 5,
    date: "May 28, 2025",
    image:
      "https://images.unsplash.com/photo-1558618666-fcd25c85cd64?auto=format&fit=crop&w=500&q=90",
    text:
      "Absolutely amazing work! Zainab delivered exactly what I wanted. The fit was perfect and the quality is top-notch. I'll definitely be coming back for more.",
    tags: ["Quality Work", "Professional", "Timely Delivery"],
    verified: true,
  },
  {
    id: 2,
    vendor: "Tolu Events & Decor",
    service: "Event Photographer",
    rating: 4.7,
    date: "May 20, 2025",
    image:
      "https://images.unsplash.com/photo-1488477181946-6428a0291777?auto=format&fit=crop&w=500&q=90",
    text:
      "The event photos were beautiful and captured every special moment. Very professional and easy to work with. Highly recommend!",
    tags: ["Professional", "Creative", "Great Communication"],
    verified: true,
  },
  {
    id: 3,
    vendor: "Emeka's Photography",
    service: "Portrait Photographer",
    rating: 4.9,
    date: "May 15, 2025",
    image:
      "https://images.unsplash.com/photo-1531123897727-8f129e1688ce?auto=format&fit=crop&w=500&q=90",
    text:
      "Amazing shots! The photographer was patient, creative and delivered beyond expectations. The pictures came out beautifully.",
    tags: ["Creative", "Professional", "On Time"],
    verified: true,
  },
  {
    id: 4,
    vendor: "Chinonso's Catering",
    service: "Catering Services",
    rating: 4.8,
    date: "May 10, 2025",
    image:
      "https://images.unsplash.com/photo-1556910103-1c02745aae4d?auto=format&fit=crop&w=500&q=90",
    text:
      "The food was delicious and well presented. Our guests loved it! Great service and very punctual. Would book again.",
    tags: ["Delicious Food", "Punctual", "Excellent Service"],
    verified: true,
  },
  {
    id: 5,
    vendor: "Glory's Interior Decor",
    service: "Interior Decorator",
    rating: 4.6,
    date: "May 6, 2025",
    image:
      "https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?auto=format&fit=crop&w=500&q=90",
    text:
      "Glory transformed our living room completely. The attention to detail was excellent and everything looked beautiful.",
    tags: ["Beautiful Design", "Creative", "Professional"],
    verified: true,
  },
  {
    id: 6,
    vendor: "Yemi's Hair Studio",
    service: "Hair Stylist",
    rating: 4.5,
    date: "April 29, 2025",
    image:
      "https://images.unsplash.com/photo-1522337360788-8b13dee7a37e?auto=format&fit=crop&w=500&q=90",
    text:
      "Very neat work and friendly service. My hairstyle came out exactly how I wanted it.",
    tags: ["Neat Work", "Friendly", "Great Service"],
    verified: true,
  },
];

const ratingBreakdown = [
  { rating: 5, count: 92, percentage: 92 },
  { rating: 4, count: 18, percentage: 18 },
  { rating: 3, count: 8, percentage: 8 },
  { rating: 2, count: 4, percentage: 4 },
  { rating: 1, count: 2, percentage: 2 },
];

const breakdown = [
  { title: "Quality of Service", rating: "4.8", icon: Users },
  { title: "Communication", rating: "4.7", icon: MessageSquare },
  { title: "Timeliness", rating: "4.6", icon: Clock3 },
  { title: "Value for Money", rating: "4.5", icon: ShieldCheck },
];

const CustomerReview = () => {
  const [activeTab, setActiveTab] = useState("All Reviews");
  const [search, setSearch] = useState("");
  const [showFilter, setShowFilter] = useState(false);
  const [filterRating, setFilterRating] = useState("All Ratings");
  const [showWriteReview, setShowWriteReview] = useState(false);
  const [selectedRating, setSelectedRating] = useState(0);
  const [reviewText, setReviewText] = useState("");

  const [reviewsList, setReviewsList] = useState(reviews);

  const filteredReviews = useMemo(() => {
    let result = [...reviewsList];

    if (activeTab === "My Reviews") {
      result = result.slice(0, 2);
    }

    if (activeTab === "Pending") {
      result = [];
    }

    if (search.trim()) {
      const query = search.toLowerCase().trim();

      result = result.filter(
        (review) =>
          review.vendor.toLowerCase().includes(query) ||
          review.service.toLowerCase().includes(query) ||
          review.text.toLowerCase().includes(query) ||
          review.tags.some((tag) =>
            tag.toLowerCase().includes(query)
          )
      );
    }

    if (filterRating !== "All Ratings") {
      const selected = Number(filterRating.split(" ")[0]);

      result = result.filter(
        (review) => review.rating >= selected
      );
    }

    return result;
  }, [activeTab, search, filterRating, reviewsList]);

  // Main styling
  const styles = {
    page: {
      width: "100%",
      minHeight: "100vh",
      padding: "24px",
      boxSizing: "border-box",
      background: "linear-gradient(135deg, #f8fbfe, #f2f7fb)",
      fontFamily:
        "Inter, -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif",
      color: "#102f4f",
      overflowX: "hidden",
    },

    header: {
      marginBottom: 20,
    },

    title: {
      margin: 0,
      fontSize: "clamp(25px, 3vw, 32px)",
      fontWeight: 800,
      letterSpacing: "-1px",
      color: "#092b4d",
    },

    subtitle: {
      margin: "7px 0 0",
      fontSize: 13,
      color: "#5d7893",
      lineHeight: 1.6,
    },

    // TOP SECTION
    // Summary and breakdown are independent columns.
    topLayout: {
      display: "grid",
      gridTemplateColumns:
        "minmax(0, 1.7fr) minmax(260px, 1fr)",
      gap: 16,
      alignItems: "stretch",
      width: "100%",
      minWidth: 0,
    },

    // FIXED SUMMARY CARD
    // Two columns on the first row and a full-width
    // Write Review card on the second row.
    summaryCard: {
      minWidth: 0,
      width: "100%",
      padding: 16,
      borderRadius: 14,
      border: "1px solid #dce8f2",
      background: "#ffffff",
      display: "grid",
      gridTemplateColumns: "minmax(0, 190px) minmax(0, 1fr)",
      gridTemplateRows: "auto auto",
      gap: 14,
      boxSizing: "border-box",
      alignItems: "stretch",
    },

    scoreBox: {
      minWidth: 0,
      minHeight: 155,
      padding: 15,
      boxSizing: "border-box",
      borderRadius: 11,
      background: "linear-gradient(145deg, #fffaf6, #fffdfb)",
      border: "1px solid #f3ebe4",
      display: "flex",
      flexDirection: "column",
      justifyContent: "center",
    },

    score: {
      margin: 0,
      fontSize: 48,
      lineHeight: 1,
      fontWeight: 500,
      color: "#050505",
    },

    stars: {
      display: "flex",
      alignItems: "center",
      gap: 3,
    },

    scoreText: {
      margin: "9px 0 0",
      fontSize: 11,
      color: "#334d66",
    },

    bars: {
      minWidth: 0,
      display: "flex",
      flexDirection: "column",
      justifyContent: "center",
      gap: 11,
      padding: "10px 5px",
    },

    barRow: {
      display: "grid",
      gridTemplateColumns: "29px minmax(0, 1fr) 25px",
      alignItems: "center",
      gap: 8,
      minWidth: 0,
    },

    barLabel: {
      display: "flex",
      alignItems: "center",
      justifyContent: "flex-end",
      gap: 3,
      fontSize: 11,
      color: "#1b3b59",
      fontWeight: 600,
    },

    barBackground: {
      height: 10,
      overflow: "hidden",
      borderRadius: 10,
      background: "#e9f0f6",
    },

    barCount: {
      fontSize: 10,
      color: "#193b5d",
      fontWeight: 600,
    },

    // IMPORTANT OVERLAP FIX:
    // Write review occupies the entire summary card width.
    writeBox: {
      gridColumn: "1 / -1",
      width: "100%",
      minWidth: 0,
      minHeight: 125,
      padding: "18px 20px",
      borderRadius: 11,
      background: "linear-gradient(135deg, #f5f9fd, #edf5fb)",
      display: "flex",
      alignItems: "center",
      justifyContent: "flex-start",
      gap: 16,
      boxSizing: "border-box",
      overflow: "hidden",
    },

    writeIcon: {
      width: 55,
      height: 55,
      flexShrink: 0,
      borderRadius: "50%",
      display: "flex",
      alignItems: "center",
      justifyContent: "center",
      background: "linear-gradient(135deg, #fff0e3, #ffe6d1)",
      color: "#ff6900",
    },

    writeContent: {
      flex: 1,
      minWidth: 0,
    },

    writeTitle: {
      margin: 0,
      fontSize: 15,
      lineHeight: 1.5,
      color: "#153654",
      fontWeight: 750,
    },

    writeDescription: {
      margin: "5px 0 10px",
      fontSize: 11,
      lineHeight: 1.6,
      color: "#67819a",
    },

    orangeButton: {
      display: "inline-flex",
      alignItems: "center",
      justifyContent: "center",
      gap: 7,
      minHeight: 39,
      padding: "0 17px",
      border: "none",
      borderRadius: 9,
      background: "#ff6900",
      color: "#ffffff",
      fontSize: 11,
      fontWeight: 750,
      cursor: "pointer",
      whiteSpace: "nowrap",
      flexShrink: 0,
    },

    // BREAKDOWN
    breakdownCard: {
      minWidth: 0,
      width: "100%",
      padding: 18,
      borderRadius: 13,
      border: "1px solid #dfe9f2",
      background: "#ffffff",
      boxSizing: "border-box",
    },

    cardHeader: {
      display: "flex",
      alignItems: "center",
      justifyContent: "space-between",
      marginBottom: 17,
      gap: 8,
    },

    cardTitle: {
      margin: 0,
      fontSize: 17,
      color: "#163654",
      fontWeight: 750,
    },

    viewAll: {
      border: "none",
      background: "transparent",
      color: "#1264b1",
      fontSize: 10,
      cursor: "pointer",
      fontWeight: 600,
    },

    breakdownRow: {
      display: "grid",
      gridTemplateColumns: "39px minmax(0, 1fr) 29px",
      alignItems: "center",
      gap: 10,
      marginBottom: 12,
      minWidth: 0,
    },

    breakdownIcon: {
      width: 37,
      height: 37,
      borderRadius: "50%",
      display: "flex",
      alignItems: "center",
      justifyContent: "center",
      background: "#f2f7fc",
      color: "#416786",
    },

    breakdownName: {
      marginBottom: 6,
      fontSize: 10,
      color: "#244762",
    },

    breakdownBarBackground: {
      height: 8,
      borderRadius: 10,
      overflow: "hidden",
      background: "#eaf1f7",
    },

    breakdownRating: {
      fontSize: 10,
      color: "#234563",
      fontWeight: 650,
      textAlign: "right",
    },

    // REVIEWS SECTION
    contentLayout: {
      display: "grid",
      gridTemplateColumns: "minmax(0, 1fr) minmax(260px, 300px)",
      gap: 16,
      marginTop: 18,
      alignItems: "start",
      minWidth: 0,
    },

    reviewsPanel: {
      minWidth: 0,
      borderRadius: 13,
      border: "1px solid #dfe9f2",
      background: "#ffffff",
      overflow: "hidden",
    },

    tabsToolbar: {
      minHeight: 65,
      padding: "12px 14px",
      boxSizing: "border-box",
      display: "flex",
      alignItems: "center",
      justifyContent: "space-between",
      gap: 12,
      flexWrap: "wrap",
      borderBottom: "1px solid #edf2f6",
    },

    tabs: {
      display: "flex",
      alignItems: "center",
      gap: 6,
      overflowX: "auto",
      maxWidth: "100%",
    },

    tab: (active) => ({
      flexShrink: 0,
      height: 36,
      padding: "0 14px",
      border: "1px solid",
      borderColor: active ? "#ff6900" : "#dfe9f2",
      borderRadius: 20,
      background: active ? "#ff6900" : "#ffffff",
      color: active ? "#ffffff" : "#3b5c78",
      fontSize: 10,
      fontWeight: active ? 700 : 550,
      cursor: "pointer",
    }),

    searchArea: {
      display: "flex",
      alignItems: "center",
      gap: 8,
      minWidth: 0,
    },

    searchBox: {
      width: 185,
      maxWidth: "100%",
      height: 37,
      display: "flex",
      alignItems: "center",
      gap: 7,
      padding: "0 10px",
      border: "1px solid #dce7f0",
      borderRadius: 8,
      background: "#ffffff",
      boxSizing: "border-box",
      minWidth: 0,
    },

    input: {
      width: "100%",
      minWidth: 0,
      border: "none",
      outline: "none",
      background: "transparent",
      fontSize: 10,
      color: "#264965",
    },

    filterButton: {
      height: 37,
      display: "flex",
      alignItems: "center",
      gap: 6,
      padding: "0 11px",
      border: "1px solid #dce7f0",
      borderRadius: 8,
      background: "#ffffff",
      color: "#264965",
      fontSize: 10,
      fontWeight: 600,
      cursor: "pointer",
    },

    reviewList: {
      padding: 13,
      display: "flex",
      flexDirection: "column",
      gap: 11,
      minWidth: 0,
    },

    reviewCard: {
      display: "grid",
      gridTemplateColumns: "105px minmax(0, 1fr) 20px",
      gap: 13,
      padding: 12,
      border: "1px solid #dce8f1",
      borderRadius: 10,
      background: "#ffffff",
      minWidth: 0,
      boxSizing: "border-box",
    },

    reviewImage: {
      width: "100%",
      height: 105,
      objectFit: "cover",
      borderRadius: 8,
      display: "block",
    },

    reviewContent: {
      minWidth: 0,
    },

    reviewVendor: {
      margin: 0,
      fontSize: 13,
      color: "#103252",
      fontWeight: 750,
      overflowWrap: "anywhere",
    },

    reviewService: {
      margin: "4px 0 7px",
      fontSize: 10,
      color: "#66809a",
    },

    reviewMeta: {
      display: "flex",
      alignItems: "center",
      gap: 8,
      flexWrap: "wrap",
    },

    reviewDate: {
      paddingLeft: 8,
      borderLeft: "1px solid #d8e3eb",
      color: "#66809a",
      fontSize: 9,
    },

    reviewText: {
      margin: "9px 0",
      color: "#607a94",
      fontSize: 10,
      lineHeight: 1.7,
    },

    reviewTags: {
      display: "flex",
      flexWrap: "wrap",
      gap: 6,
    },

    reviewTag: {
      padding: "5px 8px",
      borderRadius: 12,
      background: "#edf5fb",
      color: "#23609a",
      fontSize: 9,
      fontWeight: 550,
    },

    verifiedBadge: {
      display: "inline-flex",
      alignItems: "center",
      gap: 4,
      padding: "5px 7px",
      borderRadius: 12,
      background: "#e5f9ef",
      color: "#16a36a",
      fontSize: 8,
      fontWeight: 700,
      whiteSpace: "nowrap",
    },

    // RECENT REVIEWS
    recentCard: {
      minWidth: 0,
      padding: 15,
      borderRadius: 12,
      border: "1px solid #dfe9f2",
      background: "#ffffff",
      boxSizing: "border-box",
    },

    recentItem: {
      display: "grid",
      gridTemplateColumns: "53px minmax(0, 1fr) 15px",
      alignItems: "center",
      gap: 9,
      padding: "11px 0",
      borderBottom: "1px solid #edf2f6",
      minWidth: 0,
    },

    recentImage: {
      width: 53,
      height: 53,
      objectFit: "cover",
      borderRadius: "50%",
    },

    recentVendor: {
      margin: 0,
      fontSize: 10,
      fontWeight: 750,
      color: "#123453",
      overflowWrap: "anywhere",
    },

    recentService: {
      margin: "4px 0",
      fontSize: 9,
      color: "#6c849b",
    },

    recentMeta: {
      display: "flex",
      alignItems: "center",
      gap: 5,
      fontSize: 9,
      color: "#69829a",
      flexWrap: "wrap",
    },

    recentWrite: {
      marginTop: 14,
      padding: 13,
      borderRadius: 10,
      background: "linear-gradient(135deg, #fff5ec, #fff0e4)",
      display: "flex",
      alignItems: "center",
      gap: 11,
      minWidth: 0,
      boxSizing: "border-box",
    },

    // MODAL
    modalOverlay: {
      position: "fixed",
      inset: 0,
      zIndex: 1000,
      display: "flex",
      alignItems: "center",
      justifyContent: "center",
      padding: 16,
      background: "rgba(5, 26, 45, .55)",
      backdropFilter: "blur(4px)",
    },

    modal: {
      width: "100%",
      maxWidth: 480,
      maxHeight: "90vh",
      overflowY: "auto",
      padding: 22,
      boxSizing: "border-box",
      borderRadius: 15,
      background: "#ffffff",
      boxShadow: "0 25px 70px rgba(0,0,0,.22)",
    },

    modalHeader: {
      display: "flex",
      alignItems: "center",
      justifyContent: "space-between",
      marginBottom: 18,
    },

    modalTitle: {
      margin: 0,
      fontSize: 20,
      color: "#123453",
    },

    closeButton: {
      width: 34,
      height: 34,
      display: "flex",
      alignItems: "center",
      justifyContent: "center",
      border: "none",
      borderRadius: "50%",
      background: "#f1f5f8",
      color: "#4d687f",
      cursor: "pointer",
    },

    ratingSelector: {
      display: "flex",
      justifyContent: "center",
      gap: 8,
      margin: "16px 0",
    },

    textarea: {
      width: "100%",
      minHeight: 120,
      padding: 13,
      boxSizing: "border-box",
      border: "1px solid #dbe6ef",
      borderRadius: 9,
      resize: "vertical",
      outline: "none",
      fontFamily: "inherit",
      fontSize: 12,
      color: "#274963",
    },

    modalActions: {
      display: "flex",
      justifyContent: "flex-end",
      gap: 9,
      marginTop: 14,
    },

    cancelButton: {
      height: 39,
      padding: "0 16px",
      border: "1px solid #dbe6ef",
      borderRadius: 8,
      background: "#ffffff",
      color: "#49677f",
      fontSize: 11,
      fontWeight: 650,
      cursor: "pointer",
    },
  };

  // Star component
  const Stars = ({ rating = 5, size = 14 }) => (
    <div style={styles.stars}>
      {[1, 2, 3, 4, 5].map((number) => (
        <Star
          key={number}
          size={size}
          color={rating >= number ? "#ffad00" : "#cdd8e1"}
          fill={rating >= number ? "#ffad00" : "#cdd8e1"}
        />
      ))}
    </div>
  );

  // Review card
  const ReviewCard = ({ review }) => (
    <motion.article
      layout
      initial={{ opacity: 0, y: 18 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -10 }}
      whileHover={{
        y: -2,
        boxShadow: "0 8px 24px rgba(16,49,77,.07)",
      }}
      transition={{ duration: 0.3 }}
      style={styles.reviewCard}
    >
      <img
        src={review.image}
        alt={review.vendor}
        style={styles.reviewImage}
        loading="lazy"
      />

      <div style={styles.reviewContent}>
        <h3 style={styles.reviewVendor}>{review.vendor}</h3>

        <p style={styles.reviewService}>{review.service}</p>

        <div style={styles.reviewMeta}>
          <Stars rating={review.rating} size={11} />

          <span style={{ color: "#244661", fontSize: 10, fontWeight: 650 }}>
            {review.rating}
          </span>

          <span style={styles.reviewDate}>{review.date}</span>
        </div>

        <p style={styles.reviewText}>{review.text}</p>

        <div style={styles.reviewTags}>
          {review.tags.map((tag) => (
            <span key={tag} style={styles.reviewTag}>
              {tag}
            </span>
          ))}
        </div>
      </div>

      <div
        style={{
          display: "flex",
          flexDirection: "column",
          alignItems: "flex-end",
          gap: 8,
        }}
      >
        {review.verified && (
          <span style={styles.verifiedBadge}>
            <CheckCircle2 size={10} />
            Verified
          </span>
        )}

        <button
          type="button"
          aria-label={`More options for ${review.vendor}`}
          style={{
            border: "none",
            background: "transparent",
            color: "#1d496d",
            cursor: "pointer",
          }}
        >
          <MoreVertical size={17} />
        </button>
      </div>
    </motion.article>
  );

  // Submit review
  const handleSubmit = () => {
    if (selectedRating === 0 || !reviewText.trim()) return;

    const newReview = {
      id: Date.now(),
      vendor: "Your New Review",
      service: "Customer Review",
      rating: selectedRating,
      date: new Date().toLocaleDateString("en-US", {
        month: "short",
        day: "numeric",
        year: "numeric",
      }),
      image:
        "https://images.unsplash.com/photo-1531123897727-8f129e1688ce?auto=format&fit=crop&w=500&q=90",
      text: reviewText.trim(),
      tags: ["New Review"],
      verified: false,
    };

    setReviewsList((previous) => [newReview, ...previous]);
    setReviewText("");
    setSelectedRating(0);
    setShowWriteReview(false);
    setActiveTab("All Reviews");
  };

  return (
    <>
      <style>{`
        * {
          box-sizing: border-box;
        }

        .customer-review-page {
          width: 100%;
          min-width: 0;
        }

        .customer-review-page button {
          font-family: inherit;
        }

        .customer-review-page button:focus-visible,
        .customer-review-page input:focus-visible,
        .customer-review-page textarea:focus-visible {
          outline: 2px solid #ff6900;
          outline-offset: 3px;
        }

        @media (max-width: 1100px) {
          .review-top-layout {
            grid-template-columns: minmax(0, 1fr) !important;
          }

          .review-content-layout {
            grid-template-columns: minmax(0, 1fr) !important;
          }
        }

        @media (max-width: 700px) {
          .customer-review-page {
            padding: 16px !important;
          }

          .review-summary-card {
            grid-template-columns: minmax(0, 1fr) !important;
          }

          .review-summary-card .review-write-box {
            grid-column: 1 !important;
          }

          .review-summary-card .review-score-box {
            min-height: 135px !important;
          }

          .review-write-box {
            padding: 15px !important;
            gap: 12px !important;
            align-items: flex-start !important;
            flex-wrap: wrap;
          }

          .review-write-box .review-write-content {
            flex: 1 1 180px !important;
          }

          .review-tabs-toolbar {
            align-items: flex-start !important;
            flex-direction: column !important;
          }

          .review-search-area {
            width: 100%;
          }

          .review-search-area .review-search-box {
            flex: 1;
            width: auto !important;
          }

          .review-card-item {
            grid-template-columns: minmax(0, 1fr) !important;
          }

          .review-card-item .review-card-image {
            width: 100% !important;
            height: 180px !important;
          }

          .review-card-item .review-card-actions {
            flex-direction: row !important;
            align-items: center !important;
            justify-content: space-between !important;
          }
        }

        @media (prefers-reduced-motion: reduce) {
          *,
          *::before,
          *::after {
            animation-duration: 0.01ms !important;
            transition-duration: 0.01ms !important;
          }
        }
      `}</style>

      <motion.main
        className="customer-review-page"
        style={styles.page}
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.45 }}
      >
        {/* HEADER */}
        <motion.header
          style={styles.header}
          initial={{ opacity: 0, y: -15 }}
          animate={{ opacity: 1, y: 0 }}
        >
          <h1 style={styles.title}>Vendor Reviews</h1>

          <p style={styles.subtitle}>
            Share your experience and help others find the best local artisans.
          </p>
        </motion.header>

        {/* TOP SECTION */}
        <div className="review-top-layout" style={styles.topLayout}>

          {/* RATING SUMMARY */}
          <motion.section
            className="review-summary-card"
            style={styles.summaryCard}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
          >
            {/* SCORE */}
            <div
              className="review-score-box"
              style={styles.scoreBox}
            >
              <h2 style={styles.score}>4.8</h2>

              <div style={{ marginTop: 10 }}>
                <Stars rating={4.8} size={23} />
              </div>

              <p style={styles.scoreText}>
                Based on 124 reviews
              </p>
            </div>

            {/* RATING BARS */}
            <div style={styles.bars}>
              {ratingBreakdown.map((item) => (
                <div key={item.rating} style={styles.barRow}>
                  <span style={styles.barLabel}>
                    {item.rating}
                    <Star
                      size={11}
                      fill="#ffad00"
                      color="#ffad00"
                    />
                  </span>

                  <div style={styles.barBackground}>
                    <motion.div
                      initial={{ width: 0 }}
                      animate={{ width: `${item.percentage}%` }}
                      transition={{
                        duration: 0.8,
                        delay: item.rating * 0.08,
                      }}
                      style={{
                        height: "100%",
                        borderRadius: 10,
                        background: "#ff6900",
                      }}
                    />
                  </div>

                  <span style={styles.barCount}>
                    {item.count}
                  </span>
                </div>
              ))}
            </div>

            {/* FULL WIDTH WRITE REVIEW CARD */}
            <div
              className="review-write-box"
              style={styles.writeBox}
            >
              <div style={styles.writeIcon}>
                <Star size={27} fill="#ff6900" />
              </div>

              <div
                className="review-write-content"
                style={styles.writeContent}
              >
                <h3 style={styles.writeTitle}>
                  Your feedback helps small businesses grow!
                </h3>

                <p style={styles.writeDescription}>
                  Take a moment to share your experience and help
                  other customers find trusted local artisans.
                </p>
              </div>

              <motion.button
                type="button"
                style={styles.orangeButton}
                onClick={() => setShowWriteReview(true)}
                whileHover={{
                  scale: 1.04,
                  boxShadow: "0 8px 20px rgba(255,105,0,.22)",
                }}
                whileTap={{ scale: 0.96 }}
              >
                Write a Review
                <ArrowRight size={14} />
              </motion.button>
            </div>
          </motion.section>

          {/* REVIEW BREAKDOWN */}
          <motion.section
            style={styles.breakdownCard}
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.5 }}
          >
            <div style={styles.cardHeader}>
              <h2 style={styles.cardTitle}>
                Review Breakdown
              </h2>

              <button
                type="button"
                style={styles.viewAll}
                onClick={() => {
                  setActiveTab("All Reviews");
                  setFilterRating("All Ratings");
                  setSearch("");
                }}
              >
                View All
              </button>
            </div>

            {breakdown.map((item) => {
              const Icon = item.icon;

              return (
                <div
                  key={item.title}
                  style={styles.breakdownRow}
                >
                  <div style={styles.breakdownIcon}>
                    <Icon size={18} />
                  </div>

                  <div style={{ minWidth: 0 }}>
                    <div style={styles.breakdownName}>
                      {item.title}
                    </div>

                    <div style={styles.breakdownBarBackground}>
                      <motion.div
                        initial={{ width: 0 }}
                        animate={{
                          width: `${Number(item.rating) * 20}%`,
                        }}
                        transition={{ duration: 0.8 }}
                        style={{
                          height: "100%",
                          borderRadius: 10,
                          background: "#ff6900",
                        }}
                      />
                    </div>
                  </div>

                  <span style={styles.breakdownRating}>
                    {item.rating}
                  </span>
                </div>
              );
            })}
          </motion.section>
        </div>

        {/* REVIEWS AND RECENT REVIEWS */}
        <div
          className="review-content-layout"
          style={styles.contentLayout}
        >
          {/* REVIEWS PANEL */}
          <section style={styles.reviewsPanel}>

            {/* TOOLBAR */}
            <div
              className="review-tabs-toolbar"
              style={styles.tabsToolbar}
            >
              <div style={styles.tabs}>
                {[
                  "All Reviews",
                  "My Reviews",
                  "Pending",
                ].map((tab) => {
                  const active = activeTab === tab;

                  return (
                    <motion.button
                      type="button"
                      key={tab}
                      style={styles.tab(active)}
                      onClick={() => setActiveTab(tab)}
                      whileTap={{ scale: 0.95 }}
                    >
                      {tab}
                      {tab === "All Reviews" && " (124)"}
                      {tab === "My Reviews" && " (6)"}
                      {tab === "Pending" && " (2)"}
                    </motion.button>
                  );
                })}
              </div>

              <div
                className="review-search-area"
                style={styles.searchArea}
              >
                <div
                  className="review-search-box"
                  style={styles.searchBox}
                >
                  <Search size={15} color="#6d879e" />

                  <input
                    value={search}
                    onChange={(event) => setSearch(event.target.value)}
                    placeholder="Search vendors..."
                    style={styles.input}
                  />
                </div>

                <motion.button
                  type="button"
                  style={styles.filterButton}
                  onClick={() => setShowFilter((previous) => !previous)}
                  whileTap={{ scale: 0.95 }}
                >
                  <SlidersHorizontal size={14} />
                  Filter
                </motion.button>
              </div>
            </div>

            {/* FILTER */}
            <AnimatePresence>
              {showFilter && (
                <motion.div
                  initial={{ height: 0, opacity: 0 }}
                  animate={{ height: "auto", opacity: 1 }}
                  exit={{ height: 0, opacity: 0 }}
                  style={{
                    overflow: "hidden",
                    borderBottom: "1px solid #edf2f6",
                  }}
                >
                  <div
                    style={{
                      padding: "12px 14px",
                      display: "flex",
                      alignItems: "center",
                      gap: 8,
                      flexWrap: "wrap",
                    }}
                  >
                    {[
                      "All Ratings",
                      "5 and above",
                      "4 and above",
                      "3 and above",
                    ].map((filter) => (
                      <button
                        type="button"
                        key={filter}
                        onClick={() => setFilterRating(filter)}
                        style={{
                          padding: "8px 12px",
                          border: "1px solid",
                          borderColor:
                            filterRating === filter
                              ? "#ff6900"
                              : "#dce7f0",
                          borderRadius: 18,
                          background:
                            filterRating === filter
                              ? "#fff1e8"
                              : "#ffffff",
                          color:
                            filterRating === filter
                              ? "#ff6900"
                              : "#49677f",
                          fontSize: 10,
                          cursor: "pointer",
                        }}
                      >
                        {filter}
                      </button>
                    ))}
                  </div>
                </motion.div>
              )}
            </AnimatePresence>

            {/* REVIEW LIST */}
            <motion.div style={styles.reviewList} layout>
              <AnimatePresence mode="popLayout">
                {filteredReviews.length > 0 ? (
                  filteredReviews.map((review) => (
                    <div
                      className="review-card-item"
                      key={review.id}
                    >
                      <ReviewCard review={review} />
                    </div>
                  ))
                ) : (
                  <motion.div
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    style={{
                      padding: 45,
                      textAlign: "center",
                    }}
                  >
                    <MessageSquare
                      size={40}
                      color="#afc0cf"
                    />

                    <h3
                      style={{
                        margin: "10px 0 4px",
                        fontSize: 16,
                        color: "#294963",
                      }}
                    >
                      No reviews found
                    </h3>

                    <p
                      style={{
                        margin: 0,
                        fontSize: 11,
                        color: "#758da3",
                      }}
                    >
                      Try another search or filter.
                    </p>
                  </motion.div>
                )}
              </AnimatePresence>
            </motion.div>
          </section>

          {/* RECENT REVIEWS */}
          <section style={styles.recentCard}>
            <div style={styles.cardHeader}>
              <h2 style={styles.cardTitle}>
                Recent Reviews
              </h2>
            </div>

            {reviewsList.slice(0, 4).map((review) => (
              <motion.div
                key={review.id}
                style={styles.recentItem}
                whileHover={{ x: 3 }}
              >
                <img
                  src={review.image}
                  alt={review.vendor}
                  style={styles.recentImage}
                  loading="lazy"
                />

                <div style={{ minWidth: 0 }}>
                  <h3 style={styles.recentVendor}>
                    {review.vendor}
                  </h3>

                  <p style={styles.recentService}>
                    {review.service}
                  </p>

                  <div style={styles.recentMeta}>
                    <Star
                      size={11}
                      fill="#ffad00"
                      color="#ffad00"
                    />

                    <strong style={{ color: "#284964" }}>
                      {review.rating}
                    </strong>

                    <span>•</span>
                    <span>{review.date}</span>
                  </div>
                </div>

                <ChevronRight
                  size={16}
                  color="#7290a9"
                />
              </motion.div>
            ))}

            {/* WRITE REVIEW CARD */}
            <div style={styles.recentWrite}>
              <div style={styles.writeIcon}>
                <MessageSquare size={23} />
              </div>

              <div style={{ minWidth: 0, flex: 1 }}>
                <div
                  style={{
                    display: "inline-flex",
                    alignItems: "center",
                    gap: 5,
                    padding: "5px 8px",
                    marginBottom: 7,
                    borderRadius: 10,
                    background: "#ffe5d3",
                    color: "#ff6900",
                    fontSize: 9,
                    fontWeight: 700,
                  }}
                >
                  <Sparkles size={11} />
                  Loved your experience?
                </div>

                <p
                  style={{
                    margin: "0 0 10px",
                    fontSize: 10,
                    lineHeight: 1.6,
                    color: "#536d84",
                  }}
                >
                  Leave a review and help others make the right choice.
                </p>

                <motion.button
                  type="button"
                  style={styles.orangeButton}
                  onClick={() => setShowWriteReview(true)}
                  whileHover={{ scale: 1.03 }}
                  whileTap={{ scale: 0.96 }}
                >
                  Write a Review
                  <ArrowRight size={13} />
                </motion.button>
              </div>
            </div>
          </section>
        </div>
      </motion.main>

      {/* WRITE REVIEW MODAL */}
      <AnimatePresence>
        {showWriteReview && (
          <motion.div
            style={styles.modalOverlay}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setShowWriteReview(false)}
          >
            <motion.div
              style={styles.modal}
              initial={{ opacity: 0, scale: 0.92, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.92, y: 20 }}
              transition={{ type: "spring", damping: 22 }}
              onClick={(event) => event.stopPropagation()}
            >
              <div style={styles.modalHeader}>
                <div>
                  <h2 style={styles.modalTitle}>
                    Write a Review
                  </h2>

                  <p
                    style={{
                      margin: "5px 0 0",
                      fontSize: 11,
                      color: "#71889e",
                    }}
                  >
                    Share your experience with the community.
                  </p>
                </div>

                <button
                  type="button"
                  aria-label="Close review modal"
                  style={styles.closeButton}
                  onClick={() => setShowWriteReview(false)}
                >
                  <X size={18} />
                </button>
              </div>

              <div style={{ textAlign: "center" }}>
                <p
                  style={{
                    margin: 0,
                    fontSize: 12,
                    color: "#48657d",
                    fontWeight: 600,
                  }}
                >
                  How would you rate your experience?
                </p>

                <div style={styles.ratingSelector}>
                  {[1, 2, 3, 4, 5].map((number) => (
                    <motion.button
                      type="button"
                      key={number}
                      aria-label={`Rate ${number} stars`}
                      style={{
                        border: "none",
                        background: "transparent",
                        color:
                          selectedRating >= number
                            ? "#ffad00"
                            : "#c7d3dd",
                        cursor: "pointer",
                        padding: 3,
                      }}
                      onClick={() => setSelectedRating(number)}
                      whileHover={{ scale: 1.15 }}
                      whileTap={{ scale: 0.9 }}
                    >
                      <Star
                        size={29}
                        fill={
                          selectedRating >= number
                            ? "#ffad00"
                            : "none"
                        }
                      />
                    </motion.button>
                  ))}
                </div>
              </div>

              <textarea
                value={reviewText}
                onChange={(event) => setReviewText(event.target.value)}
                placeholder="Tell us about your experience..."
                style={styles.textarea}
              />

              {selectedRating === 0 && reviewText.trim() && (
                <p
                  style={{
                    margin: "7px 0 0",
                    color: "#d95d00",
                    fontSize: 10,
                  }}
                >
                  Please select a rating.
                </p>
              )}

              <div style={styles.modalActions}>
                <button
                  type="button"
                  style={styles.cancelButton}
                  onClick={() => setShowWriteReview(false)}
                >
                  Cancel
                </button>

                <motion.button
                  type="button"
                  style={{
                    ...styles.orangeButton,
                    opacity:
                      selectedRating === 0 || !reviewText.trim()
                        ? 0.55
                        : 1,
                    cursor:
                      selectedRating === 0 || !reviewText.trim()
                        ? "not-allowed"
                        : "pointer",
                  }}
                  disabled={
                    selectedRating === 0 || !reviewText.trim()
                  }
                  whileTap={{ scale: 0.96 }}
                  onClick={handleSubmit}
                >
                  Submit Review
                  <ArrowRight size={14} />
                </motion.button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
};

export default CustomerReview;
