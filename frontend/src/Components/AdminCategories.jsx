
import  { useState, useMemo } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  LayoutGrid,
  TrendingUp,
  CheckCircle2,
  Eye,
  Plus,
  Search,
  Download,
  ChevronDown,
  MoreVertical,
  Pencil,
  Trash2,
  X,
  Package,
  Activity,
} from "lucide-react";

const initialCategories = [
  {
    id: 1,
    name: "Fashion Designers",
    services: 2450,
    status: "Active",
    date: "May 10, 2025",
    image:
      "https://images.unsplash.com/photo-1539109136881-3be0616acf4b?w=500",
    icon: "👗",
    percentage: 38,
  },
  {
    id: 2,
    name: "Caterers",
    services: 1890,
    status: "Active",
    date: "May 10, 2025",
    image:
      "https://images.unsplash.com/photo-1546069901-ba9599a7e63c?w=500",
    icon: "🍲",
    percentage: 28,
  },
  {
    id: 3,
    name: "Photographers",
    services: 1720,
    status: "Active",
    date: "May 9, 2025",
    image:
      "https://images.unsplash.com/photo-1516035069371-29a1b244cc32?w=500",
    icon: "📷",
    percentage: 20,
  },
  {
    id: 4,
    name: "Decorators",
    services: 1430,
    status: "Active",
    date: "May 8, 2025",
    image:
      "https://images.unsplash.com/photo-1490750967868-88aa4486c946?w=500",
    icon: "💐",
    percentage: 8,
  },
  {
    id: 5,
    name: "Makeup Artists",
    services: 980,
    status: "Active",
    date: "May 7, 2025",
    image:
      "https://images.unsplash.com/photo-1522335789203-aabd1fc54bc9?w=500",
    icon: "💄",
    percentage: 4,
  },
  {
    id: 6,
    name: "Tailors",
    services: 1120,
    status: "Active",
    date: "May 6, 2025",
    image:
      "https://images.unsplash.com/photo-1598033129183-c4f50c736f10?w=500",
    icon: "✂️",
    percentage: 2,
  },
];

const colors = {
  orange: "#ff7900",
  orangeLight: "#fff0e2",
  navy: "#092d57",
  navyLight: "#164b79",
  green: "#0ba64b",
  text: "#102c50",
  muted: "#718096",
  border: "#edf0f4",
  background: "#fff9f4",
};

const fadeUp = {
  hidden: { opacity: 0, y: 22 },
  visible: { opacity: 1, y: 0 },
};

const containerVariants = {
  hidden: {},
  visible: {
    transition: { staggerChildren: 0.09 },
  },
};

