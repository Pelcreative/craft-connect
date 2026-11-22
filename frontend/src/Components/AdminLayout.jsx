
import { useState } from "react";
import { Outlet } from "react-router-dom";
import { AnimatePresence, motion } from "framer-motion";

import AdminNavbar from "./AdminNavbar";
import AdminSidebar from "./AdminSidebar";

const AdminLayout = () => {
  const [sidebarOpen, setSidebarOpen] = useState(false);

  const closeSidebar = () => {
    setSidebarOpen(false);
  };

  return (
    <div className="min-h-screen bg-[#fff8f2]">
      {/* Sidebar */}
      <AdminSidebar
        isOpen={sidebarOpen}
        closeSidebar={closeSidebar}
      />

      {/* Main Content */}
      <div className="min-h-screen lg:ml-[250px]">
        {/* Navbar */}
        <AdminNavbar
          onMenuClick={() => setSidebarOpen(true)}
        />

        {/* Admin Pages */}
        <main className="min-h-[calc(100vh-85px)] p-4 sm:p-6 lg:p-8">
          <AnimatePresence mode="wait">
            <motion.div
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ duration: 0.3 }}
            >
              <Outlet />
            </motion.div>
          </AnimatePresence>
        </main>
      </div>
    </div>
  );
};

export default AdminLayout;
