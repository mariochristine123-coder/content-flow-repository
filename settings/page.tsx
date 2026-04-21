"use client";
import { useEffect, useRef, useState } from "react";
import { useSearchParams } from "next/navigation";
import {
  User, Lock, Bell as BellIcon, Globe, Palette, Shield,
  ChevronRight, Check, Eye, EyeOff, Smartphone, Key, Trash2,
  Github, Slack, Chrome, Zap, Moon, Sun, Languages,
} from "lucide-react";
import { useTheme } from "@/lib/ThemeContext";
import { useAuth } from "@/lib/AuthContext";
import { HeaderActions } from "@/components/layout/HeaderActions";

const settingsSections = [
  { id: "profile",       icon: User,    label: "Profile",       desc: "Personal information & avatar" },
  { id: "security",      icon: Lock,    label: "Security",      desc: "Password & two-factor auth" },
  { id: "notifications", icon: BellIcon,label: "Notifications", desc: "Email & in-app alerts" },
  { id: "preferences",   icon: Palette, label: "Preferences",   desc: "Theme, language & display" },
  { id: "integrations",  icon: Globe,   label: "Integrations",  desc: "Connected apps & APIs" },
  { id: "privacy",       icon: Shield,  label: "Privacy",       desc: "Data & account visibility" },
];

type ProfileDetails = {
  name: string;
  email: string;
  company: string;
  role: string;
  bio: string;
};

function Toggle({ on, toggle }: { on: boolean; toggle: () => void }) {
  return (
    <button onClick={toggle} className={`relative rounded-full transition-colors duration-200 ${on ? "bg-orange-400" : "bg-gray-200"}`} style={{ width: 40, height: 22 }}>
      <span className={`absolute top-[3px] w-4 h-4 rounded-full bg-white shadow transition-transform duration-200 ${on ? "translate-x-[19px]" : "translate-x-[3px]"}`} />
    </button>
  );
}

function SectionHeader({ title, desc }: { title: string; desc: string }) {
  return (
    <div>
      <h1 className="text-xl font-bold text-gray-900">{title}</h1>
      <p className="text-sm text-gray-500 mt-1">{desc}</p>
    </div>
  );
}

function Card({ children, className = "" }: { children: React.ReactNode; className?: string }) {
  return <div className={`bg-white rounded-2xl border border-gray-100 shadow-sm ${className}`}>{children}</div>;
}