function AdminCategories() {
  const [categories, setCategories] = useState(initialCategories);
  const [search, setSearch] = useState("");
  const [filter, setFilter] = useState("All");
  const [showModal, setShowModal] = useState(false);
  const [selectedCategory, setSelectedCategory] = useState(null);
  const [menuId, setMenuId] = useState(null);

  const [formData, setFormData] = useState({
    name: "",
    services: "",
    image: "",
  });

  // Filter categories
  const filteredCategories = useMemo(() => {
    return categories.filter((category) => {
      const matchesSearch = category.name
        .toLowerCase()
        .includes(search.toLowerCase());

      const matchesFilter =
        filter === "All" || category.status === filter;

      return matchesSearch && matchesFilter;
    });
  }, [categories, search, filter]);

  // Statistics
  const totalCategories = categories.length;
  const activeCategories = categories.filter(
    (item) => item.status === "Active"
  ).length;

  const totalServices = categories.reduce(
    (total, item) => total + Number(item.services),
    0
  );

  // Add or edit category
  const handleSubmit = (e) => {
    e.preventDefault();

    if (!formData.name.trim()) return;

    if (selectedCategory) {
      setCategories((previous) =>
        previous.map((category) =>
          category.id === selectedCategory.id
            ? {
                ...category,
                name: formData.name,
                services: Number(formData.services) || 0,
                image: formData.image || category.image,
              }
            : category
        )
      );
    } else {
      setCategories((previous) => {
        const newCategory = {
        id: previous.reduce((maxId, category) => Math.max(maxId, category.id), 0) + 1,
        name: formData.name,
        services: Number(formData.services) || 0,
        status: "Active",
        date: new Date().toLocaleDateString("en-US", {
          month: "short",
          day: "numeric",
          year: "numeric",
        }),
        image:
          formData.image ||
          "https://images.unsplash.com/photo-1490481651871-ab68de25d43d?w=500",
        icon: "✨",
        percentage: 0,
        };
        return [...previous, newCategory];
      });
    }

    closeModal();
  };

  const openEdit = (category) => {
    setSelectedCategory(category);
    setFormData({
      name: category.name,
      services: String(category.services),
      image: category.image,
    });
    setShowModal(true);
    setMenuId(null);
  };

  const closeModal = () => {
    setShowModal(false);
    setSelectedCategory(null);
    setFormData({ name: "", services: "", image: "" });
  };

  const deleteCategory = (id) => {
    const confirmed = window.confirm(
      "Are you sure you want to delete this category?"
    );

    if (confirmed) {
      setCategories((previous) =>
        previous.filter((item) => item.id !== id)
      );
    }

    setMenuId(null);
  };

  const toggleStatus = (id) => {
    setCategories((previous) =>
      previous.map((item) =>
        item.id === id
          ? {
              ...item,
              status:
                item.status === "Active" ? "Inactive" : "Active",
            }
          : item
      )
    );

    setMenuId(null);
  };

  // Export categories to CSV
  const exportCSV = () => {
    const headers = [
      "Category Name",
      "Total Services",
      "Status",
      "Created At",
    ];

    const rows = filteredCategories.map((item) => [
      item.name,
      item.services,
      item.status,
      item.date,
    ]);

    const csvContent = [
      headers.join(","),
      ...rows.map((row) => row.map((value) => `"${value}"`).join(",")),
    ].join("\n");

    const blob = new Blob([csvContent], {
      type: "text/csv;charset=utf-8;",
    });

    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");

    link.href = url;
    link.download = "craftinet-categories.csv";
    link.click();

    URL.revokeObjectURL(url);
  };

  const stats = [
    {
      title: "Total Categories",
      value: totalCategories,
      change: "+8.3%",
      icon: LayoutGrid,
      color: colors.orange,
    },
    {
      title: "Active Categories",
      value: activeCategories,
      change: "+10.0%",
      icon: Package,
      color: colors.navy,
    },
    {
      title: "Popular Categories",
      value: categories.filter((item) => item.percentage >= 15).length,
      change: "+14.7%",
      icon: CheckCircle2,
      color: colors.orange,
    },
    {
      title: "Total Services",
      value: `${(totalServices / 1000).toFixed(1)}K`,
      change: "+20.1%",
      icon: Eye,
      color: colors.navy,
    },
  ];

  return (
    <div className="admin-categories">

      <style>{`
        * {
          box-sizing: border-box;
        }

        .admin-categories {
          width: 100%;
          min-height: 100vh;
          padding: 24px;
          background: #fff9f4;
          color: ${colors.text};
          font-family: Inter, Arial, sans-serif;
          overflow-x: hidden;
        }

        .categories-header {
          display: flex;
          justify-content: space-between;
          align-items: center;
          gap: 15px;
          margin-bottom: 22px;
        }

        .categories-header h1 {
          font-size: 30px;
          margin: 5px 0;
          font-weight: 800;
          color: ${colors.navy};
        }

        .categories-header p {
          margin: 0;
          color: #46617e;
          font-size: 15px;
        }

        .eyebrow {
          color: ${colors.orange};
          font-size: 12px;
          font-weight: 800;
          letter-spacing: .5px;
        }

        .stats-grid {
          display: grid;
          grid-template-columns: repeat(4, minmax(0, 1fr));
          gap: 14px;
          margin-bottom: 20px;
        }

        .stat-card {
          min-width: 0;
          padding: 17px;
          display: flex;
          align-items: center;
          gap: 15px;
          overflow: hidden;
          transition: transform .25s, box-shadow .25s;
        }

        .stat-card:hover {
          transform: translateY(-5px);
          box-shadow: 0 10px 25px rgba(30, 48, 70, .08);
        }

        .stat-icon {
          width: 62px;
          height: 62px;
          flex-shrink: 0;
          border-radius: 50%;
          display: flex;
          justify-content: center;
          align-items: center;
          color: white;
        }

        .stat-card h4 {
          margin: 0 0 6px;
          font-size: 13px;
          font-weight: 600;
        }

        .stat-card h2 {
          margin: 0 0 5px;
          font-size: 25px;
          font-weight: 800;
          color: ${colors.navy};
        }

        .stat-card small {
          color: ${colors.green};
          font-weight: 700;
        }

        .section-card {
          background: white;
          border: 1px solid #f3e9e1;
          border-radius: 18px;
          box-shadow: 0 4px 15px rgba(30, 48, 70, .035);
          overflow: visible;
        }

        .section-heading {
          padding: 16px 19px;
          display: flex;
          align-items: center;
          justify-content: space-between;
          gap: 12px;
          border-bottom: 1px solid ${colors.border};
        }

        .section-title {
          display: flex;
          align-items: center;
          gap: 10px;
          color: ${colors.navy};
          font-size: 17px;
          font-weight: 800;
          margin: 0;
        }

        .section-title svg {
          color: ${colors.orange};
        }

        .primary-btn {
          border: none;
          background: ${colors.orange};
          color: white;
          border-radius: 12px;
          padding: 11px 17px;
          font-size: 13px;
          font-weight: 700;
          cursor: pointer;
          display: inline-flex;
          align-items: center;
          justify-content: center;
          gap: 8px;
          transition: .25s;
        }

        .primary-btn:hover {
          background: #e96800;
          transform: translateY(-2px);
        }

        .category-grid {
          display: grid;
          grid-template-columns: repeat(6, minmax(0, 1fr));
          gap: 10px;
          padding: 14px;
        }

        .category-card {
          min-width: 0;
          border: 1px solid #f0e8e2;
          border-radius: 16px;
          padding: 11px;
          background: #fff;
          position: relative;
          transition: .25s;
        }

        .category-card:hover {
          transform: translateY(-5px);
          box-shadow: 0 9px 24px rgba(30, 48, 70, .09);
          border-color: #ffd2ac;
        }

        .category-image {
          width: 100%;
          height: 95px;
          object-fit: cover;
          border-radius: 11px;
          background: #f5f5f5;
        }

        .category-card h3 {
          font-size: 14px;
          margin: 11px 0 5px;
          color: ${colors.navy};
          white-space: nowrap;
          overflow: hidden;
          text-overflow: ellipsis;
        }

        .category-card p {
          font-size: 13px;
          color: #627a9a;
          margin: 0 0 10px;
        }

        .category-bottom {
          display: flex;
          justify-content: space-between;
          align-items: center;
          gap: 5px;
        }

        .status {
          display: inline-flex;
          align-items: center;
          gap: 6px;
          border-radius: 20px;
          padding: 6px 10px;
          font-size: 12px;
          font-weight: 700;
          white-space: nowrap;
        }

        .status.active {
          background: #e1f8e9;
          color: #078c3a;
        }

        .status.inactive {
          background: #fff0e3;
          color: #e56b00;
        }

        .status-dot {
          width: 7px;
          height: 7px;
          background: currentColor;
          border-radius: 50%;
        }

        .table-layout {
          display: grid;
          grid-template-columns: minmax(0, 2.1fr) minmax(280px, .9fr);
          gap: 15px;
          margin-top: 18px;
          align-items: stretch;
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
          background: #fff;
          border: 1px solid #e8e9ec;
          border-radius: 25px;
          padding: 9px 12px;
          min-width: 175px;
        }

        .search-box input {
          border: none;
          outline: none;
          width: 100%;
          min-width: 0;
          font-size: 12px;
          color: ${colors.navy};
          background: transparent;
        }

        .tool-btn {
          border: 1px solid #e9e9ed;
          border-radius: 25px;
          background: white;
          padding: 9px 12px;
          display: flex;
          align-items: center;
          gap: 7px;
          color: ${colors.navy};
          font-size: 12px;
          font-weight: 700;
          cursor: pointer;
          white-space: nowrap;
        }

        .tool-btn:hover {
          background: #fff5ed;
          border-color: #ffd2ac;
        }

        .table-wrapper {
          width: 100%;
          overflow-x: auto;
        }

        .category-table {
          width: 100%;
          border-collapse: collapse;
          min-width: 650px;
        }

        .category-table th {
          background: #fafafa;
          color: #183654;
          font-size: 12px;
          font-weight: 800;
          padding: 12px 14px;
          text-align: left;
          white-space: nowrap;
        }

        .category-table td {
          padding: 10px 14px;
          border-top: 1px solid #f0f1f3;
          font-size: 13px;
          font-weight: 600;
          white-space: nowrap;
        }

        .category-table tbody tr {
          transition: background .2s;
        }

        .category-table tbody tr:hover {
          background: #fff9f4;
        }

        .table-icon {
          font-size: 21px;
        }

        .action-wrap {
          position: relative;
          display: inline-block;
        }

        .icon-btn {
          background: transparent;
          border: none;
          color: ${colors.navy};
          cursor: pointer;
          padding: 5px;
          display: inline-flex;
          border-radius: 7px;
        }

        .icon-btn:hover {
          background: #fff0e2;
          color: ${colors.orange};
        }

        .dropdown-menu {
          position: absolute;
          right: 0;
          top: 30px;
          z-index: 10;
          width: 145px;
          background: white;
          border: 1px solid #eee;
          border-radius: 10px;
          box-shadow: 0 8px 25px rgba(0,0,0,.12);
          padding: 6px;
        }

        .dropdown-menu button {
          width: 100%;
          display: flex;
          gap: 8px;
          align-items: center;
          padding: 10px;
          border: none;
          background: transparent;
          color: ${colors.navy};
          font-size: 12px;
          border-radius: 7px;
          cursor: pointer;
          text-align: left;
        }

        .dropdown-menu button:hover {
          background: #fff3e9;
        }

        .dropdown-menu .delete-option {
          color: #e53935;
        }

        .insights-content {
          padding: 24px 16px;
        }

        .donut-area {
          display: flex;
          align-items: center;
          justify-content: center;
          gap: 22px;
          flex-wrap: wrap;
        }

        .donut {
          width: 190px;
          height: 190px;
          border-radius: 50%;
          position: relative;
          display: flex;
          align-items: center;
          justify-content: center;
          flex-shrink: 0;
        }

        .donut::before {
          content: "";
          position: absolute;
          width: 110px;
          height: 110px;
          border-radius: 50%;
          background: white;
        }

        .donut-center {
          position: absolute;
          text-align: center;
          z-index: 1;
        }

        .donut-center h2 {
          font-size: 25px;
          margin: 0 0 4px;
          color: ${colors.navy};
        }

        .donut-center p {
          font-size: 13px;
          font-weight: 700;
          margin: 0;
        }

        .legend {
          flex: 1;
          min-width: 130px;
          display: flex;
          flex-direction: column;
          gap: 17px;
        }

        .legend-item {
          display: flex;
          justify-content: space-between;
          align-items: center;
          gap: 8px;
          font-size: 12px;
          color: ${colors.navy};
        }

        .legend-name {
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

        .empty-state {
          text-align: center;
          padding: 35px 15px;
          color: ${colors.muted};
        }

        .modal-overlay {
          position: fixed;
          inset: 0;
          z-index: 1000;
          background: rgba(5, 22, 43, .5);
          display: flex;
          justify-content: center;
          align-items: center;
          padding: 15px;
          backdrop-filter: blur(4px);
        }

        .modal-box {
          width: 100%;
          max-width: 450px;
          background: white;
          padding: 25px;
          border-radius: 20px;
          box-shadow: 0 20px 70px rgba(0,0,0,.2);
        }

        .modal-header {
          display: flex;
          justify-content: space-between;
          align-items: center;
          margin-bottom: 22px;
        }

        .modal-header h2 {
          font-size: 20px;
          color: ${colors.navy};
          margin: 0;
        }

        .form-group {
          margin-bottom: 16px;
        }

        .form-group label {
          display: block;
          font-size: 13px;
          font-weight: 700;
          color: ${colors.navy};
          margin-bottom: 8px;
        }

        .form-group input {
          width: 100%;
          border: 1px solid #e2e7ee;
          border-radius: 10px;
          padding: 12px;
          outline: none;
          font-size: 13px;
        }

        .form-group input:focus {
          border-color: ${colors.orange};
          box-shadow: 0 0 0 3px rgba(255,121,0,.1);
        }

        .modal-actions {
          display: flex;
          gap: 10px;
          margin-top: 22px;
        }

        .secondary-btn {
          flex: 1;
          padding: 12px;
          background: #f1f3f6;
          border: none;
          border-radius: 10px;
          font-weight: 700;
          color: ${colors.navy};
          cursor: pointer;
        }

        .modal-actions .primary-btn {
          flex: 1;
        }

        @media(max-width: 1200px) {
          .category-grid {
            grid-template-columns: repeat(3, minmax(0, 1fr));
          }

          .table-layout {
            grid-template-columns: 1fr;
          }
        }

        @media(max-width: 900px) {
          .stats-grid {
            grid-template-columns: repeat(2, minmax(0, 1fr));
          }
        }

        @media(max-width: 600px) {
          .admin-categories {
            padding: 14px;
          }

          .categories-header {
            align-items: flex-start;
          }

          .categories-header h1 {
            font-size: 23px;
          }

          .categories-header p {
            font-size: 12px;
          }

          .stats-grid {
            grid-template-columns: 1fr 1fr;
            gap: 9px;
          }

          .stat-card {
            padding: 12px;
            gap: 9px;
          }

          .stat-icon {
            width: 40px;
            height: 40px;
          }

          .stat-icon svg {
            width: 20px;
          }

          .stat-card h4 {
            font-size: 11px;
          }

          .stat-card h2 {
            font-size: 19px;
          }

          .stat-card small {
            font-size: 10px;
          }

          .category-grid {
            grid-template-columns: repeat(2, minmax(0, 1fr));
            padding: 9px;
            gap: 8px;
          }

          .category-image {
            height: 85px;
          }

          .section-heading {
            flex-wrap: wrap;
            padding: 13px;
          }

          .section-title {
            font-size: 15px;
          }

          .table-tools {
            width: 100%;
            flex-wrap: wrap;
          }

          .search-box {
            flex: 1;
            min-width: 100%;
          }

          .tool-btn {
            flex: 1;
            justify-content: center;
          }

          .donut-area {
            gap: 18px;
          }

          .donut {
            width: 165px;
            height: 165px;
          }

          .donut::before {
            width: 95px;
            height: 95px;
          }
        }

        @media(max-width: 380px) {
          .category-grid {
            grid-template-columns: 1fr 1fr;
          }

          .stat-card {
            flex-direction: column;
            align-items: flex-start;
          }
        }
      `}</style>

      {/* PAGE HEADER */}
      <motion.div
        className="categories-header"
        initial="hidden"
        animate="visible"
        variants={fadeUp}
        transition={{ duration: 0.5 }}
      >
        <div>
          <span className="eyebrow">
            CATEGORIES · MANAGEMENT ●
          </span>

          <h1>Categories Management</h1>

          <p>
            Organize and manage all service categories on <span className="text-orange-500">CRAFTINET</span>.
          </p>
        </div>
      </motion.div>

      {/* STATISTICS */}
      <motion.div
        className="stats-grid"
        variants={containerVariants}
        initial="hidden"
        animate="visible"
      >
        {stats.map((stat) => {
          const Icon = stat.icon;

          return (
            <motion.div
              key={stat.title}
              className="stat-card section-card"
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

      {/* CATEGORY CARDS */}
      <motion.section
        className="section-card"
        variants={fadeUp}
        initial="hidden"
        animate="visible"
        transition={{ duration: 0.5, delay: 0.15 }}
      >
        <div className="section-heading">
          <h2 className="section-title">
            <LayoutGrid size={24} />
            Categories
          </h2>

          <button
            className="primary-btn"
            onClick={() => setShowModal(true)}
          >
            <Plus size={18} />
            Add Category
          </button>
        </div>

        <div className="category-grid">
          {categories.slice(0, 6).map((category, index) => (
            <motion.div
              className="category-card"
              key={category.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.08 }}
              whileHover={{ y: -5 }}
            >
              <img
                src={category.image}
                alt={category.name}
                className="category-image"
                onError={(e) => {
                  e.currentTarget.src =
                    "https://placehold.co/500x300/fff0e2/092d57?text=Category";
                }}
              />

              <h3>{category.name}</h3>

              <p>
                {Number(category.services).toLocaleString()} services
              </p>

              <div className="category-bottom">
                <span
                  className={`status ${
                    category.status === "Active" ? "active" : "inactive"
                  }`}
                >
                  <span className="status-dot" />
                  {category.status}
                </span>

                <button
                  className="icon-btn"
                  onClick={() =>
                    setMenuId(
                      menuId === category.id ? null : category.id
                    )
                  }
                >
                  <MoreVertical size={19} />
                </button>
              </div>

              {menuId === category.id && (
                <div className="dropdown-menu">
                  <button onClick={() => openEdit(category)}>
                    <Pencil size={14} /> Edit
                  </button>

                  <button onClick={() => toggleStatus(category.id)}>
                    <Activity size={14} />
                    {category.status === "Active"
                      ? "Deactivate"
                      : "Activate"}
                  </button>

                  <button
                    className="delete-option"
                    onClick={() => deleteCategory(category.id)}
                  >
                    <Trash2 size={14} /> Delete
                  </button>
                </div>
              )}
            </motion.div>
          ))}
        </div>
      </motion.section>

      {/* TABLE AND INSIGHTS */}
      <div className="table-layout">

        {/* ALL CATEGORIES TABLE */}
        <motion.section
          className="section-card"
          variants={fadeUp}
          initial="hidden"
          animate="visible"
          transition={{ duration: 0.5, delay: 0.2 }}
        >
          <div className="section-heading">
            <h2 className="section-title">
              <Package size={23} />
              All Categories
            </h2>

            <div className="table-tools">
              <div className="search-box">
                <Search size={17} color={colors.navy} />

                <input
                  type="text"
                  placeholder="Search categories..."
                  value={search}
                  onChange={(e) => setSearch(e.target.value)}
                />
              </div>

              <select
                className="tool-btn"
                value={filter}
                onChange={(e) => setFilter(e.target.value)}
              >
                <option value="All">All Status</option>
                <option value="Active">Active</option>
                <option value="Inactive">Inactive</option>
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

          <div className="table-wrapper">
            <table className="category-table">
              <thead>
                <tr>
                  <th>#</th>
                  <th>Category Name</th>
                  <th>Icon</th>
                  <th>Total Services</th>
                  <th>Status</th>
                  <th>Created At</th>
                  <th>Actions</th>
                </tr>
              </thead>

              <tbody>
                <AnimatePresence mode="popLayout">
                  {filteredCategories.map((category, index) => (
                    <motion.tr
                      key={category.id}
                      initial={{ opacity: 0, x: -10 }}
                      animate={{ opacity: 1, x: 0 }}
                      exit={{ opacity: 0, x: 15 }}
                      transition={{ duration: 0.2 }}
                    >
                      <td>{index + 1}</td>

                      <td>{category.name}</td>

                      <td className="table-icon">
                        {category.icon}
                      </td>

                      <td>
                        {Number(category.services).toLocaleString()}
                      </td>

                      <td>
                        <span
                          className={`status ${
                            category.status === "Active"
                              ? "active"
                              : "inactive"
                          }`}
                        >
                          {category.status}
                        </span>
                      </td>

                      <td>{category.date}</td>

                      <td>
                        <div className="action-wrap">
                          <button
                            className="icon-btn"
                            onClick={() =>
                              setMenuId(
                                menuId === category.id
                                  ? null
                                  : category.id
                              )
                            }
                          >
                            <MoreVertical size={19} />
                          </button>

                          {menuId === category.id && (
                            <div className="dropdown-menu">
                              <button
                                onClick={() => openEdit(category)}
                              >
                                <Pencil size={14} /> Edit
                              </button>

                              <button
                                onClick={() =>
                                  toggleStatus(category.id)
                                }
                              >
                                <Activity size={14} />
                                {category.status === "Active"
                                  ? "Deactivate"
                                  : "Activate"}
                              </button>

                              <button
                                className="delete-option"
                                onClick={() =>
                                  deleteCategory(category.id)
                                }
                              >
                                <Trash2 size={14} /> Delete
                              </button>
                            </div>
                          )}
                        </div>
                      </td>
                    </motion.tr>
                  ))}
                </AnimatePresence>
              </tbody>
            </table>

            {filteredCategories.length === 0 && (
              <div className="empty-state">
                <Search size={35} />
                <h3>No categories found</h3>
                <p>Try another search or filter.</p>
              </div>
            )}
          </div>
        </motion.section>

        {/* CATEGORY INSIGHTS */}
        <motion.section
          className="section-card"
          variants={fadeUp}
          initial="hidden"
          animate="visible"
          transition={{ duration: 0.5, delay: 0.3 }}
        >
          <div className="section-heading">
            <h2 className="section-title">
              <TrendingUp size={23} />
              Category Insights
            </h2>

            <span
              style={{
                fontSize: 11,
                fontWeight: 700,
                color: colors.navy,
                padding: "9px 12px",
                borderRadius: 20,
                background: "#fff8f2",
              }}
            >
              Last 30 days <ChevronDown size={13} />
            </span>
          </div>

          <div className="insights-content">
            <div className="donut-area">
              <motion.div
                className="donut"
                style={{
                  background:
                    "conic-gradient(#ff7900 0% 38%, #092d57 38% 66%, #ffc18e 66% 86%, #496486 86% 94%, #e2e6eb 94% 100%)",
                }}
                initial={{ rotate: -90, scale: 0.7 }}
                animate={{ rotate: 0, scale: 1 }}
                transition={{ duration: 0.8 }}
              >
                <div className="donut-center">
                  <h2>{totalCategories}</h2>
                  <p>Categories</p>
                </div>
              </motion.div>

              <div className="legend">
                {[
                  {
                    name: "Fashion Designers",
                    percentage: "38%",
                    color: "#ff7900",
                  },
                  {
                    name: "Caterers",
                    percentage: "28%",
                    color: "#092d57",
                  },
                  {
                    name: "Photographers",
                    percentage: "20%",
                    color: "#ffc18e",
                  },
                  {
                    name: "Decorators",
                    percentage: "8%",
                    color: "#496486",
                  },
                  {
                    name: "Others",
                    percentage: "6%",
                    color: "#e2e6eb",
                  },
                ].map((item) => (
                  <div className="legend-item" key={item.name}>
                    <span className="legend-name">
                      <span
                        className="legend-dot"
                        style={{ background: item.color }}
                      />
                      {item.name}
                    </span>

                    <strong>{item.percentage}</strong>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </motion.section>
      </div>

      {/* ADD / EDIT CATEGORY MODAL */}
      <AnimatePresence>
        {showModal && (
          <motion.div
            className="modal-overlay"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={closeModal}
          >
            <motion.div
              className="modal-box"
              initial={{ opacity: 0, scale: 0.9, y: 25 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.9, y: 20 }}
              transition={{ duration: 0.25 }}
              onClick={(e) => e.stopPropagation()}
            >
              <div className="modal-header">
                <h2>
                  {selectedCategory
                    ? "Edit Category"
                    : "Add New Category"}
                </h2>

                <button
                  className="icon-btn"
                  onClick={closeModal}
                >
                  <X size={21} />
                </button>
              </div>

              <form onSubmit={handleSubmit}>
                <div className="form-group">
                  <label>Category Name</label>
                  <input
                    type="text"
                    placeholder="Enter category name"
                    value={formData.name}
                    onChange={(e) =>
                      setFormData({
                        ...formData,
                        name: e.target.value,
                      })
                    }
                    required
                  />
                </div>

                <div className="form-group">
                  <label>Total Services</label>
                  <input
                    type="number"
                    min="0"
                    placeholder="Enter number of services"
                    value={formData.services}
                    onChange={(e) =>
                      setFormData({
                        ...formData,
                        services: e.target.value,
                      })
                    }
                  />
                </div>

                <div className="form-group">
                  <label>Category Image URL</label>
                  <input
                    type="url"
                    placeholder="Paste image URL (optional)"
                    value={formData.image}
                    onChange={(e) =>
                      setFormData({
                        ...formData,
                        image: e.target.value,
                      })
                    }
                  />
                </div>

                <div className="modal-actions">
                  <button
                    type="button"
                    className="secondary-btn"
                    onClick={closeModal}
                  >
                    Cancel
                  </button>

                  <button
                    type="submit"
                    className="primary-btn"
                  >
                    <Plus size={16} />
                    {selectedCategory ? "Save Changes" : "Add Category"}
                  </button>
                </div>
              </form>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

export default AdminCategories;
