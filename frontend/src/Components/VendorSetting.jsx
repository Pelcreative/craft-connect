
import  { useState, useRef } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  UserRound, LockKeyhole, Bell, Store, CreditCard,
  ShieldCheck, Palette, Headset, Crown, ChevronRight,
  Camera, Mail, Phone, MapPin, Eye, EyeOff,
  Save, Moon, Sun, Globe, Clock, FileText,
  UserRoundCheck, Download, Shield, Star,
  MessageCircle, Smartphone, Monitor,
  CheckCircle2, Upload, KeyRound,
  Trash2, ArrowUpRight,
  Settings2, Sparkles, Wallet, Building2,
  CalendarDays, BadgeCheck, X, ChevronDown
} from "lucide-react";

// --------------------------------------------------
// SETTINGS NAVIGATION
// --------------------------------------------------

const settingTabs = [
  { id: "profile", label: "Profile Settings", icon: UserRound },
  { id: "security", label: "Account Security", icon: LockKeyhole },
  { id: "notifications", label: "Notifications", icon: Bell },
  { id: "business", label: "Business Information", icon: Store },
  { id: "payments", label: "Payment Settings", icon: CreditCard },
  { id: "privacy", label: "Privacy & Data", icon: ShieldCheck },
  { id: "appearance", label: "Appearance", icon: Palette },
  { id: "support", label: "Help & Support", icon: Headset },
];

// --------------------------------------------------
// REUSABLE COMPONENTS
// --------------------------------------------------

const SectionHeading = ({ title, subtitle, icon: Icon }) => (
  <div className="vs-section-heading">
    {Icon && (
      <div className="vs-heading-icon">
        <Icon size={20} />
      </div>
    )}
    <div>
      <h3>{title}</h3>
      {subtitle && <p>{subtitle}</p>}
    </div>
  </div>
);

const Field = ({
  label,
  icon: Icon,
  value,
  onChange,
  placeholder,
  type = "text",
  multiline = false,
  rows = 3,
  rightElement,
}) => (
  <div className="vs-field">
    <label>{label}</label>
    <div className={`vs-input-wrap ${multiline ? "vs-textarea-wrap" : ""}`}>
      {Icon && <Icon size={17} className="vs-input-icon" />}
      {multiline ? (
        <textarea
          rows={rows}
          value={value}
          onChange={onChange}
          placeholder={placeholder}
        />
      ) : (
        <input
          type={type}
          value={value}
          onChange={onChange}
          placeholder={placeholder}
        />
      )}
      {rightElement}
    </div>
  </div>
);

const PrimaryButton = ({ children, onClick, icon: Icon = Save }) => (
  <motion.button
    whileHover={{ scale: 1.035, y: -2 }}
    whileTap={{ scale: 0.97 }}
    className="vs-primary-btn"
    onClick={onClick}
    type="button"
  >
    <Icon size={15} />
    {children}
  </motion.button>
);

const Toggle = ({ checked, onChange }) => (
  <button
    type="button"
    role="switch"
    aria-checked={checked}
    onClick={() => onChange(!checked)}
    className={`vs-toggle ${checked ? "active" : ""}`}
  >
    <span />
  </button>
);

const SettingsCard = ({ children, className = "" }) => (
  <motion.div
    initial={{ opacity: 0, y: 14 }}
    animate={{ opacity: 1, y: 0 }}
    transition={{ duration: 0.35 }}
    className={`vs-card ${className}`}
  >
    {children}
  </motion.div>
);

const InfoRow = ({ icon: Icon, title, description, children }) => (
  <div className="vs-info-row">
    <div className="vs-info-icon">
      <Icon size={19} />
    </div>
    <div className="vs-info-content">
      <h4>{title}</h4>
      <p>{description}</p>
    </div>
    <div className="vs-info-action">{children}</div>
  </div>
);

// --------------------------------------------------
// MAIN COMPONENT
// --------------------------------------------------

