
import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  Settings,
  LayoutGrid,
  Bell,
  ShieldCheck,
  Palette,
  CreditCard,
  Link,
  Cloud,
  FileText,
  SlidersHorizontal,
  RefreshCw,
  Database,
  Trash2,
  BarChart3,
  Image,
  Mail,
  Phone,
  Camera,
  Lock,
  Smartphone,
  Shield,
  ChevronDown,
  AlertCircle,
  Wrench,
  X,
  Save,
  RotateCcw,
  CheckCircle2,
} from "lucide-react";

// ==========================================
// ANIMATIONS
// ==========================================

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { staggerChildren: 0.07 },
  },
};

const itemVariants = {
  hidden: { opacity: 0, y: 18 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.4 },
  },
};

// ==========================================
// SETTINGS NAVIGATION
// ==========================================

const settingsNavigation = [
  { name: "General", icon: Settings },
  { name: "Platform", icon: LayoutGrid },
  { name: "Notifications", icon: Bell },
  { name: "Security", icon: ShieldCheck },
  { name: "Appearance", icon: Palette },
  { name: "Payment Settings", icon: CreditCard },
  { name: "Integrations", icon: Link },
  { name: "Backup & Restore", icon: Cloud },
  { name: "System Logs", icon: FileText },
];

// ==========================================
// DEFAULT SETTINGS
// ==========================================

const initialSettings = {
  platformName: "CRAFTINET",
  tagline: "Connect. Book. Grow.",
  supportEmail: "support@craftinet.com",
  supportPhone: "+234 801 234 5678",

  platformStatus: true,
  maintenanceMode: false,
  registrations: true,
  autoApproveVendors: false,

  emailNotifications: true,
  smsNotifications: true,
  pushNotifications: true,
  adminAlerts: true,

  twoFactor: true,
  sessionTimeout: "30 minutes",
  passwordPolicy: "Strong",
  loginAttempts: "5 attempts",

  paymentGateway: "Paystack",
  currency: "Nigerian Naira (NGN)",
  transactionFee: "2.5",

  darkMode: false,
  compactMode: false,
};

// ==========================================
// REUSABLE TOGGLE SWITCH
// ==========================================

const Toggle = ({ checked, onChange, disabled = false }) => {
  return (
    <button
      type="button"
      role="switch"
      aria-checked={checked}
      aria-label="Toggle setting"
      disabled={disabled}
      onClick={() => onChange(!checked)}
      style={{
        ...styles.toggle,
        background: checked ? "#ff7900" : "#d8dde5",
        cursor: disabled ? "not-allowed" : "pointer",
        opacity: disabled ? 0.6 : 1,
      }}
    >
      <motion.span
        animate={{ x: checked ? 21 : 2 }}
        transition={{ type: "spring", stiffness: 500, damping: 30 }}
        style={styles.toggleCircle}
      />
    </button>
  );
};

// ==========================================
// STATUS LABEL
// ==========================================

const Status = ({ active, activeText = "Enabled", inactiveText = "Disabled" }) => (
  <span
    style={{
      ...styles.status,
      background: active ? "#e3f8e8" : "#ffe7e7",
      color: active ? "#078b35" : "#df3636",
    }}
  >
    {active ? activeText : inactiveText}
  </span>
);

// ==========================================
// SECTION HEADING
// ==========================================

const SectionHeading = ({ icon: Icon, title, description }) => (
  <div style={styles.sectionHeading}>
    <div style={styles.sectionIcon}>
      <Icon size={25} strokeWidth={2.5} />
    </div>

    <div style={styles.sectionHeadingText}>
      <h3>{title}</h3>
      <p>{description}</p>
    </div>
  </div>
);

// ==========================================
// SETTING ROW
// ==========================================

const SettingRow = ({
  icon: Icon,
  title,
  description,
  children,
}) => (
  <div style={styles.settingRow}>
    <div style={styles.settingLeft}>
      {Icon && (
        <div style={styles.settingIcon}>
          <Icon size={18} />
        </div>
      )}

      <div style={styles.settingText}>
        <strong>{title}</strong>
        <span>{description}</span>
      </div>
    </div>

    <div style={styles.settingControl}>
      {children}
    </div>
  </div>
);

// ==========================================
// REUSABLE INPUT
// ==========================================

const InputField = ({
  label,
  value,
  onChange,
  icon: Icon,
  type = "text",
}) => (
  <div style={styles.fieldGroup}>
    <label style={styles.fieldLabel}>{label}</label>

    <div style={styles.inputWrapper}>
      {Icon && <Icon size={16} color="#17365e" />}

      <input
        type={type}
        value={value}
        onChange={onChange}
        style={{
          ...styles.input,
          ...(label === "Platform Name" ? { color: "#f97316", fontWeight: 700 } : {}),
        }}
      />
    </div>
  </div>
);

// ==========================================
// REUSABLE SELECT
// ==========================================

const SelectField = ({
  value,
  onChange,
  options,
  ariaLabel,
}) => (
  <div style={styles.selectWrapper}>
    <select
      aria-label={ariaLabel}
      value={value}
      onChange={(e) => onChange(e.target.value)}
      style={styles.select}
    >
      {options.map((option) => (
        <option key={option} value={option}>
          {option}
        </option>
      ))}
    </select>

    <ChevronDown
      size={16}
      color="#092a61"
      style={styles.selectIcon}
    />
  </div>
);

