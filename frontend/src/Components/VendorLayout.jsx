
import { useState, useEffect, useCallback } from "react";
import { Outlet, useLocation } from "react-router-dom";
import { AnimatePresence, motion } from "framer-motion";

import VendorSidebar from "./VendorSidebar";
import VendorNavbar from "./VendorNavbar";

export default function VendorLayout() {
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);
  const location = useLocation();
  const [previousPathname, setPreviousPathname] = useState(location.pathname);

  if (location.pathname !== previousPathname) {
    setPreviousPathname(location.pathname);
    setIsSidebarOpen(false);
  }

  // Open mobile sidebar
  const openSidebar = useCallback(() => {
    setIsSidebarOpen(true);
  }, []);

  // Close mobile sidebar
  const closeSidebar = useCallback(() => {
    setIsSidebarOpen(false);
  }, []);

  // Toggle mobile sidebar
  const toggleSidebar = useCallback(() => {
    setIsSidebarOpen((previous) => !previous);
  }, []);

  // Close sidebar when switching to desktop screen size
  useEffect(() => {
    const handleResize = () => {
      if (window.innerWidth >= 768) {
        setIsSidebarOpen(false);
      }
    };

    window.addEventListener("resize", handleResize);

    return () => {
      window.removeEventListener("resize", handleResize);
    };
  }, []);

  // Prevent background scrolling while mobile sidebar is open
  useEffect(() => {
    if (isSidebarOpen && window.innerWidth < 768) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "";
    }

    return () => {
      document.body.style.overflow = "";
    };
  }, [isSidebarOpen]);

  return (
    <div className="relative min-h-screen overflow-x-clip bg-[#f7faff]">

      {/* Vendor Sidebar */}
      <VendorSidebar
        isOpen={isSidebarOpen}
        closeSidebar={closeSidebar}
      />

      {/* Main Dashboard Content */}
      <div className="min-h-screen min-w-0 md:ml-[250px]">

        {/* Vendor Navbar */}
        <VendorNavbar
          openSidebar={openSidebar}
          toggleSidebar={toggleSidebar}
        />

        {/* Page Content */}
        <main className="min-h-[calc(100vh-85px)] min-w-0 px-3 py-5 sm:px-5 md:px-6 lg:px-7">

          <AnimatePresence mode="wait">
            <motion.div
              key={location.pathname}
              initial={{
                opacity: 0,
                y: 12,
              }}
              animate={{
                opacity: 1,
                y: 0,
              }}
              exit={{
                opacity: 0,
                y: -8,
              }}
              transition={{
                duration: 0.25,
                ease: "easeInOut",
              }}
              className="min-w-0 w-full"
            >
              {/* Dashboard, Settings and other vendor pages */}
              <Outlet />
            </motion.div>
          </AnimatePresence>

        </main>
      </div>
    </div>
  );
}