export default function VendorSetting() {
  const [activeTab, setActiveTab] = useState("profile");
  const [darkMode, setDarkMode] = useState(false);
  const [language, setLanguage] = useState("English");
  const [timezone, setTimezone] = useState("WAT (UTC+1)");
  const [showPassword, setShowPassword] = useState({});
  const [toast, setToast] = useState("");
  const [profileImage, setProfileImage] = useState("");
  const [isSaving, setIsSaving] = useState(false);
  const fileInputRef = useRef(null);

  const [profile, setProfile] = useState({
    name: "Adeaze Okafor",
    email: "adeaze.okafor@gmail.com",
    phone: "+234 801 234 5678",
    location: "Lagos, Nigeria",
    bio: "Passionate about creating beautiful spaces and helping customers bring their ideas to life.",
  });

  const [passwords, setPasswords] = useState({
    current: "",
    newPassword: "",
    confirm: "",
  });

  const [notifications, setNotifications] = useState({
    bookings: true,
    messages: true,
    payments: true,
    reviews: false,
    promotions: false,
    email: true,
    sms: false,
    push: true,
  });

  const [business, setBusiness] = useState({
    name: "Adeaze Creative Studio",
    category: "Interior Design",
    description: "Creative interior design and decoration services.",
    address: "Victoria Island, Lagos, Nigeria",
    website: "",
    businessPhone: "+234 801 234 5678",
  });

  const [payment, setPayment] = useState({
    bank: "Access Bank",
    accountName: "Adeaze Okafor",
    accountNumber: "0123456789",
    currency: "NGN - Nigerian Naira",
  });

  const [privacy, setPrivacy] = useState({
    publicProfile: true,
    showReviews: true,
    showContact: true,
    analytics: false,
    twoFactor: true,
  });

  // ------------------------------------------------
  // HELPERS
  // ------------------------------------------------

  const updateProfile = (key, value) => {
    setProfile((prev) => ({ ...prev, [key]: value }));
  };

  const updateBusiness = (key, value) => {
    setBusiness((prev) => ({ ...prev, [key]: value }));
  };

  const updatePayment = (key, value) => {
    setPayment((prev) => ({ ...prev, [key]: value }));
  };

  const updateNotification = (key, value) => {
    setNotifications((prev) => ({ ...prev, [key]: value }));
  };

  const updatePrivacy = (key, value) => {
    setPrivacy((prev) => ({ ...prev, [key]: value }));
  };

  const showToast = (message) => {
    setToast(message);
    window.setTimeout(() => setToast(""), 3000);
  };

  const handleSave = () => {
    setIsSaving(true);

    window.setTimeout(() => {
      setIsSaving(false);
      showToast("Your settings have been saved successfully!");
    }, 800);
  };

  const handlePhotoUpload = (event) => {
    const file = event.target.files?.[0];

    if (!file) return;

    if (!["image/jpeg", "image/png", "image/webp"].includes(file.type)) {
      showToast("Please upload a JPG, PNG or WEBP image.");
      return;
    }

    if (file.size > 2 * 1024 * 1024) {
      showToast("Image must be smaller than 2MB.");
      return;
    }

    const imageUrl = URL.createObjectURL(file);
    setProfileImage(imageUrl);
    showToast("Profile photo selected successfully.");
  };

  const togglePassword = (key) => {
    setShowPassword((prev) => ({
      ...prev,
      [key]: !prev[key],
    }));
  };

  const savePassword = () => {
    if (!passwords.current || !passwords.newPassword || !passwords.confirm) {
      showToast("Please complete all password fields.");
      return;
    }

    if (passwords.newPassword.length < 8) {
      showToast("Your new password must have at least 8 characters.");
      return;
    }

    if (passwords.newPassword !== passwords.confirm) {
      showToast("Your passwords do not match.");
      return;
    }

    setPasswords({ current: "", newPassword: "", confirm: "" });
    showToast("Password updated successfully!");
  };

  // ------------------------------------------------
  // PROFILE SETTINGS
  // ------------------------------------------------

  const ProfileSettings = () => (
    <div className="vs-content-stack">
      <SettingsCard>
        <div className="vs-card-heading">
          <div>
            <h3>Profile Settings</h3>
            <p>Update your personal information and profile details.</p>
          </div>
        </div>

        <div className="vs-profile-upload">
          <div className="vs-avatar-container">
            <img
              src={
                profileImage ||
                "https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=240&h=240&fit=crop&crop=faces"
              }
              alt="Vendor profile"
            />
            <button
              type="button"
              className="vs-camera-btn"
              onClick={() => fileInputRef.current?.click()}
            >
              <Camera size={16} />
            </button>
          </div>

          <div className="vs-upload-info">
            <h4>Change Profile Photo</h4>
            <p>JPG, PNG or WEBP. Max size 2MB.</p>
            <div className="vs-upload-actions">
              <button
                type="button"
                className="vs-primary-btn"
                onClick={() => fileInputRef.current?.click()}
              >
                <Upload size={15} />
                Upload Photo
              </button>
              <button
                type="button"
                className="vs-secondary-btn"
                onClick={() => {
                  setProfileImage("");
                  if (fileInputRef.current) {
                    fileInputRef.current.value = "";
                  }
                }}
              >
                Remove
              </button>
            </div>
            <input
              type="file"
              accept="image/jpeg,image/png,image/webp"
              ref={fileInputRef}
              onChange={handlePhotoUpload}
              hidden
            />
          </div>
        </div>

        <div className="vs-form-grid">
          <Field
            label="Full Name"
            icon={UserRound}
            value={profile.name}
            onChange={(e) => updateProfile("name", e.target.value)}
          />
          <Field
            label="Email Address"
            icon={Mail}
            value={profile.email}
            onChange={(e) => updateProfile("email", e.target.value)}
            type="email"
          />
          <Field
            label="Phone Number"
            icon={Phone}
            value={profile.phone}
            onChange={(e) => updateProfile("phone", e.target.value)}
          />
          <Field
            label="Location"
            icon={MapPin}
            value={profile.location}
            onChange={(e) => updateProfile("location", e.target.value)}
          />
        </div>

        <div className="vs-bio-field">
          <Field
            label="Bio"
            value={profile.bio}
            onChange={(e) => updateProfile("bio", e.target.value)}
            multiline
            rows={4}
          />
          <span className="vs-character-count">
            {profile.bio.length}/200
          </span>
        </div>

        <div className="vs-card-footer">
          <PrimaryButton onClick={handleSave}>
            {isSaving ? "Saving..." : "Save Changes"}
          </PrimaryButton>
        </div>
      </SettingsCard>

      <SettingsCard>
        <SectionHeading
          title="Change Password"
          subtitle="Keep your account secure by updating your password regularly."
          icon={LockKeyhole}
        />

        <div className="vs-password-grid">
          {[
            ["current", "Current Password"],
            ["newPassword", "New Password"],
            ["confirm", "Confirm Password"],
          ].map(([key, label]) => (
            <div className="vs-field" key={key}>
              <label>{label}</label>
              <div className="vs-input-wrap">
                <input
                  type={showPassword[key] ? "text" : "password"}
                  placeholder="Enter password"
                  value={passwords[key]}
                  onChange={(e) =>
                    setPasswords((prev) => ({
                      ...prev,
                      [key]: e.target.value,
                    }))
                  }
                />
                <button
                  type="button"
                  className="vs-password-eye"
                  onClick={() => togglePassword(key)}
                  aria-label="Toggle password visibility"
                >
                  {showPassword[key] ? (
                    <EyeOff size={17} />
                  ) : (
                    <Eye size={17} />
                  )}
                </button>
              </div>
            </div>
          ))}
        </div>

        <div className="vs-card-footer">
          <PrimaryButton icon={LockKeyhole} onClick={savePassword}>
            Update Password
          </PrimaryButton>
        </div>
      </SettingsCard>
    </div>
  );

  // ------------------------------------------------
  // SECURITY SETTINGS
  // ------------------------------------------------

  const SecuritySettings = () => (
    <div className="vs-content-stack">
      <SettingsCard>
        <SectionHeading
          title="Account Security"
          subtitle="Manage your password, authentication and account access."
          icon={ShieldCheck}
        />

        <div className="vs-security-banner">
          <div className="vs-security-check">
            <ShieldCheck size={30} />
          </div>
          <div>
            <h4>Your account is protected</h4>
            <p>Your account security is looking good. Keep your details updated.</p>
          </div>
          <span className="vs-status-pill">Secure</span>
        </div>

        <div className="vs-setting-list">
          <InfoRow
            icon={KeyRound}
            title="Two-Factor Authentication"
            description="Add another layer of protection to your account."
          >
            <Toggle
              checked={privacy.twoFactor}
              onChange={(v) => updatePrivacy("twoFactor", v)}
            />
          </InfoRow>

          <InfoRow
            icon={Mail}
            title="Email Verification"
            description="Your email address has been verified."
          >
            <span className="vs-verified">
              <CheckCircle2 size={15} /> Verified
            </span>
          </InfoRow>

          <InfoRow
            icon={Smartphone}
            title="Phone Verification"
            description="Manage your verified phone number."
          >
            <span className="vs-verified">
              <CheckCircle2 size={15} /> Verified
            </span>
          </InfoRow>

          <InfoRow
            icon={Monitor}
            title="Active Sessions"
            description="Review devices currently signed into your account."
          >
            <button
              className="vs-text-btn"
              onClick={() => showToast("You are viewing your current session.")}
            >
              View Sessions <ChevronRight size={15} />
            </button>
          </InfoRow>
        </div>
      </SettingsCard>

      <SettingsCard>
        <SectionHeading
          title="Recent Security Activity"
          subtitle="Keep track of important account activity."
        />
        <div className="vs-activity-item">
          <div className="vs-activity-icon"><CheckCircle2 size={17} /></div>
          <div>
            <h4>Successful login</h4>
            <p>Lagos, Nigeria · Current session</p>
          </div>
          <span>Today</span>
        </div>
        <div className="vs-activity-item">
          <div className="vs-activity-icon"><LockKeyhole size={17} /></div>
          <div>
            <h4>Password updated</h4>
            <p>Your account password was last updated.</p>
          </div>
          <span>Recently</span>
        </div>
      </SettingsCard>
    </div>
  );

  // ------------------------------------------------
  // NOTIFICATIONS SETTINGS
  // ------------------------------------------------

  const NotificationsSettings = () => (
    <div className="vs-content-stack">
      <SettingsCard>
        <SectionHeading
          title="Notification Preferences"
          subtitle="Choose what notifications you want to receive."
          icon={Bell}
        />

        <h4 className="vs-subheading">Activity Notifications</h4>

        {[
          ["bookings", "Booking Updates", "Get notified about new and updated bookings.", CalendarDays],
          ["messages", "New Messages", "Receive alerts when customers send messages.", MessageCircle],
          ["payments", "Payment Notifications", "Stay updated on payments and transactions.", Wallet],
          ["reviews", "Customer Reviews", "Get notified when customers review your services.", Star],
          ["promotions", "Promotions & Offers", "Receive business tips, offers and promotions.", Sparkles],
        ].map(([key, title, description, Icon]) => (
          <InfoRow
            key={key}
            icon={Icon}
            title={title}
            description={description}
          >
            <Toggle
              checked={notifications[key]}
              onChange={(v) => updateNotification(key, v)}
            />
          </InfoRow>
        ))}

        <div className="vs-card-footer">
          <PrimaryButton onClick={handleSave}>Save Preferences</PrimaryButton>
        </div>
      </SettingsCard>

      <SettingsCard>
        <SectionHeading
          title="Notification Channels"
          subtitle="Choose how you would like to receive updates."
        />

        {[
          ["email", "Email Notifications", "Receive updates through your email.", Mail],
          ["sms", "SMS Notifications", "Get important alerts through text messages.", Smartphone],
          ["push", "Push Notifications", "Receive real-time browser notifications.", Bell],
        ].map(([key, title, description, Icon]) => (
          <InfoRow key={key} icon={Icon} title={title} description={description}>
            <Toggle
              checked={notifications[key]}
              onChange={(v) => updateNotification(key, v)}
            />
          </InfoRow>
        ))}
      </SettingsCard>
    </div>
  );

  // ------------------------------------------------
  // BUSINESS INFORMATION
  // ------------------------------------------------

  const BusinessSettings = () => (
    <div className="vs-content-stack">
      <SettingsCard>
        <SectionHeading
          title="Business Information"
          subtitle="Manage your business details and public identity."
          icon={Building2}
        />

        <div className="vs-form-grid">
          <Field
            label="Business Name"
            icon={Store}
            value={business.name}
            onChange={(e) => updateBusiness("name", e.target.value)}
          />
          <div className="vs-field">
            <label>Business Category</label>
            <select
              value={business.category}
              onChange={(e) => updateBusiness("category", e.target.value)}
            >
              <option>Interior Design</option>
              <option>Photography</option>
              <option>Fashion & Beauty</option>
              <option>Event Planning</option>
              <option>Construction</option>
              <option>Cleaning Services</option>
              <option>Other Services</option>
            </select>
          </div>
          <Field
            label="Business Phone"
            icon={Phone}
            value={business.businessPhone}
            onChange={(e) => updateBusiness("businessPhone", e.target.value)}
          />
          <Field
            label="Business Website"
            icon={Globe}
            value={business.website}
            onChange={(e) => updateBusiness("website", e.target.value)}
            placeholder="https://yourwebsite.com"
          />
        </div>

        <div className="vs-bio-field">
          <Field
            label="Business Address"
            icon={MapPin}
            value={business.address}
            onChange={(e) => updateBusiness("address", e.target.value)}
          />
        </div>

        <div className="vs-bio-field">
          <Field
            label="Business Description"
            multiline
            value={business.description}
            onChange={(e) => updateBusiness("description", e.target.value)}
          />
        </div>

        <div className="vs-card-footer">
          <PrimaryButton onClick={handleSave}>Save Business Details</PrimaryButton>
        </div>
      </SettingsCard>

      <SettingsCard>
        <SectionHeading
          title="Business Verification"
          subtitle="Build trust with customers by verifying your business."
          icon={BadgeCheck}
        />
        <div className="vs-security-banner">
          <div className="vs-security-check"><BadgeCheck size={28} /></div>
          <div>
            <h4>Business verification</h4>
            <p>Manage your business verification status and documentation.</p>
          </div>
          <span className="vs-status-pill">In Progress</span>
        </div>
        <button
          className="vs-secondary-btn"
          onClick={() => showToast("Verification options will be available here.")}
        >
          Manage Verification <ArrowUpRight size={15} />
        </button>
      </SettingsCard>
    </div>
  );

  // ------------------------------------------------
  // PAYMENT SETTINGS
  // ------------------------------------------------

  const PaymentsSettings = () => (
    <div className="vs-content-stack">
      <SettingsCard>
        <SectionHeading
          title="Payment Settings"
          subtitle="Manage your payment methods and payout information."
          icon={CreditCard}
        />

        <div className="vs-payment-card">
          <div>
            <span>Available Balance</span>
            <h2>₦245,800.00</h2>
            <p><span className="vs-online-dot" /> Ready for withdrawal</p>
          </div>
          <div className="vs-payment-decoration">
            <Wallet size={50} />
          </div>
        </div>

        <h4 className="vs-subheading">Bank Account Details</h4>

        <div className="vs-form-grid">
          <div className="vs-field">
            <label>Bank Name</label>
            <select
              value={payment.bank}
              onChange={(e) => updatePayment("bank", e.target.value)}
            >
              <option>Access Bank</option>
              <option>GTBank</option>
              <option>Zenith Bank</option>
              <option>UBA</option>
              <option>First Bank</option>
              <option>Fidelity Bank</option>
              <option>Moniepoint</option>
            </select>
          </div>
          <Field
            label="Account Name"
            icon={UserRound}
            value={payment.accountName}
            onChange={(e) => updatePayment("accountName", e.target.value)}
          />
          <Field
            label="Account Number"
            icon={CreditCard}
            value={payment.accountNumber}
            onChange={(e) => updatePayment("accountNumber", e.target.value)}
          />
          <div className="vs-field">
            <label>Currency</label>
            <select
              value={payment.currency}
              onChange={(e) => updatePayment("currency", e.target.value)}
            >
              <option>NGN - Nigerian Naira</option>
              <option>USD - US Dollar</option>
              <option>GBP - British Pound</option>
            </select>
          </div>
        </div>

        <div className="vs-card-footer">
          <PrimaryButton onClick={handleSave}>Save Payment Details</PrimaryButton>
        </div>
      </SettingsCard>

      <SettingsCard>
        <SectionHeading
          title="Transaction History"
          subtitle="Review your latest payment activity."
        />
        <div className="vs-transaction">
          <div className="vs-transaction-icon"><Wallet size={18} /></div>
          <div>
            <h4>Booking Payment</h4>
            <p>Customer booking · Recently</p>
          </div>
          <strong>+₦45,000</strong>
        </div>
        <div className="vs-transaction">
          <div className="vs-transaction-icon"><Wallet size={18} /></div>
          <div>
            <h4>Service Payment</h4>
            <p>Customer payment · Recently</p>
          </div>
          <strong>+₦80,000</strong>
        </div>
      </SettingsCard>
    </div>
  );

  // ------------------------------------------------
  // PRIVACY SETTINGS
  // ------------------------------------------------

  const PrivacySettings = () => (
    <div className="vs-content-stack">
      <SettingsCard>
        <SectionHeading
          title="Privacy & Data"
          subtitle="Control how your information is shared and protected."
          icon={Shield}
        />

        {[
          ["publicProfile", "Public Profile", "Allow customers to discover your vendor profile.", UserRound],
          ["showReviews", "Display Reviews", "Show customer reviews on your public profile.", Star],
          ["showContact", "Display Contact Details", "Allow customers to view your contact details.", Phone],
          ["analytics", "Usage Analytics", "Allow anonymous usage data to improve our platform.", Monitor],
        ].map(([key, title, description, Icon]) => (
          <InfoRow key={key} icon={Icon} title={title} description={description}>
            <Toggle
              checked={privacy[key]}
              onChange={(v) => updatePrivacy(key, v)}
            />
          </InfoRow>
        ))}

        <div className="vs-card-footer">
          <PrimaryButton onClick={handleSave}>Save Privacy Settings</PrimaryButton>
        </div>
      </SettingsCard>

      <SettingsCard>
        <SectionHeading
          title="Your Data"
          subtitle="Manage and download your personal information."
        />
        <InfoRow
          icon={Download}
          title="Download Your Data"
          description="Request a copy of your account and business information."
        >
          <button
            className="vs-secondary-btn"
            onClick={() => showToast("Your data export request has been received.")}
          >
            Request Data
          </button>
        </InfoRow>
        <InfoRow
          icon={Trash2}
          title="Delete Account"
          description="Permanently request the deletion of your account."
        >
          <button
            className="vs-danger-btn"
            onClick={() => showToast("Please contact support to request account deletion.")}
          >
            Delete Account
          </button>
        </InfoRow>
      </SettingsCard>
    </div>
  );

  // ------------------------------------------------
  // APPEARANCE SETTINGS
  // ------------------------------------------------

  const AppearanceSettings = () => (
    <div className="vs-content-stack">
      <SettingsCard>
        <SectionHeading
          title="Appearance"
          subtitle={
            <>
              Personalize how your{" "}
              <span className="text-orange-500">CRAFTINET</span> dashboard looks.
            </>
          }
          icon={Palette}
        />

        <h4 className="vs-subheading">Theme Preferences</h4>

        <div className="vs-theme-options">
          <button
            className={`vs-theme-option ${!darkMode ? "selected" : ""}`}
            onClick={() => setDarkMode(false)}
          >
            <div className="vs-theme-preview light-preview">
              <div /><div /><div />
            </div>
            <span><Sun size={16} /> Light Mode</span>
            {!darkMode && <CheckCircle2 size={17} />}
          </button>

          <button
            className={`vs-theme-option ${darkMode ? "selected" : ""}`}
            onClick={() => setDarkMode(true)}
          >
            <div className="vs-theme-preview dark-preview">
              <div /><div /><div />
            </div>
            <span><Moon size={16} /> Dark Mode</span>
            {darkMode && <CheckCircle2 size={17} />}
          </button>
        </div>

        <div className="vs-setting-list">
          <InfoRow
            icon={Moon}
            title="Dark Mode"
            description="Switch between light and dark dashboard themes."
          >
            <Toggle checked={darkMode} onChange={setDarkMode} />
          </InfoRow>
        </div>
      </SettingsCard>

      <SettingsCard>
        <SectionHeading
          title="Regional Preferences"
          subtitle="Customize your language and local time settings."
        />

        <InfoRow
          icon={Globe}
          title="Language"
          description="Choose your preferred language."
        >
          <select
            className="vs-compact-select"
            value={language}
            onChange={(e) => setLanguage(e.target.value)}
          >
            <option>English</option>
            <option>French</option>
            <option>Spanish</option>
          </select>
        </InfoRow>

        <InfoRow
          icon={Clock}
          title="Time Zone"
          description="Set your local time zone."
        >
          <select
            className="vs-compact-select"
            value={timezone}
            onChange={(e) => setTimezone(e.target.value)}
          >
            <option>WAT (UTC+1)</option>
            <option>GMT (UTC+0)</option>
            <option>CAT (UTC+2)</option>
            <option>EST (UTC-5)</option>
          </select>
        </InfoRow>

        <div className="vs-card-footer">
          <PrimaryButton onClick={handleSave}>Save Preferences</PrimaryButton>
        </div>
      </SettingsCard>
    </div>
  );

  // ------------------------------------------------
  // HELP & SUPPORT
  // ------------------------------------------------

  const SupportSettings = () => (
    <div className="vs-content-stack">
      <SettingsCard>
        <SectionHeading
          title="Help & Support"
          subtitle={
            <>
              We're here to help you get the most out of{" "}
              <span className="text-orange-500">CRAFTINET</span>.
            </>
          }
          icon={Headset}
        />

        <div className="vs-support-banner">
          <div className="vs-support-large-icon"><Headset size={35} /></div>
          <div>
            <h3>How can we help you?</h3>
            <p>Our support team is available to assist you with your account and business.</p>
            <button
              className="vs-primary-btn"
              onClick={() => showToast("Connecting you with customer support...")}
            >
              <MessageCircle size={16} /> Contact Support
            </button>
          </div>
        </div>

        <h4 className="vs-subheading">Frequently Asked Questions</h4>

        {[
          ["How do I update my profile?", "Go to Profile Settings, edit your details and select Save Changes."],
          ["How do I receive payments?", "Add your verified bank account under Payment Settings."],
          ["How can I change my password?", "Open Account Security and use the Change Password section."],
          ["How do I contact support?", "Use the Contact Support option to reach our support team."],
        ].map(([question, answer]) => (
          <details className="vs-faq" key={question}>
            <summary>{question}<ChevronDown size={17} /></summary>
            <p>{answer}</p>
          </details>
        ))}
      </SettingsCard>

      <SettingsCard>
        <SectionHeading title="Useful Resources" subtitle="Quick access to important information." />
        {[
          ["User Guide", FileText],
          ["Terms & Conditions", Shield],
          ["Privacy Policy", LockKeyhole],
          ["Community Guidelines", UserRoundCheck],
        ].map(([title, Icon]) => (
          <InfoRow key={title} icon={Icon} title={title} description={`Read our ${title.toLowerCase()}.`}>
            <button
              className="vs-text-btn"
              onClick={() => showToast(`${title} will open here.`)}
            >
              View <ArrowUpRight size={15} />
            </button>
          </InfoRow>
        ))}
      </SettingsCard>
    </div>
  );

  // ------------------------------------------------
  // TAB CONTENT
  // ------------------------------------------------

  const tabContent = {
    profile: ProfileSettings,
    security: SecuritySettings,
    notifications: NotificationsSettings,
    business: BusinessSettings,
    payments: PaymentsSettings,
    privacy: PrivacySettings,
    appearance: AppearanceSettings,
    support: SupportSettings,
  };

  // ------------------------------------------------
  // RIGHT SIDEBAR
  // ------------------------------------------------

  const QuickLinks = [
    { icon: UserRound, title: "View Public Profile", description: "See how customers see your profile" },
    { icon: Download, title: "Download Reports", description: "Get your business reports" },
    { icon: FileText, title: "Terms & Conditions", description: "Read our terms and policies" },
    { icon: Shield, title: "Privacy Policy", description: "How we protect your data" },
  ];

  return (
    <div className={`vendor-settings ${darkMode ? "vs-dark" : ""}`}>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=DM+Sans:wght@400;500;600;700;800&display=swap');

        .vendor-settings {
          --vs-primary: #ff590b;
          --vs-primary-dark: #ed4900;
          --vs-blue: #17457f;
          --vs-blue-light: #5a85c2;
          --vs-bg: #f3faff;
          --vs-card: #ffffff;
          --vs-text: #102f59;
          --vs-muted: #7190b9;
          --vs-border: #dfedff;
          --vs-soft: #eff6ff;
          --vs-input: #ffffff;
          width: 100%;
          min-width: 0;
          min-height: 100%;
          padding: 18px 24px 30px;
          background: var(--vs-bg);
          color: var(--vs-text);
          font-family: 'DM Sans', sans-serif;
          box-sizing: border-box;
          transition: background .3s, color .3s;
        }

        .vendor-settings *,
        .vendor-settings *::before,
        .vendor-settings *::after {
          box-sizing: border-box;
        }

        .vendor-settings button,
        .vendor-settings input,
        .vendor-settings textarea,
        .vendor-settings select {
          font: inherit;
        }

        .vs-dark {
          --vs-bg: #0d192a;
          --vs-card: #14243a;
          --vs-text: #e6efff;
          --vs-muted: #9aafd0;
          --vs-border: #2a3c56;
          --vs-soft: #20334d;
          --vs-input: #182b43;
        }

        .vs-page-heading {
          display: flex;
          align-items: center;
          gap: 16px;
          margin: 0 0 22px;
        }

        .vs-main-heading-icon {
          height: 62px;
          width: 62px;
          border-radius: 50%;
          display: grid;
          place-items: center;
          color: var(--vs-primary);
          background: #fff0e6;
          flex-shrink: 0;
        }

        .vs-main-heading-icon svg { width: 29px; height: 29px; }

        .vs-page-heading h1 {
          margin: 0;
          font-size: 27px;
          letter-spacing: -.7px;
          font-weight: 800;
        }

        .vs-page-heading p {
          margin: 4px 0 0;
          color: var(--vs-blue-light);
          font-size: 13px;
        }

        .vs-layout {
          display: grid;
          grid-template-columns: minmax(210px, 256px) minmax(0, 1fr) minmax(245px, 29%);
          gap: 14px;
          align-items: stretch;
        }

        .vs-card,
        .vs-nav-card {
          background: var(--vs-card);
          border: 1px solid var(--vs-border);
          border-radius: 11px;
          box-shadow: 0 3px 14px rgba(45, 113, 180, .035);
          min-width: 0;
        }

        .vs-nav-card {
          padding: 17px 10px;
          display: flex;
          flex-direction: column;
          gap: 6px;
          min-height: 100%;
        }

        .vs-nav-item {
          position: relative;
          display: flex;
          align-items: center;
          gap: 10px;
          border: 0;
          width: 100%;
          min-height: 44px;
          padding: 8px 10px;
          border-radius: 8px;
          background: transparent;
          color: var(--vs-text);
          text-align: left;
          cursor: pointer;
          font-size: 12px;
          transition: all .22s ease;
        }

        .vs-nav-item:hover {
          background: var(--vs-soft);
          transform: translateX(3px);
        }

        .vs-nav-item.active {
          color: var(--vs-primary-dark);
          background: linear-gradient(100deg,#fff0e5,#fff9f4);
        }

        .vs-nav-item.active::before {
          content: "";
          position: absolute;
          left: -10px;
          top: 0;
          height: 100%;
          width: 4px;
          background: var(--vs-primary);
          border-radius: 0 4px 4px 0;
        }

        .vs-nav-icon {
          height: 32px;
          width: 32px;
          flex-shrink: 0;
          border-radius: 50%;
          background: var(--vs-soft);
          display: grid;
          place-items: center;
          color: var(--vs-blue);
        }

        .vs-nav-item.active .vs-nav-icon {
          background: #ffe8d9;
          color: var(--vs-primary);
        }

        .vs-nav-arrow {
          margin-left: auto;
          color: var(--vs-blue-light);
        }

        .vs-content-stack {
          display: flex;
          flex-direction: column;
          gap: 12px;
          min-width: 0;
        }

        .vs-card {
          padding: 19px 20px;
          overflow: hidden;
        }

        .vs-card-heading {
          display: flex;
          justify-content: space-between;
          gap: 12px;
          align-items: center;
          margin-bottom: 20px;
        }

        .vs-card-heading h3,
        .vs-section-heading h3 {
          margin: 0;
          font-size: 15px;
          font-weight: 800;
          color: var(--vs-text);
        }

        .vs-card-heading p,
        .vs-section-heading p {
          margin: 3px 0 0;
          font-size: 11px;
          color: var(--vs-muted);
          line-height: 1.6;
        }

        .vs-section-heading {
          display: flex;
          gap: 12px;
          align-items: center;
          margin-bottom: 21px;
        }

        .vs-heading-icon,
        .vs-info-icon {
          width: 39px;
          height: 39px;
          border-radius: 50%;
          background: var(--vs-soft);
          color: var(--vs-blue);
          display: grid;
          place-items: center;
          flex-shrink: 0;
        }

        .vs-profile-upload {
          display: flex;
          align-items: center;
          gap: 21px;
          margin: 8px 0 31px;
        }

        .vs-avatar-container {
          width: 97px;
          height: 97px;
          position: relative;
          flex-shrink: 0;
        }

        .vs-avatar-container img {
          width: 100%;
          height: 100%;
          object-fit: cover;
          border-radius: 50%;
          border: 3px solid #f5dfd1;
        }

        .vs-camera-btn {
          position: absolute;
          right: -1px;
          bottom: 0;
          height: 31px;
          width: 31px;
          border: 2px solid white;
          border-radius: 50%;
          background: var(--vs-primary);
          color: white;
          display: grid;
          place-items: center;
          cursor: pointer;
        }

        .vs-upload-info h4 {
          margin: 0 0 5px;
          font-size: 12px;
        }

        .vs-upload-info p {
          margin: 0 0 12px;
          color: var(--vs-muted);
          font-size: 10px;
        }

        .vs-upload-actions {
          display: flex;
          gap: 9px;
          flex-wrap: wrap;
        }

        .vs-primary-btn,
        .vs-secondary-btn,
        .vs-danger-btn {
          display: inline-flex;
          align-items: center;
          justify-content: center;
          gap: 8px;
          min-height: 36px;
          padding: 9px 16px;
          border-radius: 10px;
          font-size: 11px;
          font-weight: 700;
          cursor: pointer;
          transition: all .2s;
        }

        .vs-primary-btn {
          background: linear-gradient(135deg,#ff6a19,#ff4e00);
          color: white;
          border: 1px solid var(--vs-primary);
          box-shadow: 0 4px 10px rgba(255, 86, 8, .12);
        }

        .vs-primary-btn:hover {
          background: var(--vs-primary-dark);
          box-shadow: 0 5px 15px rgba(255, 86, 8, .22);
        }

        .vs-secondary-btn {
          background: var(--vs-input);
          color: var(--vs-text);
          border: 1px solid var(--vs-border);
        }

        .vs-secondary-btn:hover { background: var(--vs-soft); }

        .vs-danger-btn {
          color: #e44a4a;
          border: 1px solid #ffd9d9;
          background: #fff5f5;
        }

        .vs-form-grid {
          display: grid;
          grid-template-columns: repeat(2,minmax(0,1fr));
          gap: 20px;
        }

        .vs-field { min-width: 0; }

        .vs-field label {
          display: block;
          margin-bottom: 8px;
          color: var(--vs-text);
          font-size: 11px;
          font-weight: 600;
        }

        .vs-input-wrap {
          min-height: 41px;
          width: 100%;
          display: flex;
          align-items: center;
          gap: 10px;
          padding: 0 11px;
          border: 1px solid var(--vs-border);
          border-radius: 8px;
          background: var(--vs-input);
          transition: border .2s, box-shadow .2s;
        }

        .vs-input-wrap:focus-within {
          border-color: #78aaf1;
          box-shadow: 0 0 0 3px rgba(74, 140, 231, .09);
        }

        .vs-input-icon {
          flex-shrink: 0;
          color: var(--vs-blue-light);
        }

        .vs-input-wrap input,
        .vs-input-wrap textarea {
          width: 100%;
          min-width: 0;
          background: transparent;
          border: none;
          outline: none;
          color: var(--vs-text);
          font-size: 11px;
        }

        .vs-input-wrap textarea {
          padding: 11px 0;
          resize: vertical;
          line-height: 1.6;
        }

        .vs-input-wrap input::placeholder,
        .vs-input-wrap textarea::placeholder { color: var(--vs-muted); }

        .vs-textarea-wrap { align-items: flex-start; }

        .vs-bio-field { margin-top: 19px; }

        .vs-bio-field .vs-field { width: 100%; }

        .vs-character-count {
          display: block;
          text-align: right;
          font-size: 10px;
          color: var(--vs-muted);
          margin-top: 4px;
        }

        .vs-card-footer {
          display: flex;
          justify-content: flex-end;
          margin-top: 23px;
        }

        .vs-password-grid {
          display: grid;
          grid-template-columns: repeat(3,minmax(0,1fr));
          gap: 14px;
        }

        .vs-password-eye {
          display: grid;
          place-items: center;
          border: none;
          background: transparent;
          color: var(--vs-muted);
          cursor: pointer;
        }

        .vs-setting-list { margin-top: 5px; }

        .vs-info-row {
          display: flex;
          align-items: center;
          gap: 12px;
          padding: 12px 0;
          border-bottom: 1px solid var(--vs-border);
          min-width: 0;
        }

        .vs-info-row:last-child { border-bottom: 0; }

        .vs-info-icon {
          width: 38px;
          height: 38px;
        }

        .vs-info-content {
          flex: 1;
          min-width: 0;
        }

        .vs-info-content h4 {
          font-size: 11px;
          font-weight: 600;
          margin: 0 0 4px;
        }

        .vs-info-content p {
          font-size: 10px;
          color: var(--vs-muted);
          margin: 0;
          line-height: 1.5;
        }

        .vs-info-action {
          flex-shrink: 0;
          display: flex;
          align-items: center;
        }

        .vs-toggle {
          position: relative;
          width: 39px;
          height: 22px;
          border-radius: 20px;
          border: 0;
          padding: 3px;
          background: #cad9ea;
          cursor: pointer;
          transition: background .2s;
        }

        .vs-toggle span {
          display: block;
          width: 16px;
          height: 16px;
          border-radius: 50%;
          background: white;
          transition: transform .2s;
          box-shadow: 0 1px 3px #0002;
        }

        .vs-toggle.active { background: var(--vs-primary); }
        .vs-toggle.active span { transform: translateX(17px); }

        .vs-text-btn {
          display: inline-flex;
          align-items: center;
          gap: 5px;
          border: none;
          background: none;
          color: var(--vs-blue-light);
          font-size: 10px;
          cursor: pointer;
          white-space: nowrap;
        }

        .vs-verified {
          display: flex;
          align-items: center;
          gap: 5px;
          color: #16a36a;
          font-size: 10px;
          font-weight: 700;
        }

        .vs-subheading {
          font-size: 12px;
          font-weight: 700;
          margin: 20px 0 8px;
        }

        .vs-security-banner {
          display: flex;
          align-items: center;
          gap: 13px;
          padding: 16px;
          background: var(--vs-soft);
          border-radius: 10px;
          margin-bottom: 14px;
        }

        .vs-security-check {
          height: 43px;
          width: 43px;
          display: grid;
          place-items: center;
          border-radius: 50%;
          background: #e0f8eb;
          color: #16a36a;
          flex-shrink: 0;
        }

        .vs-security-banner h4 {
          margin: 0 0 5px;
          font-size: 12px;
        }

        .vs-security-banner p {
          margin: 0;
          color: var(--vs-muted);
          font-size: 10px;
          line-height: 1.5;
        }

        .vs-status-pill {
          margin-left: auto;
          background: #dff8eb;
          color: #0d9c60;
          border-radius: 20px;
          padding: 6px 11px;
          font-size: 10px;
          font-weight: 700;
          white-space: nowrap;
        }

        .vs-activity-item,
        .vs-transaction {
          display: flex;
          align-items: center;
          gap: 12px;
          padding: 13px 0;
          border-bottom: 1px solid var(--vs-border);
        }

        .vs-activity-icon,
        .vs-transaction-icon {
          height: 37px;
          width: 37px;
          border-radius: 50%;
          background: var(--vs-soft);
          color: var(--vs-blue);
          display: grid;
          place-items: center;
        }

        .vs-activity-item h4,
        .vs-transaction h4 {
          font-size: 11px;
          margin: 0 0 4px;
        }

        .vs-activity-item p,
        .vs-transaction p {
          font-size: 10px;
          color: var(--vs-muted);
          margin: 0;
        }

        .vs-activity-item > span {
          margin-left: auto;
          color: var(--vs-muted);
          font-size: 10px;
        }

        .vs-payment-card {
          min-height: 145px;
          display: flex;
          align-items: center;
          justify-content: space-between;
          padding: 22px;
          border-radius: 12px;
          background: linear-gradient(120deg,#123d73,#2673b4);
          color: white;
          overflow: hidden;
          position: relative;
          margin-bottom: 23px;
        }

        .vs-payment-card span { font-size: 11px; opacity: .85; }
        .vs-payment-card h2 { font-size: 27px; margin: 10px 0; }
        .vs-payment-card p { font-size: 10px; margin: 0; }

        .vs-payment-decoration {
          opacity: .23;
          transform: rotate(-15deg);
        }

        .vs-online-dot {
          display: inline-block;
          height: 7px;
          width: 7px;
          background: #58e8a1;
          border-radius: 50%;
          margin-right: 5px;
        }

        .vs-transaction strong {
          margin-left: auto;
          color: #16a36a;
          font-size: 12px;
        }

        .vs-theme-options {
          display: grid;
          grid-template-columns: repeat(2,minmax(0,1fr));
          gap: 14px;
        }

        .vs-theme-option {
          position: relative;
          text-align: left;
          border: 1px solid var(--vs-border);
          background: var(--vs-input);
          padding: 12px;
          border-radius: 10px;
          cursor: pointer;
          color: var(--vs-text);
        }

        .vs-theme-option.selected {
          border: 2px solid var(--vs-primary);
        }

        .vs-theme-option > span {
          display: inline-flex;
          align-items: center;
          gap: 8px;
          font-size: 11px;
          font-weight: 600;
          margin-top: 10px;
        }

        .vs-theme-option > svg {
          float: right;
          color: var(--vs-primary);
        }

        .vs-theme-preview {
          height: 75px;
          padding: 9px;
          display: flex;
          gap: 7px;
          border-radius: 6px;
        }

        .light-preview { background: #edf5ff; }
        .dark-preview { background: #15243b; }

        .vs-theme-preview div:first-child {
          width: 22%;
          border-radius: 4px;
          background: #2e598d;
        }

        .vs-theme-preview div:nth-child(2) {
          flex: 1;
          border-radius: 4px;
          background: white;
        }

        .dark-preview div:nth-child(2) { background: #293e5b; }
        .vs-theme-preview div:nth-child(3) {
          width: 18%;
          border-radius: 4px;
          background: #ff6419;
        }

        .vs-compact-select,
        .vs-field > select {
          background: var(--vs-input);
          border: 1px solid var(--vs-border);
          border-radius: 8px;
          color: var(--vs-text);
          outline: none;
          padding: 10px;
          font-size: 10px;
          max-width: 180px;
          min-width: 110px;
        }

        .vs-field > select {
          width: 100%;
          max-width: none;
          height: 41px;
        }

        .vs-support-banner {
          display: flex;
          align-items: center;
          gap: 20px;
          padding: 25px;
          background: linear-gradient(120deg,#fff1e7,#fff9f4);
          border-radius: 12px;
          color: #173a68;
        }

        .vs-support-large-icon {
          width: 72px;
          height: 72px;
          border-radius: 50%;
          display: grid;
          place-items: center;
          flex-shrink: 0;
          background: #ffe4d1;
          color: var(--vs-primary);
        }

        .vs-support-banner h3 { font-size: 17px; margin: 0 0 7px; }
        .vs-support-banner p { font-size: 11px; line-height: 1.7; margin: 0 0 14px; }

        .vs-faq {
          border-bottom: 1px solid var(--vs-border);
          padding: 15px 0;
        }

        .vs-faq summary {
          display: flex;
          align-items: center;
          justify-content: space-between;
          font-size: 11px;
          font-weight: 600;
          cursor: pointer;
          list-style: none;
        }

        .vs-faq summary::-webkit-details-marker { display: none; }
        .vs-faq[open] summary svg { transform: rotate(180deg); }

        .vs-faq p {
          font-size: 11px;
          color: var(--vs-muted);
          line-height: 1.7;
          margin: 12px 0 0;
        }

        .vs-right-stack {
          display: flex;
          flex-direction: column;
          gap: 12px;
          min-width: 0;
        }

        .vs-status-card {
          display: flex;
          align-items: flex-start;
          gap: 12px;
        }

        .vs-status-card .vs-status-pill { margin-left: auto; }

        .vs-right-card h3 {
          font-size: 13px;
          margin: 0;
          font-weight: 800;
        }

        .vs-right-card p {
          font-size: 10px;
          color: var(--vs-muted);
          line-height: 1.8;
          margin: 10px 0 0;
        }

        .vs-quick-link {
          display: flex;
          align-items: center;
          gap: 11px;
          padding: 10px 0;
          width: 100%;
          background: transparent;
          border: none;
          text-align: left;
          color: var(--vs-text);
          cursor: pointer;
        }

        .vs-quick-link:hover .vs-quick-icon {
          background: #ffeadf;
          color: var(--vs-primary);
          transform: scale(1.06);
        }

        .vs-quick-icon {
          width: 38px;
          height: 38px;
          border-radius: 50%;
          background: var(--vs-soft);
          color: var(--vs-blue);
          display: grid;
          place-items: center;
          flex-shrink: 0;
          transition: .2s;
        }

        .vs-quick-link h4 {
          margin: 0 0 4px;
          font-size: 10px;
          font-weight: 600;
        }

        .vs-quick-link p {
          font-size: 9px;
          margin: 0;
          color: var(--vs-muted);
        }

        .vs-quick-arrow {
          margin-left: auto;
          color: var(--vs-blue-light);
        }

        .vs-preference-row {
          display: flex;
          align-items: center;
          gap: 11px;
          margin-top: 13px;
        }

        .vs-preference-row > div:nth-child(2) { flex: 1; min-width: 0; }
        .vs-preference-row h4 { margin: 0 0 4px; font-size: 10px; }
        .vs-preference-row p { margin: 0; font-size: 9px; }

        .vs-help-card {
          background: linear-gradient(135deg,#fff1e7,#fff9f3);
          color: #173a68;
          border-radius: 10px;
          padding: 20px;
          display: flex;
          align-items: center;
          gap: 12px;
        }

        .vs-help-icon {
          height: 60px;
          width: 60px;
          display: grid;
          place-items: center;
          border-radius: 50%;
          background: #ffe5d2;
          color: var(--vs-primary);
          flex-shrink: 0;
        }

        .vs-help-card h3 { margin: 0 0 5px; font-size: 12px; }
        .vs-help-card p { margin: 0 0 10px; font-size: 9px; line-height: 1.6; }

        .vs-toast {
          position: fixed;
          right: 25px;
          bottom: 25px;
          z-index: 9999;
          display: flex;
          align-items: center;
          gap: 10px;
          padding: 14px 19px;
          border-radius: 10px;
          background: #123d73;
          color: white;
          font-size: 12px;
          box-shadow: 0 10px 35px #102f5930;
        }

        .vs-dark .vs-nav-item.active {
          background: #3a2b25;
          color: #ff955f;
        }

        .vs-dark .vs-nav-item.active .vs-nav-icon {
          background: #513628;
          color: #ff955f;
        }

        .vs-dark .vs-support-banner,
        .vs-dark .vs-help-card {
          background: #26354b;
          color: #e6efff;
        }

        .vs-dark .vs-theme-option { color: var(--vs-text); }

        @media (min-width: 1500px) {
          .vs-layout {
            grid-template-columns: 265px minmax(0,1fr) 300px;
            gap: 17px;
          }
          .vs-card { padding: 23px; }
          .vs-nav-item { font-size: 13px; }
        }

        @media (max-width: 1150px) {
          .vs-layout {
            grid-template-columns: 210px minmax(0,1fr);
          }
          .vs-right-stack {
            grid-column: 2;
            display: grid;
            grid-template-columns: repeat(2,minmax(0,1fr));
          }
          .vs-right-stack > * { min-width: 0; }
        }

        @media (max-width: 760px) {
          .vendor-settings { padding: 16px 12px 25px; }
          .vs-page-heading h1 { font-size: 23px; }
          .vs-main-heading-icon { width: 52px; height: 52px; }
          .vs-layout {
            grid-template-columns: minmax(0,1fr);
            gap: 13px;
          }
          .vs-nav-card {
            min-height: auto;
            display: flex;
            flex-direction: row;
            overflow-x: auto;
            padding: 9px;
            gap: 6px;
            scrollbar-width: thin;
          }
          .vs-nav-item {
            width: auto;
            flex: 0 0 auto;
            padding: 7px 10px;
            min-height: 42px;
          }
          .vs-nav-item.active::before {
            left: 0;
            top: auto;
            bottom: -9px;
            width: 100%;
            height: 3px;
          }
          .vs-nav-arrow { display: none; }
          .vs-nav-item > span:last-of-type { white-space: nowrap; }
          .vs-right-stack {
            grid-column: auto;
            grid-template-columns: repeat(2,minmax(0,1fr));
          }
        }

        @media (max-width: 520px) {
          .vs-card { padding: 16px 13px; }
          .vs-form-grid,
          .vs-password-grid { grid-template-columns: minmax(0,1fr); gap: 15px; }
          .vs-right-stack { grid-template-columns: minmax(0,1fr); }
          .vs-profile-upload { gap: 13px; }
          .vs-avatar-container { height: 78px; width: 78px; }
          .vs-upload-info h4 { font-size: 11px; }
          .vs-upload-info p { font-size: 9px; }
          .vs-upload-actions { gap: 6px; }
          .vs-upload-actions button { padding: 8px 10px; font-size: 10px; }
          .vs-info-row { gap: 8px; }
          .vs-info-icon { width: 34px; height: 34px; }
          .vs-info-content h4 { font-size: 10px; }
          .vs-info-content p { font-size: 9px; }
          .vs-status-pill { padding: 5px 8px; font-size: 9px; }
          .vs-support-banner { padding: 16px; gap: 12px; }
          .vs-support-large-icon { height: 52px; width: 52px; }
          .vs-support-banner h3 { font-size: 14px; }
          .vs-theme-preview { height: 55px; }
          .vs-payment-card h2 { font-size: 23px; }
          .vs-compact-select { max-width: 125px; min-width: 105px; }
        }

        @media (prefers-reduced-motion: reduce) {
          .vendor-settings *, .vendor-settings *::before,
          .vendor-settings *::after {
            transition-duration: .01ms !important;
            animation-duration: .01ms !important;
          }
        }
      `}</style>

      {/* PAGE HEADER */}
      <div className="vs-page-heading">
        <div className="vs-main-heading-icon">
          <Settings2 size={29} />
        </div>
        <div>
          <h1>Settings</h1>
          <p>Manage your account, preferences and platform settings.</p>
        </div>
      </div>

      {/* MAIN SETTINGS LAYOUT */}
      <div className="vs-layout">

        {/* SETTINGS NAVIGATION */}
        <aside className="vs-nav-card">
          {settingTabs.map((tab) => {
            const Icon = tab.icon;
            const active = activeTab === tab.id;

            return (
              <motion.button
                key={tab.id}
                whileTap={{ scale: 0.97 }}
                onClick={() => setActiveTab(tab.id)}
                className={`vs-nav-item ${active ? "active" : ""}`}
              >
                <span className="vs-nav-icon">
                  <Icon size={18} />
                </span>
                <span>{tab.label}</span>
                <ChevronRight className="vs-nav-arrow" size={15} />
              </motion.button>
            );
          })}
        </aside>

        {/* CENTER CONTENT */}
        <main className="vs-main-content">
          <AnimatePresence mode="wait">
            <motion.div
              key={activeTab}
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              transition={{ duration: 0.22 }}
            >
              {tabContent[activeTab]()}
            </motion.div>
          </AnimatePresence>
        </main>

        {/* RIGHT SIDEBAR */}
        <aside className="vs-right-stack">

          {/* ACCOUNT STATUS */}
          <SettingsCard className="vs-right-card">
            <div className="vs-status-card">
              <div className="vs-heading-icon">
                <Crown size={19} color="#ff790e" />
              </div>
              <div>
                <h3>Account Status</h3>
                <p>Your account is active and you can continue receiving bookings and payments.</p>
              </div>
              <span className="vs-status-pill">Active</span>
            </div>
          </SettingsCard>

          {/* QUICK LINKS */}
          <SettingsCard className="vs-right-card">
            <h3>Quick Links</h3>

            {QuickLinks.map(({ icon: Icon, title, description }) => (
              <button
                key={title}
                className="vs-quick-link"
                onClick={() => showToast(`${title} selected.`)}
              >
                <span className="vs-quick-icon">
                  <Icon size={17} />
                </span>
                <span>
                  <h4>{title}</h4>
                  <p>{description}</p>
                </span>
                <ChevronRight className="vs-quick-arrow" size={16} />
              </button>
            ))}
          </SettingsCard>

          {/* PLATFORM PREFERENCES */}
          <SettingsCard className="vs-right-card">
            <div className="vs-status-card">
              <div className="vs-heading-icon"><Moon size={19} /></div>
              <h3>Platform Preferences</h3>
            </div>

            <div className="vs-preference-row">
              <div className="vs-info-icon"><Moon size={18} /></div>
              <div>
                <h4>Dark Mode</h4>
                <p>Switch between light and dark mode</p>
              </div>
              <Toggle checked={darkMode} onChange={setDarkMode} />
            </div>

            <div className="vs-preference-row">
              <div className="vs-info-icon"><Globe size={18} /></div>
              <div>
                <h4>Language</h4>
                <p>Choose your preferred language</p>
              </div>
              <select
                className="vs-compact-select"
                value={language}
                onChange={(e) => setLanguage(e.target.value)}
              >
                <option>English</option>
                <option>French</option>
                <option>Spanish</option>
              </select>
            </div>

            <div className="vs-preference-row">
              <div className="vs-info-icon"><Clock size={18} /></div>
              <div>
                <h4>Time Zone</h4>
                <p>Set your local time zone</p>
              </div>
              <select
                className="vs-compact-select"
                value={timezone}
                onChange={(e) => setTimezone(e.target.value)}
              >
                <option>WAT (UTC+1)</option>
                <option>GMT (UTC+0)</option>
                <option>CAT (UTC+2)</option>
              </select>
            </div>
          </SettingsCard>

          {/* SUPPORT */}
          <SettingsCard className="vs-right-card">
            <div className="vs-help-card">
              <div className="vs-help-icon"><Star size={27} fill="currentColor" /></div>
              <div>
                <h3>Need Help?</h3>
                <p>Our support team is here for you. Get in touch anytime.</p>
                <button
                  className="vs-primary-btn"
                  onClick={() => setActiveTab("support")}
                >
                  Contact Support <ArrowUpRight size={14} />
                </button>
              </div>
            </div>
          </SettingsCard>
        </aside>
      </div>

      {/* TOAST NOTIFICATION */}
      <AnimatePresence>
        {toast && (
          <motion.div
            className="vs-toast"
            initial={{ opacity: 0, y: 20, scale: .95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 15 }}
          >
            <CheckCircle2 size={19} />
            {toast}
            <button
              onClick={() => setToast("")}
              style={{
                background: "none",
                border: "none",
                color: "white",
                cursor: "pointer",
                display: "grid",
                placeItems: "center",
              }}
            >
              <X size={15} />
            </button>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