// ==========================================
// GENERAL SETTINGS
// ==========================================

const GeneralSettings = ({ settings, updateSetting }) => {
  const [logoName, setLogoName] = useState("");

  const handleLogoChange = (event) => {
    const file = event.target.files?.[0];

    if (file) {
      setLogoName(file.name);
    }
  };

  return (
    <motion.div
      variants={itemVariants}
      style={styles.card}
    >
      <SectionHeading
        icon={Settings}
        title="General Settings"
        description="Basic platform information and preferences."
      />

      <div style={styles.generalContent}>
        <div style={styles.logoColumn}>
          <div style={styles.logoPreview}>
            <Image size={75} color="#ff7900" strokeWidth={2.5} />
          </div>

          <label style={styles.changeLogoButton}>
            <Camera size={16} />
            Change Logo
            <input
              type="file"
              accept="image/*"
              onChange={handleLogoChange}
              hidden
            />
          </label>

          {logoName && (
            <span style={styles.fileName}>{logoName}</span>
          )}
        </div>

        <div style={styles.generalFields}>
          <InputField
            label="Platform Name"
            value={settings.platformName}
            onChange={(e) => updateSetting("platformName", e.target.value)}
          />

          <InputField
            label="Tagline"
            value={settings.tagline}
            onChange={(e) => updateSetting("tagline", e.target.value)}
          />

          <InputField
            label="Support Email"
            value={settings.supportEmail}
            type="email"
            icon={Mail}
            onChange={(e) => updateSetting("supportEmail", e.target.value)}
          />

          <InputField
            label="Support Phone"
            value={settings.supportPhone}
            icon={Phone}
            onChange={(e) => updateSetting("supportPhone", e.target.value)}
          />
        </div>
      </div>
    </motion.div>
  );
};

// ==========================================
// PLATFORM SETTINGS
// ==========================================

const PlatformSettings = ({ settings, updateSetting }) => {
  const platformOptions = [
    {
      title: "Platform Status",
      description: "Turn the platform on or off",
      key: "platformStatus",
      activeText: "Active",
      inactiveText: "Inactive",
    },
    {
      title: "Maintenance Mode",
      description: "Show maintenance page to users",
      key: "maintenanceMode",
      activeText: "On",
      inactiveText: "Off",
    },
    {
      title: "Allow New Registrations",
      description: "Let new users sign up",
      key: "registrations",
      activeText: "Enabled",
      inactiveText: "Disabled",
    },
    {
      title: "Auto-Approve Vendors",
      description: "Automatically approve vendor accounts",
      key: "autoApproveVendors",
      activeText: "Enabled",
      inactiveText: "Disabled",
    },
  ];

  return (
    <motion.div variants={itemVariants} style={styles.card}>
      <SectionHeading
        icon={SlidersHorizontal}
        title="Platform Settings"
        description="Configure platform behaviour and features."
      />

      <div style={styles.settingsList}>
        {platformOptions.map((item) => (
          <SettingRow
            key={item.key}
            title={item.title}
            description={item.description}
          >
            <Toggle
              checked={settings[item.key]}
              onChange={(value) => updateSetting(item.key, value)}
            />

            <Status
              active={settings[item.key]}
              activeText={item.activeText}
              inactiveText={item.inactiveText}
            />
          </SettingRow>
        ))}
      </div>
    </motion.div>
  );
};

// ==========================================
// NOTIFICATION SETTINGS
// ==========================================

const NotificationSettings = ({ settings, updateSetting }) => {
  const notificationOptions = [
    {
      title: "Email Notifications",
      description: "Send important updates via email",
      icon: Mail,
      key: "emailNotifications",
    },
    {
      title: "SMS Notifications",
      description: "Send alerts via SMS",
      icon: Smartphone,
      key: "smsNotifications",
    },
    {
      title: "Push Notifications",
      description: "Send push notifications to users",
      icon: Bell,
      key: "pushNotifications",
    },
    {
      title: "Admin Alerts",
      description: "Get instant alerts for critical activities",
      icon: Bell,
      key: "adminAlerts",
    },
  ];

  return (
    <motion.div variants={itemVariants} style={styles.card}>
      <SectionHeading
        icon={Bell}
        title="Notification Settings"
        description="Manage notification preferences."
      />

      <div style={styles.settingsList}>
        {notificationOptions.map((item) => (
          <SettingRow
            key={item.key}
            icon={item.icon}
            title={item.title}
            description={item.description}
          >
            <Toggle
              checked={settings[item.key]}
              onChange={(value) => updateSetting(item.key, value)}
            />

            <Status active={settings[item.key]} />
          </SettingRow>
        ))}
      </div>
    </motion.div>
  );
};

// ==========================================
// SECURITY SETTINGS
// ==========================================

