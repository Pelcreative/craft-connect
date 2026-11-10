import { NavLink } from "react-router-dom";
import { motion, AnimatePresence } from "framer-motion";
import {
  LayoutDashboard,
  Users,
  UserRound,
  CalendarDays,
  Wallet,
  PanelsTopLeft,
  ShieldAlert,
  FileText,
  ChartNoAxesCombined,
  Settings,
  X,
  ArrowUpRight,
  ChevronDown,
  LogOut,
} from "lucide-react";

import Logo from "../assets/craftlogo.png";

const navigation = [
  { name: "Dashboard", path: "/admin", icon: LayoutDashboard },
  { name: "Customers", path: "/admin/customers", icon: Users },
  { name: "Vendors", path: "/admin/vendors", icon: UserRound },
  { name: "Bookings", path: "/admin/bookings", icon: CalendarDays },
  { name: "Payments", path: "/admin/payments", icon: Wallet },
  { name: "Categories", path: "/admin/categories", icon: PanelsTopLeft },
  { name: "Disputes", path: "/admin/disputes", icon: ShieldAlert },
  { name: "Reports", path: "/admin/reports", icon: FileText },
  { name: "Analytics", path: "/admin/analytics", icon: ChartNoAxesCombined },
  { name: "Settings", path: "/admin/settings", icon: Settings },
  { name: "Logout", path: "/admin/logout", icon: LogOut },
];

const AdminSidebar = ({ isOpen, closeSidebar }) => {
  return (
    <>
      {/* Mobile Overlay */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={closeSidebar}
            className="fixed inset-0 z-40 bg-[#071b32]/50 backdrop-blur-sm lg:hidden"
          />
        )}
      </AnimatePresence>

      {/* Sidebar */}
      <aside
        className={`fixed left-0 top-0 z-50 flex h-screen w-[250px] flex-col border-r border-slate-700 bg-[#071b2a] px-5 py-6 transition-transform duration-300 lg:translate-x-0 ${
          isOpen ? "translate-x-0" : "-translate-x-full"
        }`}
      >
        {/* Logo */}
        <div className="mb-10 flex items-center justify-between px-2">
          <NavLink
            to="/admin"
            onClick={closeSidebar}
            className="flex items-center gap-2"
          >
           <img
              src={Logo}
              alt="CraftConnect Logo"
              className="h-13 w-12 shrink-0 rounded-full bg-white object-contain p-1"
            />

            <span className="text-xl font-extrabold tracking-tight text-white">
              Craft<span className="text-orange-400">Connect</span>
            </span>
          </NavLink>

          <button
            onClick={closeSidebar}
            className="rounded-lg p-2 text-slate-300 hover:bg-slate-700 lg:hidden"
            aria-label="Close sidebar"
          >
            <X size={22} />
          </button>
        </div>

        {/* Navigation */}
        <nav className="flex-1 space-y-2 overflow-y-auto [scrollbar-width:none] [-ms-overflow-style:none] [&::-webkit-scrollbar]:hidden">
          {navigation.map((item, index) => {
            const Icon = item.icon;

            return (
              <motion.div
                key={item.name}
                initial={{ opacity: 0, x: -15 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: index * 0.04 }}
              >
                <NavLink
                  to={item.path}
                  end={item.path === "/admin"}
                  onClick={closeSidebar}
                  className={({ isActive }) =>
                    `group flex items-center gap-4 rounded-xl px-3 py-3.5 text-sm font-semibold transition-all duration-300 ${
                      isActive
                        ? "bg-gradient-to-r from-orange-400 to-orange-600 text-white "
                        : "text-slate-300 hover:translate-x-1 hover:bg-slate-700 hover:text-orange-400"
                    }`
                  }
                >
                  <Icon size={21} strokeWidth={1.9} />
                  <span>{item.name}</span>
                </NavLink>
              </motion.div>
            );
          })}
        </nav>

        {/* Upgrade Card */}
        <motion.div
          whileHover={{ y: -4 }}
          className="mt-5 rounded-2xl border border-slate-700 bg-slate-800 p-4 text-center"
        >
          <div className="mb-3 text-5xl">🛍️</div>

          <h3 className="text-base font-extrabold text-white">
            Grow Together
          </h3>

          <p className="mb-4 mt-2 text-xs leading-5 text-slate-300">
            Empowering artisans, connecting communities.
          </p>

          <button className="flex w-full items-center justify-center gap-2 rounded-full bg-orange-500 px-3 py-2.5 text-xs font-bold text-white transition hover:bg-orange-600">
            Upgrade Plan
            <ArrowUpRight size={15} />
          </button>
        </motion.div>

        {/* Admin Account */}
        <button className="mt-5 flex items-center gap-3 border-t border-slate-700 pt-5 text-left">
          <img
            src="https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=100"
            alt="Admin"
            className="h-11 w-11 rounded-full object-cover"
          />

          <div className="flex-1">
            <h4 className="text-sm font-bold text-white">
              Admin
            </h4>
            <p className="text-xs text-slate-400">
              Super Admin
            </p>
          </div>

          <ChevronDown size={17} className="text-slate-300" />
        </button>
      </aside>
    </>
  );
};

export default AdminSidebar;