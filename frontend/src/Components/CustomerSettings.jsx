
import React, { useState, useRef } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  UserRound,
  Shield,
  Bell,
  CreditCard,
  ShieldCheck,
  Camera,
  Pencil,
  Check,
  X,
  CalendarDays,
  MessageSquare,
  Wallet,
  Star,
  Megaphone,
  Lock,
  Eye,
  EyeOff,
  Smartphone,
  Mail,
  MapPin,
  Phone,
  Plus,
  Trash2,
  ChevronRight,
  Save,
  KeyRound,
  Globe,
  LogOut,
  AlertCircle,
  CheckCircle2,
} from "lucide-react";

const CustomerSettings = () => {
  const [activeSection, setActiveSection] = useState("Profile");
  const [isEditing, setIsEditing] = useState(false);
  const [showPassword, setShowPassword] = useState(false);
  const [profileImage, setProfileImage] = useState(
    "https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=300&h=300&fit=crop"
  );
  const fileInputRef = useRef(null);

  const [profile, setProfile] = useState({
    firstName: "Adaeze",
    lastName: "Okafor",
    email: "adaeze.okafor@gmail.com",
    phone: "+234 801 234 5678",
    location: "Lagos, Nigeria",
    bio: "I love discovering talented local artisans and supporting small businesses.",
  });

  const [notifications, setNotifications] = useState({
    booking: true,
    messages: true,
    payments: true,
    reviews: true,
    promotions: false,
  });

  const [privacy, setPrivacy] = useState({
    profileVisibility: true,
    showReviews: true,
    emailUpdates: false,
    twoFactor: true,
  });

  const [passwords, setPasswords] = useState({
    current: "",
    new: "",
    confirm: "",
  });

  const [showSuccess, setShowSuccess] = useState(false);

  const menuItems = [
    {
      name: "Profile",
      description: "Manage your personal information",
      icon: UserRound,
    },
    {
      name: "Security",
      description: "Password and login settings",
      icon: Shield,
    },
    {
      name: "Notifications",
      description: "Choose what you want to be notified about",
      icon: Bell,
    },
    {
      name: "Payment Methods",
      description: "Manage your payment options",
      icon: CreditCard,
    },
    {
      name: "Privacy & Safety",
      description: "Control your data and account privacy",
      icon: ShieldCheck,
    },
  ];

  const notificationItems = [
    {
      key: "booking",
      title: "Booking Updates",
      description: "New bookings, status changes",
      icon: CalendarDays,
    },
    {
      key: "messages",
      title: "Messages",
      description: "New messages from vendors",
      icon: MessageSquare,
    },
    {
      key: "payments",
      title: "Payments",
      description: "Payment confirmations, refunds",
      icon: Wallet,
    },
    {
      key: "reviews",
      title: "Review Reminders",
      description: "Reminders to leave a review",
      icon: Star,
    },
    {
      key: "promotions",
      title: "Promotions",
      description: "Special offers and discounts",
      icon: Megaphone,
    },
  ];

  const paymentMethods = [
    {
      id: 1,
      name: "Visa ending in 4242",
      type: "Visa",
      number: "•••• •••• •••• 4242",
      expiry: "08/28",
      primary: true,
    },
    {
      id: 2,
      name: "Mastercard ending in 8821",
      type: "Mastercard",
      number: "•••• •••• •••• 8821",
      expiry: "11/27",
      primary: false,
    },
  ];

  const toggleNotification = (key) => {
    setNotifications((prev) => ({
      ...prev,
      [key]: !prev[key],
    }));
  };

  const togglePrivacy = (key) => {
    setPrivacy((prev) => ({
      ...prev,
      [key]: !prev[key],
    }));
  };

  const updateProfile = (key, value) => {
    setProfile((prev) => ({
      ...prev,
      [key]: value,
    }));
  };

  const showNotification = () => {
    setShowSuccess(true);
    setTimeout(() => setShowSuccess(false), 3000);
  };

  const handleProfileSave = () => {
    setIsEditing(false);
    showNotification();
  };

  const handleImageChange = (event) => {
    const file = event.target.files?.[0];

    if (file) {
      const imageUrl = URL.createObjectURL(file);
      setProfileImage(imageUrl);
    }
  };

  const handlePasswordSave = () => {
    if (
      !passwords.current ||
      !passwords.new ||
      passwords.new !== passwords.confirm
    ) {
      alert("Please check your password details.");
      return;
    }

    if (passwords.new.length < 8) {
      alert("Your new password must be at least 8 characters.");
      return;
    }

    setPasswords({
      current: "",
      new: "",
      confirm: "",
    });

    showNotification();
  };

  const Switch = ({ checked, onChange }) => (
    <button
      type="button"
      role="switch"
      aria-checked={checked}
      onClick={onChange}
      className={`settings-switch ${checked ? "active" : ""}`}
    >
      <span />
    </button>
  );

  const SectionHeading = ({ icon: Icon, title, description }) => (
    <div className="settings-section-heading">
      <div className="section-heading-icon">
        <Icon size={19} />
      </div>

      <div>
        <h3>{title}</h3>
        <p>{description}</p>
      </div>
    </div>
  );

  const ToggleRow = ({
    icon: Icon,
    title,
    description,
    checked,
    onChange,
  }) => (
    <div className="toggle-row">
      <div className="toggle-icon">
        <Icon size={17} />
      </div>

      <div className="toggle-copy">
        <h4>{title}</h4>
        <p>{description}</p>
      </div>

      <Switch checked={checked} onChange={onChange} />
    </div>
  );

  const Field = ({ label, value, onChange, placeholder, type = "text" }) => (
    <div className="settings-field">
      <label>{label}</label>
      <input
        type={type}
        value={value}
        disabled={!isEditing}
        onChange={(e) => onChange(e.target.value)}
        placeholder={placeholder}
      />
    </div>
  );

  const renderProfile = () => (
    <motion.div
      key="profile"
      className="settings-card profile-card"
      initial={{ opacity: 0, y: 15 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -10 }}
    >
      <div className="card-top">
        <div>
          <h2>Profile Information</h2>
          <p>Update your personal details and profile picture.</p>
        </div>

        <button
          className={`edit-button ${isEditing ? "editing" : ""}`}
          onClick={() => setIsEditing(!isEditing)}
        >
          {isEditing ? <X size={14} /> : <Pencil size={14} />}
          {isEditing ? "Cancel" : "Editing"}
        </button>
      </div>

      <div className="profile-preview">
        <div className="profile-photo-wrapper">
          <img
            src={profileImage}
            alt="Customer profile"
            className="profile-photo"
          />

          <button
            className="camera-button"
            title="Change profile picture"
            onClick={() => fileInputRef.current?.click()}
          >
            <Camera size={16} />
          </button>

          <input
            ref={fileInputRef}
            type="file"
            accept="image/*"
            hidden
            onChange={handleImageChange}
          />
        </div>

        <div className="profile-preview-info">
          <h3>
            {profile.firstName} {profile.lastName}
          </h3>
          <p>{profile.email}</p>
          <span className="customer-tag">Customer</span>
        </div>
      </div>

      <div className="profile-form">
        <Field
          label="First Name"
          value={profile.firstName}
          onChange={(v) => updateProfile("firstName", v)}
        />

        <Field
          label="Last Name"
          value={profile.lastName}
          onChange={(v) => updateProfile("lastName", v)}
        />

        <Field
          label="Email Address"
          value={profile.email}
          onChange={(v) => updateProfile("email", v)}
          type="email"
        />

        <Field
          label="Phone Number"
          value={profile.phone}
          onChange={(v) => updateProfile("phone", v)}
        />

        <div className="settings-field full-field">
          <label>Location</label>
          <div className="input-with-icon">
            <MapPin size={15} />
            <input
              value={profile.location}
              disabled={!isEditing}
              onChange={(e) =>
                updateProfile("location", e.target.value)
              }
            />
          </div>
        </div>

        <div className="settings-field full-field">
          <label>About Me</label>
          <textarea
            rows={3}
            value={profile.bio}
            disabled={!isEditing}
            onChange={(e) => updateProfile("bio", e.target.value)}
          />
        </div>
      </div>

      {isEditing && (
        <motion.button
          className="primary-button save-profile"
          onClick={handleProfileSave}
          whileHover={{ y: -2 }}
          whileTap={{ scale: 0.97 }}
        >
          <Save size={15} />
          Save Changes
        </motion.button>
      )}
    </motion.div>
  );

  const renderNotifications = () => (
    <motion.div
      key="notifications"
      className="settings-card"
      initial={{ opacity: 0, y: 15 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -10 }}
    >
      <SectionHeading
        icon={Bell}
        title="Notification Preferences"
        description="Choose what you want to be notified about."
      />

      <div className="toggle-list">
        {notificationItems.map((item) => (
          <ToggleRow
            key={item.key}
            icon={item.icon}
            title={item.title}
            description={item.description}
            checked={notifications[item.key]}
            onChange={() => toggleNotification(item.key)}
          />
        ))}
      </div>

      <div className="notification-note">
        <Bell size={15} />
        <p>
          You can change these preferences whenever you want.
        </p>
      </div>
    </motion.div>
  );

  const renderSecurity = () => (
    <motion.div
      key="security"
      className="settings-card"
      initial={{ opacity: 0, y: 15 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -10 }}
    >
      <SectionHeading
        icon={Lock}
        title="Security Settings"
        description="Protect your account and keep your information safe."
      />

      <div className="security-status">
        <div className="security-status-icon">
          <ShieldCheck size={23} />
        </div>
        <div>
          <h4>Your account is protected</h4>
          <p>Keep your password private and secure.</p>
        </div>
        <span className="status-pill">Secure</span>
      </div>

      <h4 className="subsection-title">Change Password</h4>

      <div className="password-fields">
        {[
          { key: "current", label: "Current Password" },
          { key: "new", label: "New Password" },
          { key: "confirm", label: "Confirm New Password" },
        ].map((field) => (
          <div className="settings-field" key={field.key}>
            <label>{field.label}</label>
            <div className="password-input">
              <input
                type={showPassword ? "text" : "password"}
                value={passwords[field.key]}
                placeholder={`Enter ${field.label.toLowerCase()}`}
                onChange={(e) =>
                  setPasswords((prev) => ({
                    ...prev,
                    [field.key]: e.target.value,
                  }))
                }
              />
              <button
                type="button"
                onClick={() => setShowPassword(!showPassword)}
              >
                {showPassword ? (
                  <EyeOff size={16} />
                ) : (
                  <Eye size={16} />
                )}
              </button>
            </div>
          </div>
        ))}
      </div>

      <button
        className="primary-button"
        onClick={handlePasswordSave}
      >
        <KeyRound size={15} />
        Update Password
      </button>

      <div className="security-divider" />

      <ToggleRow
        icon={Smartphone}
        title="Two-Factor Authentication"
        description="Add an extra layer of security to your account."
        checked={privacy.twoFactor}
        onChange={() => togglePrivacy("twoFactor")}
      />
    </motion.div>
  );

  const renderPayments = () => (
    <motion.div
      key="payments"
      className="settings-card"
      initial={{ opacity: 0, y: 15 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -10 }}
    >
      <div className="card-top">
        <SectionHeading
          icon={CreditCard}
          title="Payment Methods"
          description="Manage your saved payment options."
        />

        <button className="outline-button">
          <Plus size={15} />
          Add New
        </button>
      </div>

      <div className="payment-list">
        {paymentMethods.map((method) => (
          <div className="payment-item" key={method.id}>
            <div className="payment-brand">
              <CreditCard size={23} />
            </div>

            <div className="payment-details">
              <h4>{method.name}</h4>
              <p>
                {method.number} · Expires {method.expiry}
              </p>
              {method.primary && (
                <span className="primary-tag">Primary Method</span>
              )}
            </div>

            <button
              className="icon-action"
              aria-label="Remove payment method"
            >
              <Trash2 size={16} />
            </button>
          </div>
        ))}
      </div>

      <div className="payment-security">
        <ShieldCheck size={18} />
        <div>
          <h4>Secure Payments</h4>
          <p>
            Your payment information is protected. Card details are
            not displayed in full.
          </p>
        </div>
      </div>
    </motion.div>
  );

  const renderPrivacy = () => (
    <motion.div
      key="privacy"
      className="settings-card"
      initial={{ opacity: 0, y: 15 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -10 }}
    >
      <SectionHeading
        icon={ShieldCheck}
        title="Privacy & Security"
        description="Keep your account safe and your data private."
      />

      <div className="toggle-list">
        <ToggleRow
          icon={Eye}
          title="Profile Visibility"
          description="Allow vendors to see your customer profile."
          checked={privacy.profileVisibility}
          onChange={() => togglePrivacy("profileVisibility")}
        />

        <ToggleRow
          icon={Star}
          title="Show My Reviews"
          description="Allow other users to see your reviews."
          checked={privacy.showReviews}
          onChange={() => togglePrivacy("showReviews")}
        />

        <ToggleRow
          icon={Mail}
          title="Email Updates"
          description="Receive important account updates by email."
          checked={privacy.emailUpdates}
          onChange={() => togglePrivacy("emailUpdates")}
        />
      </div>

      <div className="privacy-info">
        <Lock size={19} />
        <div>
          <h4>Your privacy matters</h4>
          <p>
            CraftConnect uses your information to improve your
            experience. Your personal information should only be
            shared according to your account preferences.
          </p>
        </div>
      </div>

      <button className="danger-button">
        <LogOut size={15} />
        Deactivate Account
      </button>
    </motion.div>
  );

  const renderActiveSection = () => {
    switch (activeSection) {
      case "Profile":
        return renderProfile();
      case "Security":
        return renderSecurity();
      case "Notifications":
        return renderNotifications();
      case "Payment Methods":
        return renderPayments();
      case "Privacy & Safety":
        return renderPrivacy();
      default:
        return renderProfile();
    }
  };

  return (
    <main className="customer-settings">
      <style>{`
        .customer-settings {
          width: 100%;
          min-width: 0;
          box-sizing: border-box;
          padding: 22px 30px 40px;
          color: #173a5a;
          font-family: Inter, -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif;
          background: #f5f9fd;
          overflow-x: hidden;
        }

        .customer-settings *,
        .customer-settings *::before,
        .customer-settings *::after {
          box-sizing: border-box;
        }

        .settings-heading {
          margin-bottom: 20px;
        }

        .settings-heading h1 {
          margin: 0;
          color: #092e50;
          font-size: 27px;
          font-weight: 800;
          letter-spacing: -0.8px;
        }

        .settings-heading p {
          margin: 6px 0 0;
          color: #71879e;
          font-size: 13px;
          line-height: 1.6;
        }

        /* Main responsive layout */

        .settings-layout {
          display: grid;
          grid-template-columns: minmax(230px, 0.78fr) minmax(290px, 1fr) minmax(340px, 1.25fr);
          align-items: start;
          gap: 18px;
          width: 100%;
          min-width: 0;
        }

        .settings-sidebar,
        .settings-card {
          min-width: 0;
          background: #ffffff;
          border: 1px solid #dce7f1;
          border-radius: 14px;
          box-shadow: 0 3px 12px rgba(24, 61, 91, 0.025);
        }

        .settings-sidebar {
          padding: 9px;
          display: flex;
          flex-direction: column;
          gap: 3px;
        }

        .settings-menu-item {
          position: relative;
          width: 100%;
          display: flex;
          align-items: center;
          gap: 12px;
          min-width: 0;
          padding: 13px 12px;
          border: none;
          border-radius: 10px;
          background: transparent;
          text-align: left;
          cursor: pointer;
          transition: background 0.25s ease, transform 0.25s ease;
        }

        .settings-menu-item:hover {
          background: #f6f9fc;
          transform: translateX(2px);
        }

        .settings-menu-item.active {
          background: linear-gradient(110deg, #fff4ec, #fff9f5);
        }

        .settings-menu-item.active::before {
          content: "";
          position: absolute;
          left: 0;
          top: 8px;
          bottom: 8px;
          width: 3px;
          border-radius: 0 5px 5px 0;
          background: #ff6900;
        }

        .menu-icon {
          width: 42px;
          height: 42px;
          flex-shrink: 0;
          display: flex;
          align-items: center;
          justify-content: center;
          border-radius: 50%;
          background: #f0f5fa;
          color: #244f75;
          transition: all 0.25s ease;
        }

        .settings-menu-item.active .menu-icon {
          color: #ff6900;
          background: #fff0e5;
        }

        .menu-copy {
          flex: 1;
          min-width: 0;
        }

        .menu-copy h4 {
          margin: 0;
          font-size: 13px;
          font-weight: 750;
          color: #173b5b;
        }

        .settings-menu-item.active .menu-copy h4 {
          color: #ff6900;
        }

        .menu-copy p {
          margin: 5px 0 0;
          color: #8095a9;
          font-size: 10px;
          line-height: 1.5;
          overflow-wrap: anywhere;
        }

        .settings-card {
          padding: 19px;
        }

        .card-top {
          display: flex;
          justify-content: space-between;
          align-items: flex-start;
          gap: 12px;
          margin-bottom: 20px;
          min-width: 0;
        }

        .card-top > div:first-child {
          min-width: 0;
        }

        .card-top h2 {
          margin: 0;
          font-size: 19px;
          line-height: 1.35;
          font-weight: 800;
          color: #123858;
        }

        .card-top p {
          margin: 5px 0 0;
          color: #7890a8;
          font-size: 11px;
          line-height: 1.6;
        }

        .edit-button,
        .outline-button {
          flex-shrink: 0;
          display: inline-flex;
          justify-content: center;
          align-items: center;
          gap: 6px;
          min-height: 37px;
          padding: 0 11px;
          border: 1px solid #d9e6f1;
          border-radius: 9px;
          background: #fff;
          color: #234d70;
          font-size: 10px;
          font-weight: 700;
          cursor: pointer;
          transition: all 0.2s ease;
        }

        .edit-button:hover,
        .outline-button:hover {
          border-color: #ff6900;
          color: #ff6900;
        }

        .edit-button.editing {
          color: #d65c00;
          border-color: #ffd6bd;
          background: #fff7f1;
        }

        /* Profile */

        .profile-preview {
          display: flex;
          align-items: center;
          gap: 17px;
          padding: 12px 0 20px;
          margin-bottom: 19px;
          border-bottom: 1px solid #edf2f6;
          min-width: 0;
        }

        .profile-photo-wrapper {
          position: relative;
          flex-shrink: 0;
        }

        .profile-photo {
          width: 100px;
          height: 100px;
          display: block;
          border-radius: 50%;
          object-fit: cover;
          border: 4px solid #ffffff;
          box-shadow: 0 5px 20px rgba(22, 57, 87, 0.14);
        }

        .camera-button {
          position: absolute;
          right: 0;
          bottom: 2px;
          width: 33px;
          height: 33px;
          display: flex;
          align-items: center;
          justify-content: center;
          border: 3px solid #ffffff;
          border-radius: 50%;
          background: #ffffff;
          color: #194b76;
          box-shadow: 0 3px 9px rgba(0,0,0,0.08);
          cursor: pointer;
        }

        .profile-preview-info {
          min-width: 0;
        }

        .profile-preview-info h3 {
          margin: 0;
          color: #102f4c;
          font-size: 19px;
          line-height: 1.4;
          font-weight: 800;
          overflow-wrap: anywhere;
        }

        .profile-preview-info p {
          margin: 5px 0 9px;
          font-size: 11px;
          color: #7890a8;
          overflow-wrap: anywhere;
        }

        .customer-tag,
        .primary-tag {
          display: inline-flex;
          align-items: center;
          padding: 5px 10px;
          border-radius: 20px;
          background: #fff1e7;
          color: #f36b0b;
          font-size: 9px;
          font-weight: 750;
        }

        .profile-form {
          display: grid;
          grid-template-columns: repeat(2, minmax(0, 1fr));
          gap: 14px 12px;
        }

        .settings-field {
          min-width: 0;
          display: flex;
          flex-direction: column;
          gap: 7px;
        }

        .settings-field label {
          font-size: 10px;
          color: #526f8a;
          font-weight: 700;
        }

        .settings-field input,
        .settings-field textarea {
          width: 100%;
          min-width: 0;
          padding: 11px 10px;
          border: 1px solid #dfe8f0;
          border-radius: 8px;
          outline: none;
          background: #f9fbfd;
          color: #234763;
          font-family: inherit;
          font-size: 11px;
          transition: border 0.2s ease, background 0.2s ease;
        }

        .settings-field input:focus,
        .settings-field textarea:focus {
          border-color: #ff9a54;
          background: #fff;
        }

        .settings-field input:disabled,
        .settings-field textarea:disabled {
          color: #617d96;
          background: #f8fafc;
          opacity: 1;
          cursor: default;
        }

        .settings-field textarea {
          resize: vertical;
          line-height: 1.6;
        }

        .full-field {
          grid-column: 1 / -1;
        }

        .input-with-icon {
          position: relative;
        }

        .input-with-icon > svg {
          position: absolute;
          left: 11px;
          top: 50%;
          transform: translateY(-50%);
          color: #8299ad;
          pointer-events: none;
        }

        .input-with-icon input {
          padding-left: 34px;
        }

        .primary-button {
          display: inline-flex;
          justify-content: center;
          align-items: center;
          gap: 8px;
          min-height: 41px;
          padding: 0 17px;
          margin-top: 17px;
          border: none;
          border-radius: 9px;
          background: linear-gradient(135deg, #ff780f, #ff6200);
          color: white;
          font-family: inherit;
          font-size: 11px;
          font-weight: 750;
          cursor: pointer;
          box-shadow: 0 5px 13px rgba(255, 105, 0, 0.15);
          transition: all 0.25s ease;
        }

        .primary-button:hover {
          box-shadow: 0 7px 18px rgba(255, 105, 0, 0.25);
          transform: translateY(-2px);
        }

        .save-profile {
          width: 100%;
        }

        /* Section heading */

        .settings-section-heading {
          display: flex;
          align-items: center;
          gap: 12px;
          min-width: 0;
          margin-bottom: 17px;
        }

        .section-heading-icon {
          width: 39px;
          height: 39px;
          flex-shrink: 0;
          display: flex;
          align-items: center;
          justify-content: center;
          border-radius: 50%;
          color: #194b76;
          background: #f1f6fa;
        }

        .settings-section-heading h3 {
          margin: 0;
          font-size: 15px;
          font-weight: 800;
          color: #153b5c;
        }

        .settings-section-heading p {
          margin: 4px 0 0;
          color: #8297aa;
          font-size: 10px;
          line-height: 1.5;
        }

        /* Toggles */

        .toggle-list {
          width: 100%;
        }

        .toggle-row {
          display: flex;
          align-items: center;
          gap: 11px;
          min-width: 0;
          padding: 12px 0;
          border-bottom: 1px solid #edf2f6;
        }

        .toggle-row:last-child {
          border-bottom: none;
        }

        .toggle-icon {
          width: 39px;
          height: 39px;
          flex-shrink: 0;
          display: flex;
          align-items: center;
          justify-content: center;
          border-radius: 50%;
          background: #f0f5fa;
          color: #315d80;
        }

        .toggle-copy {
          flex: 1;
          min-width: 0;
        }

        .toggle-copy h4 {
          margin: 0;
          font-size: 11px;
          font-weight: 750;
          color: #254866;
        }

        .toggle-copy p {
          margin: 4px 0 0;
          font-size: 9px;
          line-height: 1.5;
          color: #8599ad;
        }

        .settings-switch {
          position: relative;
          flex-shrink: 0;
          width: 38px;
          height: 21px;
          padding: 0;
          border: none;
          border-radius: 20px;
          background: #dce5ed;
          cursor: pointer;
          transition: background 0.25s ease;
        }

        .settings-switch span {
          position: absolute;
          top: 3px;
          left: 3px;
          width: 15px;
          height: 15px;
          border-radius: 50%;
          background: #fff;
          box-shadow: 0 1px 3px rgba(0,0,0,.13);
          transition: transform 0.25s ease;
        }

        .settings-switch.active {
          background: #ff6900;
        }

        .settings-switch.active span {
          transform: translateX(17px);
        }

        .notification-note {
          display: flex;
          align-items: flex-start;
          gap: 9px;
          margin-top: 16px;
          padding: 12px;
          border-radius: 9px;
          background: #f5f9fc;
          color: #55738e;
        }

        .notification-note svg {
          flex-shrink: 0;
        }

        .notification-note p {
          margin: 0;
          font-size: 9px;
          line-height: 1.6;
        }

        /* Security */

        .security-status {
          display: flex;
          align-items: center;
          gap: 11px;
          padding: 13px;
          border: 1px solid #d8f0e4;
          border-radius: 10px;
          background: #f3fbf7;
        }

        .security-status-icon {
          width: 40px;
          height: 40px;
          flex-shrink: 0;
          display: flex;
          align-items: center;
          justify-content: center;
          border-radius: 50%;
          background: #e0f5e9;
          color: #1b9b63;
        }

        .security-status h4,
        .payment-security h4,
        .privacy-info h4 {
          margin: 0;
          font-size: 11px;
          color: #214762;
          font-weight: 750;
        }

        .security-status p,
        .payment-security p,
        .privacy-info p {
          margin: 4px 0 0;
          color: #7d94a8;
          font-size: 9px;
          line-height: 1.6;
        }

        .status-pill {
          margin-left: auto;
          padding: 5px 9px;
          border-radius: 15px;
          background: #dff6e9;
          color: #178c58;
          font-size: 9px;
          font-weight: 750;
        }

        .subsection-title {
          margin: 23px 0 12px;
          font-size: 12px;
          color: #234662;
        }

        .password-fields {
          display: flex;
          flex-direction: column;
          gap: 12px;
        }

        .password-input {
          position: relative;
          display: flex;
          align-items: center;
        }

        .password-input input {
          padding-right: 42px;
        }

        .password-input button {
          position: absolute;
          right: 10px;
          display: flex;
          align-items: center;
          border: none;
          background: transparent;
          color: #7790a7;
          cursor: pointer;
        }

        .security-divider {
          height: 1px;
          margin: 20px 0 5px;
          background: #edf2f6;
        }

        /* Payments */

        .payment-list {
          display: flex;
          flex-direction: column;
          gap: 12px;
        }

        .payment-item {
          display: flex;
          align-items: center;
          gap: 12px;
          min-width: 0;
          padding: 14px;
          border: 1px solid #e1eaf2;
          border-radius: 11px;
          transition: border 0.2s ease;
        }

        .payment-item:hover {
          border-color: #ffbd94;
        }

        .payment-brand {
          width: 45px;
          height: 45px;
          flex-shrink: 0;
          display: flex;
          align-items: center;
          justify-content: center;
          border-radius: 9px;
          background: #f0f5fa;
          color: #244d72;
        }

        .payment-details {
          flex: 1;
          min-width: 0;
        }

        .payment-details h4 {
          margin: 0;
          font-size: 11px;
          color: #234662;
        }

        .payment-details p {
          margin: 5px 0 7px;
          font-size: 9px;
          color: #8095a8;
          overflow-wrap: anywhere;
        }

        .icon-action {
          width: 32px;
          height: 32px;
          flex-shrink: 0;
          display: flex;
          align-items: center;
          justify-content: center;
          border: none;
          border-radius: 8px;
          background: #fff3ed;
          color: #e66b32;
          cursor: pointer;
        }

        .payment-security,
        .privacy-info {
          display: flex;
          align-items: flex-start;
          gap: 11px;
          margin-top: 19px;
          padding: 14px;
          border-radius: 10px;
          background: #f3f8fc;
          color: #2d668c;
        }

        .payment-security > svg,
        .privacy-info > svg {
          flex-shrink: 0;
        }

        /* Privacy */

        .danger-button {
          display: inline-flex;
          align-items: center;
          gap: 8px;
          margin-top: 20px;
          min-height: 39px;
          padding: 0 13px;
          border: 1px solid #f5d6d2;
          border-radius: 8px;
          background: #fff7f6;
          color: #c64b40;
          font-size: 10px;
          font-weight: 700;
          cursor: pointer;
        }

        .danger-button:hover {
          background: #ffefed;
        }

        /* Notification message */

        .settings-toast {
          position: fixed;
          right: 25px;
          bottom: 25px;
          z-index: 9999;
          display: flex;
          align-items: center;
          gap: 9px;
          padding: 13px 18px;
          border: 1px solid #d3eddf;
          border-radius: 10px;
          background: #f0fbf4;
          color: #178a55;
          box-shadow: 0 8px 25px rgba(20, 50, 70, 0.12);
          font-size: 12px;
          font-weight: 650;
        }

        /* Responsive breakpoints */

        @media (max-width: 1250px) {
          .customer-settings {
            padding-left: 22px;
            padding-right: 22px;
          }

          .settings-layout {
            grid-template-columns: minmax(210px, 0.8fr) minmax(0, 1.2fr);
            gap: 15px;
          }

          .settings-sidebar {
            grid-column: 1;
            grid-row: 1 / span 2;
          }

          .profile-card {
            grid-column: 2;
          }

          .settings-layout > .settings-card:last-child {
            grid-column: 2;
          }
        }

        @media (max-width: 850px) {
          .settings-layout {
            grid-template-columns: minmax(0, 1fr);
          }

          .settings-sidebar,
          .profile-card,
          .settings-layout > .settings-card:last-child {
            grid-column: 1;
            grid-row: auto;
          }

          .settings-sidebar {
            display: grid;
            grid-template-columns: repeat(2, minmax(0, 1fr));
          }

          .settings-menu-item {
            padding: 10px;
          }

          .menu-copy p {
            font-size: 9px;
          }
        }

        @media (max-width: 550px) {
          .customer-settings {
            padding: 17px 12px 30px;
          }

          .settings-heading h1 {
            font-size: 23px;
          }

          .settings-heading p {
            font-size: 11px;
          }

          .settings-card {
            padding: 14px;
          }

          .settings-sidebar {
            grid-template-columns: minmax(0, 1fr);
          }

          .settings-menu-item {
            padding: 9px 11px;
          }

          .menu-icon {
            width: 37px;
            height: 37px;
          }

          .menu-copy h4 {
            font-size: 12px;
          }

          .card-top h2 {
            font-size: 16px;
          }

          .profile-preview {
            gap: 12px;
          }

          .profile-photo {
            width: 78px;
            height: 78px;
          }

          .profile-preview-info h3 {
            font-size: 16px;
          }

          .profile-form {
            grid-template-columns: minmax(0, 1fr);
          }

          .full-field {
            grid-column: auto;
          }

          .toggle-row {
            gap: 9px;
          }

          .toggle-icon {
            width: 35px;
            height: 35px;
          }

          .toggle-copy h4 {
            font-size: 10px;
          }

          .toggle-copy p {
            font-size: 8px;
          }

          .card-top {
            flex-wrap: wrap;
          }

          .settings-toast {
            left: 12px;
            right: 12px;
            bottom: 15px;
            justify-content: center;
          }
        }

        @media (prefers-reduced-motion: reduce) {
          .customer-settings *,
          .customer-settings *::before,
          .customer-settings *::after {
            scroll-behavior: auto !important;
            transition-duration: 0.01ms !important;
          }
        }
      `}</style>

      {/* PAGE HEADER */}

      <motion.div
        className="settings-heading"
        initial={{ opacity: 0, y: -12 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.4 }}
      >
        <h1>Account Settings</h1>
        <p>
          Manage your account, preferences and security settings.
        </p>
      </motion.div>

      {/* SETTINGS LAYOUT */}

      <div className="settings-layout">
        {/* SETTINGS NAVIGATION */}

        <motion.aside
          className="settings-sidebar"
          initial={{ opacity: 0, x: -15 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.45 }}
        >
          {menuItems.map((item, index) => {
            const Icon = item.icon;
            const active = activeSection === item.name;

            return (
              <motion.button
                key={item.name}
                className={`settings-menu-item ${
                  active ? "active" : ""
                }`}
                onClick={() => setActiveSection(item.name)}
                initial={{ opacity: 0, x: -10 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: index * 0.06 }}
                whileTap={{ scale: 0.98 }}
              >
                <div className="menu-icon">
                  <Icon size={19} />
                </div>

                <div className="menu-copy">
                  <h4>{item.name}</h4>
                  <p>{item.description}</p>
                </div>

                <ChevronRight
                  size={15}
                  color={active ? "#ff6900" : "#a3b4c3"}
                />
              </motion.button>
            );
          })}
        </motion.aside>

        {/* ACTIVE SETTINGS CONTENT */}

        <AnimatePresence mode="wait">
          {renderActiveSection()}
        </AnimatePresence>

        {/* RIGHT SIDE NOTIFICATIONS */}

        <motion.div
          className="settings-card"
          initial={{ opacity: 0, x: 15 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.45 }}
        >
          <SectionHeading
            icon={Bell}
            title="Notification Preferences"
            description="Choose what you want to be notified about."
          />

          <div className="toggle-list">
            {notificationItems.map((item) => (
              <ToggleRow
                key={item.key}
                icon={item.icon}
                title={item.title}
                description={item.description}
                checked={notifications[item.key]}
                onChange={() => toggleNotification(item.key)}
              />
            ))}
          </div>

          <div className="notification-note">
            <CheckCircle2 size={15} />
            <p>
              Your notification preferences are available whenever
              you need to update them.
            </p>
          </div>
        </motion.div>

        {/* RIGHT SIDE PRIVACY CARD */}

        <motion.div
          className="settings-card"
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.1 }}
        >
          <SectionHeading
            icon={Lock}
            title="Privacy & Security"
            description="Keep your account safe and your data private."
          />

          <ToggleRow
            icon={Eye}
            title="Profile Visibility"
            description="Allow vendors to view your profile."
            checked={privacy.profileVisibility}
            onChange={() => togglePrivacy("profileVisibility")}
          />

          <ToggleRow
            icon={Star}
            title="Public Reviews"
            description="Allow others to see your reviews."
            checked={privacy.showReviews}
            onChange={() => togglePrivacy("showReviews")}
          />

          <div className="privacy-info">
            <ShieldCheck size={19} />
            <div>
              <h4>Your data is important</h4>
              <p>
                Manage your privacy preferences and keep your
                CraftConnect account protected.
              </p>
            </div>
          </div>

          <button
            className="outline-button"
            style={{ marginTop: 15 }}
            onClick={() => setActiveSection("Privacy & Safety")}
          >
            Manage Privacy
            <ChevronRight size={14} />
          </button>
        </motion.div>
      </div>

      {/* SUCCESS MESSAGE */}

      <AnimatePresence>
        {showSuccess && (
          <motion.div
            className="settings-toast"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 20 }}
          >
            <CheckCircle2 size={18} />
            Changes saved successfully!
          </motion.div>
        )}
      </AnimatePresence>
    </main>
  );
};

export default CustomerSettings;