const SecuritySettings = ({ settings, updateSetting }) => (
  <motion.div variants={itemVariants} style={styles.card}>
    <SectionHeading
      icon={ShieldCheck}
      title="Security Settings"
      description="Enhance platform security."
    />

    <div style={styles.settingsList}>
      <SettingRow
        icon={Lock}
        title="Two-Factor Authentication (2FA)"
        description="Require 2FA for admin login"
      >
        <Toggle
          checked={settings.twoFactor}
          onChange={(value) => updateSetting("twoFactor", value)}
        />

        <Status active={settings.twoFactor} />
      </SettingRow>

      <SettingRow
        icon={Link}
        title="Session Timeout"
        description="Auto logout after inactivity"
      >
        <SelectField
          ariaLabel="Session timeout"
          value={settings.sessionTimeout}
          onChange={(value) => updateSetting("sessionTimeout", value)}
          options={["15 minutes", "30 minutes", "1 hour", "2 hours"]}
        />
      </SettingRow>

      <SettingRow
        icon={Lock}
        title="Password Policy"
        description="Enforce strong passwords"
      >
        <SelectField
          ariaLabel="Password policy"
          value={settings.passwordPolicy}
          onChange={(value) => updateSetting("passwordPolicy", value)}
          options={["Basic", "Medium", "Strong", "Very Strong"]}
        />
      </SettingRow>

      <SettingRow
        icon={Shield}
        title="Login Attempts"
        description="Lock account after failed attempts"
      >
        <SelectField
          ariaLabel="Maximum login attempts"
          value={settings.loginAttempts}
          onChange={(value) => updateSetting("loginAttempts", value)}
          options={["3 attempts", "5 attempts", "10 attempts"]}
        />
      </SettingRow>
    </div>
  </motion.div>
);

// ==========================================
// PAYMENT SETTINGS
// ==========================================

const PaymentSettings = ({ settings, updateSetting }) => (
  <motion.div variants={itemVariants} style={styles.card}>
    <SectionHeading
      icon={CreditCard}
      title="Payment Settings"
      description="Configure payment gateway and settings."
    />

    <div style={styles.settingsList}>
      <SettingRow
        icon={CreditCard}
        title="Payment Gateway"
        description="Choose your preferred gateway"
      >
        <SelectField
          ariaLabel="Payment gateway"
          value={settings.paymentGateway}
          onChange={(value) => updateSetting("paymentGateway", value)}
          options={["Paystack", "Flutterwave", "Stripe"]}
        />
      </SettingRow>

      <SettingRow
        icon={WalletIcon}
        title="Currency"
        description="Platform currency"
      >
        <SelectField
          ariaLabel="Platform currency"
          value={settings.currency}
          onChange={(value) => updateSetting("currency", value)}
          options={[
            "Nigerian Naira (NGN)",
            "US Dollar (USD)",
            "British Pound (GBP)",
            "Euro (EUR)",
          ]}
        />
      </SettingRow>

      <SettingRow
        icon={Shield}
        title="Transaction Fee"
        description="Set platform transaction fee (%)"
      >
        <div style={styles.feeInput}>
          <input
            type="number"
            min="0"
            max="100"
            step="0.1"
            value={settings.transactionFee}
            onChange={(e) =>
              updateSetting("transactionFee", e.target.value)
            }
            style={styles.feeInputField}
          />
          <span>%</span>
        </div>
      </SettingRow>
    </div>
  </motion.div>
);

function WalletIcon({ size = 18 }) {
  return <CreditCard size={size} />;
}

// ==========================================
// SYSTEM TOOLS
// ==========================================

const SystemTools = () => {
  const [activeTool, setActiveTool] = useState("");
  const [toolMessage, setToolMessage] = useState("");

  const tools = [
    {
      title: "Backup Database",
      description: "Create a backup of your data",
      icon: Database,
      color: "#ff7900",
      action: "Backup",
    },
    {
      title: "Clear Cache",
      description: "Clear system cache",
      icon: RefreshCw,
      color: "#0ba53c",
      action: "Cache",
    },
    {
      title: "Generate Report",
      description: "Download platform report",
      icon: BarChart3,
      color: "#8055e8",
      action: "Report",
    },
    {
      title: "Clear Logs",
      description: "Remove old logs",
      icon: Trash2,
      color: "#ff3434",
      action: "Logs",
    },
  ];

  const handleTool = (tool) => {
    setActiveTool(tool.action);

    if (tool.action === "Report") {
      const report = [
        "CRAFTINET Platform Report",
        `Generated: ${new Date().toLocaleString()}`,
        "Platform: CRAFTINET",
        "Status: Active",
        "Report generated from Admin Settings.",
      ].join("\n");

      const blob = new Blob([report], { type: "text/plain" });
      const url = URL.createObjectURL(blob);
      const anchor = document.createElement("a");

      anchor.href = url;
      anchor.download = "craftinet-platform-report.txt";
      anchor.click();

      URL.revokeObjectURL(url);
      setToolMessage("Report downloaded successfully.");
    } else {
      setToolMessage(
        `${tool.title} requires connection to your backend system.`
      );
    }

    setTimeout(() => {
      setActiveTool("");
      setToolMessage("");
    }, 3500);
  };

  return (
    <motion.div variants={itemVariants} style={styles.card}>
      <SectionHeading
        icon={Wrench}
        title="System Tools"
        description="Tools to manage your platform."
      />

      <div style={styles.toolsGrid}>
        {tools.map((tool) => {
          const Icon = tool.icon;

          return (
            <motion.button
              key={tool.title}
              type="button"
              whileHover={{ y: -4, boxShadow: "0 8px 20px rgba(0,0,0,0.08)" }}
              whileTap={{ scale: 0.97 }}
              onClick={() => handleTool(tool)}
              style={styles.toolCard}
            >
              <Icon
                size={25}
                color={tool.color}
                strokeWidth={2.5}
              />

              <strong>{tool.title}</strong>
              <span>{tool.description}</span>

              {activeTool === tool.action && (
                <span style={styles.toolLoading}>
                  Processing...
                </span>
              )}
            </motion.button>
          );
        })}
      </div>

      <AnimatePresence>
        {toolMessage && (
          <motion.div
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0 }}
            style={styles.toolMessage}
          >
            <AlertCircle size={16} />
            {toolMessage}
          </motion.div>
        )}
      </AnimatePresence>
    </motion.div>
  );
};

