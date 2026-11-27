
import { BrowserRouter, Routes, Route } from "react-router-dom";

// Public pages
import Homepage from "./Pages/Homepage";
import AllCategories from "./Pages/AllCategories";
import Vendor from "./Pages/Vendor";
import About from "./Pages/About";
import Contact from "./Pages/Contact";
import VerifyEmail from "./Pages/VerifyEmail";
import ArtisanProfileSettings from "./Pages/ArtisanProfileSettings";
import Artisans from "./Pages/Artisans";
import ArtisanProfile from "./Pages/ArtisanProfile";

// Authentication
import Login from "./Components/Login";
import Register from "./Components/Register";

// Customer layout
import CustomerLayout from "./Components/CustomerLayout";

// Customer dashboard pages
import CustomerDashboard from "./Components/CustomerDashboard";
import CustomerBooking from "./Components/CustomerBoooking";
import CustomerMessage from "./Components/CustomerMessage";
import CustomerSavedVendors from "./Components/CustomerSavedVendors";
import CustomerReview from "./Components/CustomerReview";
import CustomerNotification from "./Components/CustomerNotification";
import CustomerSettings from "./Components/CustomerSettings";
import CustomerLogout from "./Components/CustomerLogout";
import CustomerMakePayment from "./Components/CustomerMakePayment";

// Vendor dashboard components
import VendorLayout from "./Components/VendorLayout";
import VendorDashboard from "./Components/VendorDashboard";
import VendorBooking from "./Components/VendorBooking";
import VendorServices from "./Components/VendorServices";
import VendorPortfolio from "./Components/VendorPortfolio";
import VendorCustomer from "./Components/VendorCustomer";
import VendorMessage from "./Components/VendorMessage";
import VendorReview from "./Components/VendorReview";
import VendorPayment from "./Components/VendorPayment";
import VendorAnalysis from "./Components/VendorAnalysis";
import VendorSetting from "./Components/VendorSetting";
import VendorLogout from "./Components/VendorLogout";

// Admin dashboard components
import AdminLayout from "./Components/AdminLayout";
import AdminDashboard from "./Components/AdminDashboard";
import AdminCustomer from "./Components/AdminCustomer";
import AdminVendor from "./Components/AdminVendor";
import AdminBooking from "./Components/AdminBooking";
import AdminLogout from "./Components/AdminLogout";
import AdminPayment from "./Components/AdminPayment";
import AdminCategories from "./Components/AdminCategories";
import AdminDispute from "./Components/AdminDispute";
import AdminReport from "./Components/AdminReport";
import AdminAnalytics from "./Components/AdminAnalytics";
import AdminSettings from "./Components/AdminSettings";
import AdminGuard from "./Components/AdminGuard";

function App() {
  return (
    <BrowserRouter>
      <Routes>

        {/* PUBLIC PAGES */}
        <Route path="/" element={<Homepage />} />
        <Route path="/categories" element={<AllCategories />} />
        <Route path="/vendor" element={<Vendor />} />
        <Route path="/about" element={<About />} />
        <Route path="/contact" element={<Contact />} />
        <Route path="/artisans" element={<Artisans />} />
        <Route path="/artisans/:artisanId" element={<ArtisanProfile />} />

        {/* AUTHENTICATION */}
        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register />} />
        <Route path="/verify-email" element={<VerifyEmail />} />

        {/* CUSTOMER PORTAL */}
        <Route element={<CustomerLayout />}>
          <Route
            path="/dashboard"
            element={<CustomerDashboard />}
          />

          <Route
            path="/bookings"
            element={<CustomerBooking />}
          />

          <Route
            path="/messages"
            element={<CustomerMessage />}
          />

          <Route
            path="/vendors"
            element={<CustomerSavedVendors />}
          />

          <Route
            path="/reviews"
            element={<CustomerReview />}
          />

          <Route
            path="/notifications"
            element={<CustomerNotification />}
          />

          <Route
            path="/settings"
            element={<CustomerSettings />}
          />

          <Route
            path="/makepayments"
            element={<CustomerMakePayment />}
          />

          <Route
            path="/logout"
            element={<CustomerLogout />}
          />
        </Route>

        {/* VENDOR PORTAL */}
        <Route element={<VendorLayout />}>

          <Route
            path="/vendor/dashboard"
            element={<VendorDashboard />}
          />

          <Route
            path="/vendor/bookings"
            element={<VendorBooking />}
          />

          <Route
            path="/vendor/services"
            element={<VendorServices />}
          />

          <Route
            path="/vendor/portfolio"
            element={<VendorPortfolio />}
          />

          <Route
            path="/vendor/customers"
            element={<VendorCustomer />}
          />

          <Route
            path="/vendor/messages"
            element={<VendorMessage />}
          />

          <Route
            path="/vendor/reviews"
            element={<VendorReview />}
          />

          <Route
            path="/vendor/payments"
            element={<VendorPayment />}
          />
          
          <Route
            path="/vendor/analysis"
            element={<VendorAnalysis />}
          />

           <Route
            path="/vendor/settings"
            element={<VendorSetting />}
          />

          <Route
            path="/vendor/profile"
            element={<ArtisanProfileSettings />}
          />

          <Route
            path="/vendor/logout"
            element={<VendorLogout />}
          />

        </Route>

        {/* ADMIN PORTAL */}
        <Route element={<AdminGuard />}>
          <Route element={<AdminLayout />}>
            <Route path="/admin" element={<AdminDashboard />} />
            <Route path="/admin/customers" element={<AdminCustomer />} />
            <Route path="/admin/vendors" element={<AdminVendor />} />
            <Route path="/admin/bookings" element={<AdminBooking />} />
            <Route path="/admin/payments" element={<AdminPayment />} />
            <Route path="/admin/categories" element={<AdminCategories />} />
            <Route path="/admin/disputes" element={<AdminDispute />} />
            <Route path="/admin/logout" element={<AdminLogout />} />
            <Route path="/admin/reports" element={<AdminReport />} />
            <Route path="/admin/analytics" element={<AdminAnalytics />} />
            <Route path="/admin/settings" element={<AdminSettings />} />
          </Route>
        </Route>
      </Routes>
    </BrowserRouter>
  );
}

export default App;
