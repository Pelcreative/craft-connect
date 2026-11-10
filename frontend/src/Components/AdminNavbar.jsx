import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  Search,
  Bell,
  ChevronDown,
  Menu,
  User,
  Settings,
  LogOut,
} from "lucide-react";

const AdminNavbar = ({ onMenuClick }) => {
  const [showNotifications, setShowNotifications] = useState(false);
  const [showProfile, setShowProfile] = useState(false);

  return (
    <header className="sticky top-0 z-30 flex h-[85px] items-center justify-between gap-4 border-b border-orange-100 bg-white/90 px-5 backdrop-blur-xl md:px-8">

      {/* Mobile Menu */}
      <button
        onClick={onMenuClick}
        className="rounded-xl p-2 text-[#102b50] transition hover:bg-orange-50 lg:hidden"
        aria-label="Open sidebar"
      >
        <Menu size={24} />
      </button>

      {/* Search */}
      <div className="flex h-12 max-w-[620px] flex-1 items-center gap-3 rounded-full border border-[#eee5df] bg-[#fffaf6] px-4 transition focus-within:border-orange-400 focus-within:ring-4 focus-within:ring-orange-100">
        <Search size={20} className="shrink-0 text-[#102b50]" />

        <input
          type="text"
          placeholder="Search anything..."
          className="w-full bg-transparent text-sm text-[#102b50] outline-none placeholder:text-gray-400"
        />
      </div>

      {/* Right Actions */}
      <div className="flex items-center gap-4 md:gap-7">

        {/* Notifications */}
        <div className="relative">
          <button
            onClick={() => {
              setShowNotifications(!showNotifications);
              setShowProfile(false);
            }}
            className="relative rounded-full p-2 text-[#102b50] transition hover:bg-orange-50"
            aria-label="Notifications"
          >
            <Bell size={23} />

            <span className="absolute right-0 top-0 flex h-5 w-5 items-center justify-center rounded-full border-2 border-white bg-red-600 text-[10px] font-bold text-white">
              3
            </span>
          </button>

          <AnimatePresence>
            {showNotifications && (
              <motion.div
                initial={{ opacity: 0, y: 12, scale: 0.95 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                exit={{ opacity: 0, y: 12 }}
                className="absolute right-0 top-14 w-[290px] rounded-2xl border border-gray-100 bg-white p-4 shadow-2xl"
              >
                <div className="mb-4 flex items-center justify-between">
                  <h3 className="font-bold text-[#102b50]">
                    Notifications
                  </h3>
                  <span className="text-xs font-semibold text-orange-500">
                    3 New
                  </span>
                </div>

                {[
                  ["New vendor registered", "Emeka's Photography", "2 mins ago"],
                  ["New booking received", "Zainab's Fashion Hub", "10 mins ago"],
                  ["Payment received", "₦72,000 from Chisom R.", "25 mins ago"],
                ].map((item, index) => (
                  <div
                    key={index}
                    className="border-b border-gray-100 py-3 last:border-0"
                  >
                    <p className="text-sm font-semibold text-[#102b50]">
                      {item[0]}
                    </p>
                    <p className="mt-1 text-xs text-gray-500">
                      {item[1]}
                    </p>
                    <span className="mt-1 block text-[10px] text-gray-400">
                      {item[2]}
                    </span>
                  </div>
                ))}
              </motion.div>
            )}
          </AnimatePresence>
        </div>

        {/* Profile */}
        <div className="relative">
          <button
            onClick={() => {
              setShowProfile(!showProfile);
              setShowNotifications(false);
            }}
            className="flex items-center gap-2 rounded-full transition hover:bg-orange-50 md:gap-3 md:p-1"
          >
            <img
              src="https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=100"
              alt="Admin"
              className="h-10 w-10 rounded-full object-cover"
            />

            <span className="hidden text-sm font-bold text-[#102b50] sm:block">
              Admin
            </span>

            <ChevronDown size={17} className="hidden sm:block" />
          </button>

          <AnimatePresence>
            {showProfile && (
              <motion.div
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: 10 }}
                className="absolute right-0 top-14 w-52 rounded-2xl border border-gray-100 bg-white p-3 shadow-2xl"
              >
                <p className="px-3 py-2 text-sm font-bold text-[#102b50]">
                  Administrator
                </p>

                {[
                  [User, "My Profile"],
                  [Settings, "Account Settings"],
                  [LogOut, "Logout"],
                ].map(([Icon, label]) => (
                  <button
                    key={label}
                    onClick={() => setShowProfile(false)}
                    className="flex w-full items-center gap-3 rounded-xl px-3 py-3 text-sm text-gray-600 transition hover:bg-orange-50 hover:text-orange-600"
                  >
                    <Icon size={17} />
                    {label}
                  </button>
                ))}
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>
    </header>
  );
};

export default AdminNavbar;