// ==========================================
// ADDITIONAL SETTINGS PAGES
// ==========================================

const AdditionalSettings = ({ activeTab, settings, updateSetting }) => {
  const pageInfo = {
    Appearance: {
      icon: Palette,
      title: "Appearance Settings",
      description: "Customize how your admin dashboard looks.",
    },
    Integrations: {
      icon: Link,
      title: "Integrations",
      description: "Manage third-party services and integrations.",
    },
    "Backup & Restore": {
      icon: Cloud,
      title: "Backup & Restore",
      description: "Manage your platform data backups.",
    },
    "System Logs": {
      icon: FileText,
      title: "System Logs",
      description: "Monitor platform activities and system events.",
    },
  };

  const info = pageInfo[activeTab] || pageInfo.Appearance;
  const Icon = info.icon;

  return (
    <motion.div
      variants={itemVariants}
      style={styles.additionalCard}
    >
      <SectionHeading
        icon={Icon}
        title={info.title}
        description={info.description}
      />

      {activeTab === "Appearance" && (
        <div style={styles.additionalOptions}>
          <SettingRow
            icon={Palette}
            title="Dark Mode"
            description="Enable dark appearance for your dashboard"
          >
            <Toggle
              checked={settings.darkMode}
              onChange={(value) => updateSetting("darkMode", value)}
            />
            <Status active={settings.darkMode} />
          </SettingRow>

          <SettingRow
            icon={LayoutGrid}
            title="Compact Mode"
            description="Use a more compact dashboard layout"
          >
            <Toggle
              checked={settings.compactMode}
              onChange={(value) => updateSetting("compactMode", value)}
            />
            <Status active={settings.compactMode} />
          </SettingRow>
        </div>
      )}

      {activeTab === "Integrations" && (
        <div style={styles.integrationList}>
          {["Paystack", "Flutterwave", "Email Service", "SMS Gateway"].map(
            (name) => (
              <div key={name} style={styles.integrationItem}>
                <div>
                  <strong>{name}</strong>
                  <span>Third-party service integration</span>
                </div>
                <Status active={name === "Paystack"} />
              </div>
            )
          )}
        </div>
      )}

      {activeTab === "Backup & Restore" && (
        <div style={styles.backupContent}>
          <Database size={48} color="#ff7900" />
          <h3>Protect Your Platform Data</h3>
          <p>
            Create and manage database backups to protect important
            <span className="text-orange-500">CRAFTINET</span> information.
          </p>
          <p style={styles.backendNotice}>
            Backup and restore operations require backend integration.
          </p>
        </div>
      )}

      {activeTab === "System Logs" && (
        <div style={styles.logList}>
          {[
            ["Admin login", "Successful administrator login", "Today"],
            ["Settings updated", "Platform settings modified", "Today"],
            ["Vendor registration", "New vendor account registered", "Yesterday"],
            ["Payment received", "Payment transaction completed", "Yesterday"],
          ].map(([title, description, time]) => (
            <div key={title} style={styles.logItem}>
              <CheckCircle2 size={20} color="#0ba53c" />
              <div>
                <strong>{title}</strong>
                <span>{description}</span>
              </div>
              <small>{time}</small>
            </div>
          ))}
        </div>
      )}
    </motion.div>
  );
};

// ==========================================
// MAIN ADMIN SETTINGS COMPONENT
// ==========================================