export default function SettingsPage() {
  const searchParams = useSearchParams();
  const { user, updateUser } = useAuth();
  const fileInputRef = useRef<HTMLInputElement | null>(null);
  const [activeSection, setActiveSection] = useState("profile");

  // Profile state
  const [saved, setSaved] = useState(false);
  const [photoError, setPhotoError] = useState("");
  const [profile, setProfile] = useState<ProfileDetails>({ name: "Alex Johnson", email: "alex@company.com", company: "TechStart Inc.", role: "Marketing Director", bio: "Building brand stories through great content." });

  // Security state
  const [showOld, setShowOld] = useState(false);
  const [showNew, setShowNew] = useState(false);
  const [showConfirm, setShowConfirm] = useState(false);
  const [passwords, setPasswords] = useState({ old: "", new: "", confirm: "" });
  const [pwSaved, setPwSaved] = useState(false);
  const [twoFA, setTwoFA] = useState(false);

  // Notifications state
  const [notifs, setNotifs] = useState({ orderUpdates: true, messages: true, billing: false, marketing: false, weeklyReport: true });
  const [emailNotifs, setEmailNotifs] = useState({ digest: true, instant: false });

  // Preferences state
  const { theme, setTheme } = useTheme();
  const [language, setLanguage] = useState("English");
  const [density, setDensity] = useState("comfortable");
  const [timezone, setTimezone] = useState("UTC+4 (Gulf Standard Time)");

  // Privacy state
  const [privacy, setPrivacy] = useState({ profileVisible: true, activityStatus: false, dataAnalytics: true, twoFactorLogin: false });

  useEffect(() => {
    const section = searchParams.get("section");
    if (section && settingsSections.some((item) => item.id === section)) {
      setActiveSection(section);
    }
  }, [searchParams]);

  useEffect(() => {
    if (!user) return;

    try {
      const stored = localStorage.getItem(`cf_profile_details_${user.id}`);
      const storedProfile = stored ? (JSON.parse(stored) as Partial<ProfileDetails>) : {};

      setProfile((current) => ({
        ...current,
        ...storedProfile,
        name: storedProfile.name || user.name,
        email: storedProfile.email || user.email,
      }));
    } catch {
      localStorage.removeItem(`cf_profile_details_${user.id}`);
      setProfile((current) => ({
        ...current,
        name: user.name,
        email: user.email,
      }));
    }
  }, [user]);

  const handleSave = () => {
    if (user) {
      localStorage.setItem(`cf_profile_details_${user.id}`, JSON.stringify(profile));
    }

    updateUser({ name: profile.name, email: profile.email });
    setSaved(true);
    setTimeout(() => setSaved(false), 2000);
  };
  const handlePwSave = () => { setPwSaved(true); setPasswords({ old: "", new: "", confirm: "" }); setTimeout(() => setPwSaved(false), 2000); };

  const handlePhotoUpload = (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (!file) return;

    setPhotoError("");

    if (!file.type.startsWith("image/")) {
      setPhotoError("Please choose an image file.");
      event.target.value = "";
      return;
    }

    if (file.size > 2 * 1024 * 1024) {
      setPhotoError("Please choose an image under 2MB.");
      event.target.value = "";
      return;
    }

    const reader = new FileReader();
    reader.onload = () => {
      if (typeof reader.result === "string") {
        updateUser({ avatar: reader.result });
      }
    };
    reader.readAsDataURL(file);
    event.target.value = "";
  };

  return (
    <div className="flex flex-col h-full">
      {/* Topbar */}
      <div className="flex items-center justify-between px-8 py-4 bg-white border-b border-gray-100">
        <nav className="flex items-center gap-2 text-sm text-gray-400 font-medium">
          <span className="hover:text-gray-700 cursor-pointer">Home</span>
          <span>/</span>
          <span className="text-gray-900 font-semibold">Settings</span>
        </nav>
        <HeaderActions />
      </div>

      <div className="flex flex-1 overflow-hidden">
        {/* Left nav */}
        <div className="w-60 shrink-0 bg-white border-r border-gray-100 py-6 px-3">
          <p className="text-[10px] font-semibold text-gray-400 uppercase tracking-widest px-3 mb-3">Settings</p>
          <nav className="space-y-0.5">
            {settingsSections.map(({ id, icon: Icon, label, desc }) => (
              <button key={id} onClick={() => setActiveSection(id)}
                className={`w-full flex items-center gap-3 px-3 py-3 rounded-xl text-left transition-all ${activeSection === id ? "bg-orange-50 border border-orange-100" : "hover:bg-gray-50"}`}>
                <div className={`w-8 h-8 rounded-lg flex items-center justify-center shrink-0 ${activeSection === id ? "bg-orange-400 text-white" : "bg-gray-100 text-gray-500"}`}>
                  <Icon className="w-3.5 h-3.5" />
                </div>
                <div>
                  <p className={`text-xs font-semibold ${activeSection === id ? "text-orange-600" : "text-gray-700"}`}>{label}</p>
                  <p className="text-[10px] text-gray-400">{desc}</p>
                </div>
                {activeSection === id && <ChevronRight className="w-3.5 h-3.5 text-orange-400 ml-auto" />}
              </button>
            ))}
          </nav>
        </div>

        {/* Content panel */}
        <div className="flex-1 overflow-y-auto px-8 py-6">

          {/* ── PROFILE ── */}
          {activeSection === "profile" && (
            <div className="max-w-xl space-y-6">
              <SectionHeader title="Profile Settings" desc="Update your personal information and profile picture." />
              <Card className="flex items-center gap-4 p-5">
                <div className="relative">
                  <img src={user?.avatar || "https://i.pravatar.cc/150?img=47"} alt="Profile" className="w-16 h-16 rounded-2xl object-cover border-2 border-orange-200" />
                  <button className="absolute -bottom-1 -right-1 w-6 h-6 rounded-full bg-orange-400 text-white flex items-center justify-center shadow-md text-xs font-bold hover:bg-orange-500 transition-colors">✏</button>
                </div>
                <div>
                  <p className="text-sm font-semibold text-gray-900">Profile Photo</p>
                  <p className="text-xs text-gray-400 mt-0.5">JPG, PNG or GIF. Max 2MB.</p>
                  <input
                    ref={fileInputRef}
                    type="file"
                    accept="image/*"
                    onChange={handlePhotoUpload}
                    className="hidden"
                  />
                  <button
                    type="button"
                    onClick={() => fileInputRef.current?.click()}
                    className="text-xs font-semibold text-orange-500 hover:text-orange-600 mt-1"
                  >
                    Upload new photo
                  </button>
                  {photoError && <p className="text-xs text-red-500 font-medium mt-1">{photoError}</p>}
                </div>
              </Card>
              <Card className="p-5 space-y-4">
                {[{ label: "Full Name", key: "name", type: "text" }, { label: "Email Address", key: "email", type: "email" }, { label: "Company", key: "company", type: "text" }, { label: "Role / Title", key: "role", type: "text" }].map(({ label, key, type }) => (
                  <div key={key}>
                    <label className="block text-xs font-semibold text-gray-700 mb-1.5">{label}</label>
                    <input type={type} value={profile[key as keyof typeof profile]} onChange={(e) => setProfile({ ...profile, [key]: e.target.value })}
                      className="w-full bg-gray-50 border border-gray-200 rounded-xl px-4 py-2.5 text-sm text-gray-800 outline-none focus:border-orange-300 focus:bg-white transition-colors" />
                  </div>
                ))}
                <div>
                  <label className="block text-xs font-semibold text-gray-700 mb-1.5">Bio</label>
                  <textarea rows={3} value={profile.bio} onChange={(e) => setProfile({ ...profile, bio: e.target.value })}
                    className="w-full bg-gray-50 border border-gray-200 rounded-xl px-4 py-2.5 text-sm text-gray-800 outline-none focus:border-orange-300 focus:bg-white transition-colors resize-none" />
                </div>
                <button onClick={handleSave} className={`flex items-center gap-2 px-5 py-2.5 rounded-xl text-sm font-bold transition-all shadow-md ${saved ? "bg-green-500 text-white" : "bg-gray-900 text-white hover:bg-gray-700"}`}>
                  {saved ? <><Check className="w-4 h-4" /> Saved!</> : "Save Changes"}
                </button>
              </Card>
            </div>
          )}

          {/* ── SECURITY ── */}
          {activeSection === "security" && (
            <div className="max-w-xl space-y-6">
              <SectionHeader title="Security" desc="Manage your password and account security settings." />

              {/* Change password */}
              <Card className="p-5 space-y-4">
                <h2 className="text-sm font-bold text-gray-900 flex items-center gap-2"><Key className="w-4 h-4 text-orange-400" /> Change Password</h2>
                {[
                  { label: "Current Password", key: "old", show: showOld, toggle: () => setShowOld(v => !v) },
                  { label: "New Password", key: "new", show: showNew, toggle: () => setShowNew(v => !v) },
                  { label: "Confirm New Password", key: "confirm", show: showConfirm, toggle: () => setShowConfirm(v => !v) },
                ].map(({ label, key, show, toggle }) => (
                  <div key={key}>
                    <label className="block text-xs font-semibold text-gray-700 mb-1.5">{label}</label>
                    <div className="relative flex items-center bg-gray-50 border border-gray-200 rounded-xl focus-within:border-orange-300 focus-within:bg-white transition-colors">
                      <input type={show ? "text" : "password"} value={passwords[key as keyof typeof passwords]}
                        onChange={(e) => setPasswords({ ...passwords, [key]: e.target.value })}
                        placeholder="••••••••"
                        className="flex-1 bg-transparent px-4 py-2.5 text-sm text-gray-800 outline-none placeholder:text-gray-400" />
                      <button type="button" onClick={toggle} className="mr-3 text-gray-400 hover:text-gray-600">
                        {show ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                      </button>
                    </div>
                  </div>
                ))}
                {passwords.new && passwords.confirm && passwords.new !== passwords.confirm && (
                  <p className="text-xs text-red-500 font-medium">Passwords do not match.</p>
                )}
                <button onClick={handlePwSave}
                  disabled={!passwords.old || !passwords.new || passwords.new !== passwords.confirm}
                  className={`flex items-center gap-2 px-5 py-2.5 rounded-xl text-sm font-bold transition-all shadow-md disabled:opacity-40 disabled:cursor-not-allowed ${pwSaved ? "bg-green-500 text-white" : "bg-gray-900 text-white hover:bg-gray-700"}`}>
                  {pwSaved ? <><Check className="w-4 h-4" /> Password Updated!</> : "Update Password"}
                </button>
              </Card>

              {/* 2FA */}
              <Card className="divide-y divide-gray-50">
                <div className="flex items-center justify-between px-5 py-4">
                  <div className="flex items-center gap-3">
                    <div className="w-9 h-9 rounded-xl bg-blue-50 flex items-center justify-center">
                      <Smartphone className="w-4 h-4 text-blue-500" />
                    </div>
                    <div>
                      <p className="text-sm font-semibold text-gray-900">Two-Factor Authentication</p>
                      <p className="text-xs text-gray-400 mt-0.5">Add an extra layer of security to your account</p>
                    </div>
                  </div>
                  <Toggle on={twoFA} toggle={() => setTwoFA(v => !v)} />
                </div>
                {twoFA && (
                  <div className="px-5 py-4 bg-blue-50/50">
                    <p className="text-xs text-blue-700 font-medium">✓ 2FA is enabled via authenticator app. Your account is well protected.</p>
                  </div>
                )}
              </Card>

              {/* Active sessions */}
              <Card className="p-5">
                <h2 className="text-sm font-bold text-gray-900 mb-4">Active Sessions</h2>
                <div className="space-y-3">
                  {[
                    { device: "Chrome on Windows", location: "Dubai, UAE", time: "Now — Current session", current: true },
                    { device: "Safari on iPhone", location: "Dubai, UAE", time: "2 hours ago", current: false },
                  ].map((s) => (
                    <div key={s.device} className="flex items-center justify-between py-2.5 border-b border-gray-50 last:border-0">
                      <div className="flex items-center gap-3">
                        <div className={`w-2 h-2 rounded-full ${s.current ? "bg-green-400" : "bg-gray-300"}`} />
                        <div>
                          <p className="text-xs font-semibold text-gray-800">{s.device}</p>
                          <p className="text-[11px] text-gray-400">{s.location} · {s.time}</p>
                        </div>
                      </div>
                      {!s.current && <button className="text-[11px] font-semibold text-red-500 hover:text-red-600 transition-colors">Revoke</button>}
                      {s.current && <span className="text-[10px] font-bold bg-green-100 text-green-700 px-2 py-0.5 rounded-full">Active</span>}
                    </div>
                  ))}
                </div>
              </Card>
            </div>
          )}

          {/* ── NOTIFICATIONS ── */}
          {activeSection === "notifications" && (
            <div className="max-w-xl space-y-6">
              <SectionHeader title="Notification Preferences" desc="Choose what you get notified about and how." />
              <Card className="divide-y divide-gray-50">
                <div className="px-5 py-3 bg-gray-50/50 rounded-t-2xl">
                  <p className="text-[10px] font-bold text-gray-400 uppercase tracking-wider">In-App Notifications</p>
                </div>
                {[
                  { key: "orderUpdates", label: "Order Updates", desc: "When your order status changes" },
                  { key: "messages", label: "New Messages", desc: "Messages from your content team" },
                  { key: "billing", label: "Billing Alerts", desc: "Payment receipts and invoices" },
                  { key: "marketing", label: "Tips & Promotions", desc: "ContentFlow news and offers" },
                  { key: "weeklyReport", label: "Weekly Summary", desc: "Your weekly content performance report" },
                ].map(({ key, label, desc }) => (
                  <div key={key} className="flex items-center justify-between px-5 py-4">
                    <div>
                      <p className="text-sm font-semibold text-gray-900">{label}</p>
                      <p className="text-xs text-gray-400 mt-0.5">{desc}</p>
                    </div>
                    <Toggle on={notifs[key as keyof typeof notifs]} toggle={() => setNotifs({ ...notifs, [key]: !notifs[key as keyof typeof notifs] })} />
                  </div>
                ))}
              </Card>
              <Card className="divide-y divide-gray-50">
                <div className="px-5 py-3 bg-gray-50/50 rounded-t-2xl">
                  <p className="text-[10px] font-bold text-gray-400 uppercase tracking-wider">Email Notifications</p>
                </div>
                {[
                  { key: "digest", label: "Daily Digest", desc: "A summary of your activity each morning" },
                  { key: "instant", label: "Instant Alerts", desc: "Get emailed immediately on key events" },
                ].map(({ key, label, desc }) => (
                  <div key={key} className="flex items-center justify-between px-5 py-4">
                    <div>
                      <p className="text-sm font-semibold text-gray-900">{label}</p>
                      <p className="text-xs text-gray-400 mt-0.5">{desc}</p>
                    </div>
                    <Toggle on={emailNotifs[key as keyof typeof emailNotifs]} toggle={() => setEmailNotifs({ ...emailNotifs, [key]: !emailNotifs[key as keyof typeof emailNotifs] })} />
                  </div>
                ))}
              </Card>
            </div>
          )}

          {/* ── PREFERENCES ── */}
          {activeSection === "preferences" && (
            <div className="max-w-xl space-y-6">
              <SectionHeader title="Preferences" desc="Customize how ContentFlow looks and feels." />

              {/* Theme */}
              <Card className="p-5">
                <h2 className="text-sm font-bold text-gray-900 mb-4 flex items-center gap-2"><Palette className="w-4 h-4 text-orange-400" /> Appearance</h2>
                <div className="grid grid-cols-2 gap-3">
                  {[
                    { value: "light" as const, icon: Sun,  label: "Light" },
                    { value: "dark"  as const, icon: Moon, label: "Dark"  },
                  ].map(({ value, icon: Icon, label }) => (
                    <button key={value} onClick={() => setTheme(value)}
                      className={`flex flex-col items-center gap-2 p-4 rounded-xl border-2 transition-all ${theme === value ? "border-orange-400 bg-orange-50" : "border-gray-200 hover:border-gray-300"}`}>
                      <Icon className={`w-5 h-5 ${theme === value ? "text-orange-500" : "text-gray-400"}`} />
                      <span className={`text-xs font-semibold ${theme === value ? "text-orange-600" : "text-gray-600"}`}>{label}</span>
                    </button>
                  ))}
                </div>
              </Card>

              {/* Language */}
              <Card className="p-5">
                <h2 className="text-sm font-bold text-gray-900 mb-4 flex items-center gap-2"><Languages className="w-4 h-4 text-orange-400" /> Language & Region</h2>
                <div className="space-y-4">
                  <div>
                    <label className="block text-xs font-semibold text-gray-700 mb-1.5">Language</label>
                    <select value={language} onChange={(e) => setLanguage(e.target.value)}
                      className="w-full bg-gray-50 border border-gray-200 rounded-xl px-4 py-2.5 text-sm text-gray-800 outline-none focus:border-orange-300 transition-colors">
                      {["English", "Arabic", "French", "Spanish", "German", "Portuguese"].map(l => <option key={l}>{l}</option>)}
                    </select>
                  </div>
                  <div>
                    <label className="block text-xs font-semibold text-gray-700 mb-1.5">Timezone</label>
                    <select value={timezone} onChange={(e) => setTimezone(e.target.value)}
                      className="w-full bg-gray-50 border border-gray-200 rounded-xl px-4 py-2.5 text-sm text-gray-800 outline-none focus:border-orange-300 transition-colors">
                      {["UTC+0 (GMT)", "UTC+1 (CET)", "UTC+3 (Arabia Standard Time)", "UTC+4 (Gulf Standard Time)", "UTC+5:30 (IST)", "UTC-5 (EST)", "UTC-8 (PST)"].map(t => <option key={t}>{t}</option>)}
                    </select>
                  </div>
                </div>
              </Card>

              {/* Density */}
              <Card className="p-5">
                <h2 className="text-sm font-bold text-gray-900 mb-4">Display Density</h2>
                <div className="flex gap-3">
                  {["compact", "comfortable", "spacious"].map((d) => (
                    <button key={d} onClick={() => setDensity(d)}
                      className={`flex-1 py-2.5 rounded-xl border-2 text-xs font-semibold capitalize transition-all ${density === d ? "border-orange-400 bg-orange-50 text-orange-600" : "border-gray-200 text-gray-600 hover:border-gray-300"}`}>
                      {d}
                    </button>
                  ))}
                </div>
              </Card>
            </div>
          )}

          {/* ── INTEGRATIONS ── */}
          {activeSection === "integrations" && (
            <div className="max-w-xl space-y-6">
              <SectionHeader title="Integrations" desc="Connect ContentFlow with your favourite tools." />
              <Card className="divide-y divide-gray-50">
                {[
                  { icon: Slack,  name: "Slack",    desc: "Get order updates directly in your Slack workspace.", connected: true,  color: "bg-purple-100 text-purple-600" },
                  { icon: Github, name: "GitHub",   desc: "Link content deliverables to GitHub repositories.",  connected: false, color: "bg-gray-100 text-gray-700" },
                  { icon: Chrome, name: "Google Drive", desc: "Save delivered files straight to Google Drive.",  connected: true,  color: "bg-blue-100 text-blue-600" },
                  { icon: Zap,    name: "Zapier",   desc: "Automate workflows across 5,000+ apps with Zapier.",  connected: false, color: "bg-orange-100 text-orange-600" },
                ].map(({ icon: Icon, name, desc, connected, color }) => (
                  <div key={name} className="flex items-center gap-4 px-5 py-4">
                    <div className={`w-10 h-10 rounded-xl flex items-center justify-center shrink-0 ${color}`}>
                      <Icon className="w-5 h-5" />
                    </div>
                    <div className="flex-1 min-w-0">
                      <p className="text-sm font-semibold text-gray-900">{name}</p>
                      <p className="text-xs text-gray-400 mt-0.5 truncate">{desc}</p>
                    </div>
                    <div className="flex items-center gap-2 shrink-0">
                      {connected && <span className="text-[10px] font-bold bg-green-100 text-green-700 px-2 py-0.5 rounded-full">Connected</span>}
                      <button className={`text-xs font-bold px-3 py-1.5 rounded-lg transition-colors ${connected ? "bg-gray-100 text-gray-600 hover:bg-red-50 hover:text-red-500" : "bg-gray-900 text-white hover:bg-gray-700"}`}>
                        {connected ? "Disconnect" : "Connect"}
                      </button>
                    </div>
                  </div>
                ))}
              </Card>

              <Card className="p-5">
                <h2 className="text-sm font-bold text-gray-900 mb-1">API Access</h2>
                <p className="text-xs text-gray-400 mb-4">Use your API key to integrate ContentFlow with custom tools.</p>
                <div className="flex items-center gap-2">
                  <div className="flex-1 bg-gray-50 border border-gray-200 rounded-xl px-4 py-2.5 font-mono text-xs text-gray-600 truncate">
                    cf_live_sk_••••••••••••••••••••••••••••••••
                  </div>
                  <button className="shrink-0 text-xs font-bold bg-gray-900 text-white px-4 py-2.5 rounded-xl hover:bg-gray-700 transition-colors">Copy</button>
                </div>
                <button className="mt-2 text-xs font-semibold text-orange-500 hover:text-orange-600 transition-colors">Regenerate key</button>
              </Card>
            </div>
          )}

          {/* ── PRIVACY ── */}
          {activeSection === "privacy" && (
            <div className="max-w-xl space-y-6">
              <SectionHeader title="Privacy & Data" desc="Control your data and account visibility." />

              <Card className="divide-y divide-gray-50">
                <div className="px-5 py-3 bg-gray-50/50 rounded-t-2xl">
                  <p className="text-[10px] font-bold text-gray-400 uppercase tracking-wider">Visibility</p>
                </div>
                {[
                  { key: "profileVisible",  label: "Public Profile",      desc: "Allow your profile to be visible to your team" },
                  { key: "activityStatus",  label: "Activity Status",     desc: "Show when you were last active" },
                  { key: "dataAnalytics",   label: "Usage Analytics",     desc: "Help us improve ContentFlow with anonymous data" },
                  { key: "twoFactorLogin",  label: "Login Notifications", desc: "Get notified of new sign-ins to your account" },
                ].map(({ key, label, desc }) => (
                  <div key={key} className="flex items-center justify-between px-5 py-4">
                    <div>
                      <p className="text-sm font-semibold text-gray-900">{label}</p>
                      <p className="text-xs text-gray-400 mt-0.5">{desc}</p>
                    </div>
                    <Toggle on={privacy[key as keyof typeof privacy]} toggle={() => setPrivacy({ ...privacy, [key]: !privacy[key as keyof typeof privacy] })} />
                  </div>
                ))}
              </Card>

              <Card className="p-5">
                <h2 className="text-sm font-bold text-gray-900 mb-1">Your Data</h2>
                <p className="text-xs text-gray-400 mb-4">Download or delete all data associated with your ContentFlow account.</p>
                <div className="flex gap-3">
                  <button className="flex-1 text-xs font-bold bg-gray-100 text-gray-700 py-2.5 rounded-xl hover:bg-gray-200 transition-colors">
                    Download My Data
                  </button>
                  <button className="flex items-center justify-center gap-1.5 text-xs font-bold text-red-500 border border-red-200 bg-red-50 py-2.5 px-4 rounded-xl hover:bg-red-100 transition-colors">
                    <Trash2 className="w-3.5 h-3.5" /> Delete Account
                  </button>
                </div>
              </Card>
            </div>
          )}

        </div>
      </div>
    </div>
  );
}