const AdminSettings = () => {
  const [activeTab, setActiveTab] = useState("General");
  const [settings, setSettings] = useState(initialSettings);
  const [saved, setSaved] = useState(false);
  const [showReset, setShowReset] = useState(false);
  const [search, setSearch] = useState("");

  const updateSetting = (key, value) => {
    setSettings((previous) => ({
      ...previous,
      [key]: value,
    }));

    setSaved(false);
  };

  const resetSettings = () => {
    setSettings({ ...initialSettings });
    setActiveTab("General");
    setShowReset(false);
    setSaved(false);
  };

  const saveSettings = () => {
    // Replace this with your API request when connecting the backend.
    setSaved(true);
  };

  const filteredNavigation = settingsNavigation.filter((item) =>
    item.name.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="admin-settings" style={styles.page}>
      <style>{`
        .admin-settings,
        .admin-settings * {
          box-sizing: border-box;
        }

        .admin-settings button,
        .admin-settings input,
        .admin-settings select {
          font-family: inherit;
        }

        .admin-settings button {
          -webkit-tap-highlight-color: transparent;
        }

        .admin-settings input:focus,
        .admin-settings select:focus {
          outline: none;
          border-color: #ff7900 !important;
          box-shadow: 0 0 0 3px rgba(255,121,0,0.08);
        }

        .admin-settings .settings-nav-item:hover {
          background: #fff4e9;
          color: #ff7900;
        }

        .admin-settings .settings-save:hover {
          background: #e86c00 !important;
          transform: translateY(-2px);
        }

        .admin-settings .settings-reset:hover {
          background: #fff5ed;
        }

        .admin-settings .settings-nav-item {
          transition: all 0.2s ease;
        }

        @media (max-width: 1150px) {
          .settings-layout {
            grid-template-columns: 190px minmax(0, 1fr) !important;
          }

          .settings-content-grid {
            grid-template-columns: 1fr !important;
          }

          .settings-tools-grid {
            grid-template-columns: repeat(2, minmax(0, 1fr)) !important;
          }
        }

        @media (max-width: 750px) {
          .settings-page {
            padding: 16px 12px !important;
          }

          .settings-header {
            align-items: flex-start !important;
            flex-direction: column !important;
          }

          .settings-layout {
            grid-template-columns: 1fr !important;
          }

          .settings-navigation {
            display: grid !important;
            grid-template-columns: repeat(3, minmax(0, 1fr));
            gap: 5px !important;
          }

          .settings-nav-item {
            justify-content: center !important;
            padding: 10px 5px !important;
            font-size: 11px !important;
            gap: 5px !important;
          }

          .settings-nav-item svg {
            width: 16px;
            height: 16px;
          }

          .settings-general-content {
            grid-template-columns: 1fr !important;
          }

          .settings-logo-column {
            flex-direction: row !important;
            justify-content: flex-start !important;
          }

          .settings-save-row {
            align-items: stretch !important;
            flex-direction: column !important;
          }

          .settings-save-row button {
            width: 100%;
          }
        }

        @media (max-width: 480px) {
          .settings-navigation {
            grid-template-columns: repeat(2, minmax(0, 1fr));
          }

          .settings-card {
            padding: 15px !important;
          }

          .settings-section-heading h3 {
            font-size: 15px !important;
          }

          .settings-section-heading p {
            font-size: 11px !important;
          }

          .settings-setting-row {
            align-items: flex-start !important;
            flex-direction: column !important;
            gap: 9px !important;
            padding: 12px 0 !important;
          }

          .settings-setting-control {
            width: 100%;
            justify-content: flex-end !important;
          }

          .settings-tools-grid {
            grid-template-columns: repeat(2, minmax(0, 1fr)) !important;
          }

          .settings-field-group {
            min-width: 0;
          }

          .settings-input {
            font-size: 12px !important;
          }
        }
      `}</style>

      <div className="settings-page" style={styles.pageContent}>
        {/* HEADER */}

        <motion.div
          initial={{ opacity: 0, y: -15 }}
          animate={{ opacity: 1, y: 0 }}
          style={styles.header}
          className="settings-header"
        >
          <div>
            <div style={styles.breadcrumb}>
              SETTINGS <span>•</span> ADMIN
              <i />
            </div>

            <h1 style={styles.pageTitle}>Admin Settings</h1>

            <p style={styles.pageDescription}>
              Manage platform settings, preferences and system configuration.
            </p>
          </div>

          <div style={styles.headerButtons}>
            <button
              className="settings-reset"
              onClick={() => setShowReset(true)}
              style={styles.resetButton}
            >
              <RotateCcw size={17} />
              Reset to Default
            </button>
          </div>
        </motion.div>

        {/* SETTINGS LAYOUT */}

        <div className="settings-layout" style={styles.mainLayout}>
          {/* INTERNAL SETTINGS NAVIGATION */}

          <motion.aside
            initial={{ opacity: 0, x: -15 }}
            animate={{ opacity: 1, x: 0 }}
            style={styles.navigationCard}
            className="settings-navigation"
          >
            {settingsNavigation.length > 5 && (
              <div style={styles.navSearch}>
                <input
                  type="text"
                  placeholder="Find settings..."
                  value={search}
                  onChange={(e) => setSearch(e.target.value)}
                  style={styles.navSearchInput}
                />
              </div>
            )}

            {filteredNavigation.map((item) => {
              const Icon = item.icon;
              const active = activeTab === item.name;

              return (
                <motion.button
                  key={item.name}
                  whileTap={{ scale: 0.97 }}
                  onClick={() => setActiveTab(item.name)}
                  className="settings-nav-item"
                  style={{
                    ...styles.navItem,
                    ...(active ? styles.activeNavItem : {}),
                  }}
                >
                  <Icon size={20} strokeWidth={2.2} />
                  <span>{item.name}</span>
                </motion.button>
              );
            })}
          </motion.aside>

          {/* SETTINGS CONTENT */}

          <main style={styles.settingsMain}>
            <AnimatePresence mode="wait">
              <motion.div
                key={activeTab}
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -8 }}
                transition={{ duration: 0.25 }}
                variants={containerVariants}
                style={styles.contentGrid}
                className="settings-content-grid"
              >
                {activeTab === "General" && (
                  <>
                    <GeneralSettings
                      settings={settings}
                      updateSetting={updateSetting}
                    />

                    <PlatformSettings
                      settings={settings}
                      updateSetting={updateSetting}
                    />

                    <NotificationSettings
                      settings={settings}
                      updateSetting={updateSetting}
                    />

                    <SecuritySettings
                      settings={settings}
                      updateSetting={updateSetting}
                    />

                    <PaymentSettings
                      settings={settings}
                      updateSetting={updateSetting}
                    />

                    <SystemTools />
                  </>
                )}

                {activeTab === "Platform" && (
                  <PlatformSettings
                    settings={settings}
                    updateSetting={updateSetting}
                  />
                )}

                {activeTab === "Notifications" && (
                  <NotificationSettings
                    settings={settings}
                    updateSetting={updateSetting}
                  />
                )}

                {activeTab === "Security" && (
                  <SecuritySettings
                    settings={settings}
                    updateSetting={updateSetting}
                  />
                )}

                {activeTab === "Payment Settings" && (
                  <PaymentSettings
                    settings={settings}
                    updateSetting={updateSetting}
                  />
                )}

                {[
                  "Appearance",
                  "Integrations",
                  "Backup & Restore",
                  "System Logs",
                ].includes(activeTab) && (
                  <AdditionalSettings
                    activeTab={activeTab}
                    settings={settings}
                    updateSetting={updateSetting}
                  />
                )}
              </motion.div>
            </AnimatePresence>

            {/* SAVE SETTINGS */}

            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              style={styles.saveRow}
              className="settings-save-row"
            >
              <div style={styles.saveMessage}>
                {saved ? (
                  <>
                    <CheckCircle2 size={18} color="#0ba53c" />
                    <span style={{ color: "#0ba53c" }}>
                      Settings saved successfully.
                    </span>
                  </>
                ) : (
                  <>
                    <AlertCircle size={17} color="#8b98a9" />
                    <span>Remember to save your changes.</span>
                  </>
                )}
              </div>

              <button
                onClick={saveSettings}
                className="settings-save"
                style={styles.saveButton}
              >
                <Save size={17} />
                Save Changes
              </button>
            </motion.div>
          </main>
        </div>
      </div>

      {/* RESET CONFIRMATION MODAL */}

      <AnimatePresence>
        {showReset && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            style={styles.modalOverlay}
            onMouseDown={(e) => {
              if (e.target === e.currentTarget) {
                setShowReset(false);
              }
            }}
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.9, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.9 }}
              style={styles.modal}
            >
              <button
                onClick={() => setShowReset(false)}
                style={styles.modalClose}
              >
                <X size={19} />
              </button>

              <div style={styles.modalIcon}>
                <RotateCcw size={27} color="#ff7900" />
              </div>

              <h3>Reset Settings?</h3>

              <p>
                Are you sure you want to restore all settings to their
                default values? Your current changes will be lost.
              </p>

              <div style={styles.modalButtons}>
                <button
                  onClick={() => setShowReset(false)}
                  style={styles.cancelButton}
                >
                  Cancel
                </button>

                <button
                  onClick={resetSettings}
                  style={styles.confirmButton}
                >
                  Yes, Reset
                </button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

// ==========================================
// INLINE STYLES
// ==========================================

const styles = {
  page: {
    width: "100%",
    minHeight: "100%",
    background: "#fffaf6",
    color: "#092a61",
    fontFamily: "'Inter', 'Segoe UI', sans-serif",
    overflowX: "hidden",
  },

  pageContent: {
    maxWidth: "1800px",
    width: "100%",
    margin: "0 auto",
    padding: "24px 20px 35px",
  },

  // HEADER

  header: {
    display: "flex",
    justifyContent: "space-between",
    alignItems: "flex-end",
    gap: "20px",
    marginBottom: "16px",
  },

  breadcrumb: {
    display: "flex",
    alignItems: "center",
    gap: "7px",
    color: "#ff7900",
    fontSize: "12px",
    fontWeight: 800,
    marginBottom: "5px",
  },

  pageTitle: {
    fontSize: "29px",
    fontWeight: 800,
    letterSpacing: "-0.7px",
    margin: 0,
    color: "#092a61",
  },

  pageDescription: {
    color: "#31547b",
    fontSize: "14px",
    margin: "3px 0 0",
  },

  headerButtons: {
    display: "flex",
    gap: "10px",
  },

  resetButton: {
    display: "flex",
    alignItems: "center",
    gap: "9px",
    background: "#fff",
    border: "1px solid #f0e9e3",
    borderRadius: "25px",
    padding: "11px 17px",
    color: "#092a61",
    fontWeight: 700,
    fontSize: "12px",
    cursor: "pointer",
    boxShadow: "0 3px 12px rgba(0,0,0,0.03)",
    whiteSpace: "nowrap",
  },

  // MAIN LAYOUT

  mainLayout: {
    display: "grid",
    gridTemplateColumns: "200px minmax(0, 1fr)",
    gap: "12px",
    alignItems: "start",
  },

  navigationCard: {
    display: "flex",
    flexDirection: "column",
    gap: "3px",
    background: "#fff",
    border: "1px solid #f4eee9",
    borderRadius: "17px",
    padding: "12px 7px",
    boxShadow: "0 4px 15px rgba(30,50,80,0.025)",
  },

  navSearch: {
    padding: "4px 5px 10px",
  },

  navSearchInput: {
    width: "100%",
    border: "1px solid #edf0f3",
    borderRadius: "9px",
    padding: "9px",
    fontSize: "12px",
    color: "#092a61",
    outline: "none",
  },

  navItem: {
    width: "100%",
    minHeight: "43px",
    display: "flex",
    alignItems: "center",
    gap: "12px",
    border: "none",
    borderRadius: "12px",
    background: "transparent",
    padding: "10px 14px",
    color: "#092a61",
    fontSize: "13px",
    fontWeight: 600,
    textAlign: "left",
    cursor: "pointer",
  },

  activeNavItem: {
    background: "#ff7900",
    color: "#fff",
    boxShadow: "0 4px 10px rgba(255,121,0,0.16)",
  },

  // CONTENT GRID

  settingsMain: {
    minWidth: 0,
  },

  contentGrid: {
    display: "grid",
    gridTemplateColumns: "repeat(2, minmax(0, 1fr))",
    gap: "10px",
    alignItems: "stretch",
  },

  card: {
    minWidth: 0,
    background: "#fff",
    border: "1px solid #f4eee9",
    borderRadius: "17px",
    padding: "15px 17px",
    boxShadow: "0 4px 15px rgba(30,50,80,0.025)",
  },

  // SECTION HEADING

  sectionHeading: {
    display: "flex",
    alignItems: "flex-start",
    gap: "11px",
    marginBottom: "13px",
  },

  sectionIcon: {
    width: "32px",
    height: "32px",
    minWidth: "32px",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    color: "#ff7900",
  },

  sectionHeadingText: {
    minWidth: 0,
  },

  // General content

  generalContent: {
    display: "grid",
    gridTemplateColumns: "155px minmax(0, 1fr)",
    gap: "17px",
    alignItems: "center",
  },

  logoColumn: {
    display: "flex",
    flexDirection: "column",
    alignItems: "center",
    gap: "8px",
  },

  logoPreview: {
    width: "125px",
    height: "125px",
    display: "flex",
    justifyContent: "center",
    alignItems: "center",
    borderRadius: "23px",
    background: "linear-gradient(145deg, #fff0e4, #fff8f1)",
  },

  changeLogoButton: {
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    gap: "7px",
    border: "1px solid #eee",
    borderRadius: "22px",
    padding: "8px 13px",
    background: "#fff",
    color: "#092a61",
    fontSize: "11px",
    fontWeight: 700,
    cursor: "pointer",
    whiteSpace: "nowrap",
  },

  fileName: {
    fontSize: "10px",
    color: "#718096",
    textAlign: "center",
    overflowWrap: "anywhere",
  },

  generalFields: {
    display: "flex",
    flexDirection: "column",
    gap: "9px",
    minWidth: 0,
  },

  fieldGroup: {
    display: "flex",
    flexDirection: "column",
    gap: "4px",
    minWidth: 0,
  },

  fieldLabel: {
    color: "#092a61",
    fontSize: "12px",
    fontWeight: 700,
  },

  inputWrapper: {
    display: "flex",
    alignItems: "center",
    gap: "8px",
    border: "1px solid #e4e9ef",
    borderRadius: "9px",
    padding: "0 10px",
    height: "34px",
    minWidth: 0,
  },

  input: {
    border: "none",
    outline: "none",
    width: "100%",
    minWidth: 0,
    background: "transparent",
    color: "#092a61",
    fontSize: "12px",
    fontWeight: 500,
  },

  // SETTING ROWS

  settingsList: {
    display: "flex",
    flexDirection: "column",
  },

  settingRow: {
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center",
    gap: "10px",
    minHeight: "49px",
    padding: "7px 0",
    borderBottom: "1px solid #f0f2f5",
  },

  settingLeft: {
    display: "flex",
    alignItems: "center",
    gap: "9px",
    flex: 1,
    minWidth: 0,
  },

  settingIcon: {
    width: "29px",
    height: "29px",
    minWidth: "29px",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    borderRadius: "50%",
    background: "#f3f6fa",
    color: "#092a61",
  },

  settingText: {
    display: "flex",
    flexDirection: "column",
    gap: "3px",
    minWidth: 0,
  },

  settingControl: {
    display: "flex",
    alignItems: "center",
    justifyContent: "flex-end",
    gap: "10px",
    flexShrink: 0,
  },

  toggle: {
    width: "43px",
    height: "25px",
    minWidth: "43px",
    border: "none",
    borderRadius: "30px",
    padding: "2px 0",
    display: "flex",
    alignItems: "center",
    position: "relative",
  },

  toggleCircle: {
    width: "21px",
    height: "21px",
    borderRadius: "50%",
    background: "#fff",
    display: "block",
    boxShadow: "0 1px 3px rgba(0,0,0,0.18)",
  },

  status: {
    minWidth: "75px",
    padding: "6px 9px",
    borderRadius: "20px",
    fontSize: "11px",
    fontWeight: 700,
    textAlign: "center",
    whiteSpace: "nowrap",
  },

  selectWrapper: {
    position: "relative",
    minWidth: "145px",
  },

  select: {
    width: "100%",
    appearance: "none",
    border: "1px solid #e3e8ef",
    background: "#fff",
    borderRadius: "9px",
    padding: "8px 28px 8px 10px",
    color: "#092a61",
    fontSize: "12px",
    fontWeight: 600,
    cursor: "pointer",
  },

  selectIcon: {
    position: "absolute",
    right: "9px",
    top: "50%",
    transform: "translateY(-50%)",
    pointerEvents: "none",
  },

  feeInput: {
    display: "flex",
    alignItems: "center",
    width: "145px",
    height: "34px",
    border: "1px solid #e3e8ef",
    borderRadius: "9px",
    overflow: "hidden",
  },

  feeInputField: {
    flex: 1,
    width: "100%",
    minWidth: 0,
    border: "none",
    outline: "none",
    padding: "8px 10px",
    color: "#092a61",
    fontSize: "12px",
    fontWeight: 600,
  },

  // SYSTEM TOOLS

  toolsGrid: {
    display: "grid",
    gridTemplateColumns: "repeat(4, minmax(0, 1fr))",
    gap: "9px",
  },

  toolCard: {
    minWidth: 0,
    minHeight: "105px",
    display: "flex",
    flexDirection: "column",
    alignItems: "center",
    justifyContent: "center",
    gap: "7px",
    padding: "10px 6px",
    background: "linear-gradient(145deg, #fff, #fff6ef)",
    border: "1px solid #e9edf1",
    borderRadius: "13px",
    cursor: "pointer",
    boxShadow: "0 2px 5px rgba(0,0,0,0.03)",
  },

  toolLoading: {
    color: "#ff7900",
    fontSize: "10px",
    fontWeight: 700,
  },

  toolMessage: {
    display: "flex",
    alignItems: "center",
    gap: "8px",
    padding: "10px",
    marginTop: "10px",
    background: "#fff4e8",
    color: "#995000",
    borderRadius: "9px",
    fontSize: "11px",
  },

  // ADDITIONAL SETTINGS

  additionalCard: {
    gridColumn: "1 / -1",
    background: "#fff",
    border: "1px solid #f4eee9",
    borderRadius: "17px",
    padding: "20px",
    minHeight: "260px",
  },

  additionalOptions: {
    maxWidth: "700px",
  },

  integrationList: {
    display: "flex",
    flexDirection: "column",
    gap: "10px",
    maxWidth: "650px",
  },

  integrationItem: {
    display: "flex",
    alignItems: "center",
    justifyContent: "space-between",
    padding: "14px",
    background: "#fffaf6",
    borderRadius: "10px",
  },

  backupContent: {
    textAlign: "center",
    padding: "30px 10px",
  },

  backendNotice: {
    color: "#b66b17",
    fontSize: "12px",
  },

  logList: {
    display: "flex",
    flexDirection: "column",
  },

  logItem: {
    display: "flex",
    alignItems: "center",
    gap: "12px",
    padding: "15px 5px",
    borderBottom: "1px solid #edf0f3",
  },

  // SAVE BUTTON

  saveRow: {
    display: "flex",
    alignItems: "center",
    justifyContent: "space-between",
    gap: "15px",
    padding: "15px 4px 0",
  },

  saveMessage: {
    display: "flex",
    alignItems: "center",
    gap: "7px",
    color: "#718096",
    fontSize: "12px",
  },

  saveButton: {
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    gap: "8px",
    padding: "12px 22px",
    border: "none",
    borderRadius: "10px",
    background: "#ff7900",
    color: "#fff",
    fontSize: "13px",
    fontWeight: 700,
    cursor: "pointer",
    transition: "all 0.2s ease",
  },

  // RESET MODAL

  modalOverlay: {
    position: "fixed",
    inset: 0,
    zIndex: 1000,
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    padding: "20px",
    background: "rgba(4,20,43,0.48)",
    backdropFilter: "blur(4px)",
  },

  modal: {
    position: "relative",
    width: "100%",
    maxWidth: "400px",
    padding: "30px 25px",
    borderRadius: "20px",
    background: "#fff",
    textAlign: "center",
    boxShadow: "0 20px 60px rgba(0,0,0,0.18)",
  },

  modalClose: {
    position: "absolute",
    right: "15px",
    top: "15px",
    border: "none",
    background: "transparent",
    color: "#718096",
    cursor: "pointer",
  },

  modalIcon: {
    width: "58px",
    height: "58px",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    margin: "0 auto 15px",
    borderRadius: "50%",
    background: "#fff0e3",
  },

  modalButtons: {
    display: "flex",
    gap: "10px",
    marginTop: "22px",
  },

  cancelButton: {
    flex: 1,
    padding: "12px",
    border: "1px solid #e5e9ef",
    background: "#fff",
    borderRadius: "9px",
    color: "#092a61",
    fontWeight: 700,
    cursor: "pointer",
  },

  confirmButton: {
    flex: 1,
    padding: "12px",
    border: "none",
    background: "#ff7900",
    borderRadius: "9px",
    color: "#fff",
    fontWeight: 700,
    cursor: "pointer",
  },
};

export default AdminSettings;
