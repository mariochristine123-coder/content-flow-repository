"use client";
import { useState } from "react";
import { useRouter } from "next/navigation";
import { useAuth } from "@/lib/AuthContext";
import { Eye, EyeOff, ArrowRight, FileText, Sparkles, CheckCircle, AlertCircle } from "lucide-react";

const FEATURES = [
  "Manage unlimited content orders",
  "Real-time delivery tracking",
  "Direct messaging with writers",
  "Invoices & billing in one place",
];

export default function LoginPage() {
  const { login, signUp } = useAuth();
  const router = useRouter();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");
  const [focusedField, setFocusedField] = useState<string | null>(null);
  const [isSignUp, setIsSignUp] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!email || !password) {
      setError("Please fill in all fields.");
      return;
    }
    setLoading(true);
    setError("");
    setSuccess("");
    
    let result;
    if (isSignUp) {
      result = await signUp(email, password);
    } else {
      result = await login(email, password);
    }

    if (result.error) {
      setError(result.error);
      setLoading(false);
    } else {
      if (result.message) {
        setSuccess(result.message);
      } else {
        router.replace("/dashboard");
      }
      setLoading(false);
    }
  };

  const fillDemo = () => {
    setEmail("admin@contentflow.io");
    setPassword("content123");
    setError("");
    setSuccess("");
  };

  return (
    <div className="min-h-screen flex font-sans">
      {/* Left panel — branding */}
      <div className="hidden lg:flex w-[52%] relative flex-col justify-between p-12 overflow-hidden bg-gradient-to-br from-gray-950 via-gray-900 to-gray-800">
        {/* Background decoration */}
        <div className="absolute inset-0 pointer-events-none">
          <div className="absolute top-[-80px] left-[-80px] w-[400px] h-[400px] rounded-full bg-orange-500/10 blur-3xl" />
          <div className="absolute bottom-[-100px] right-[-60px] w-[350px] h-[350px] rounded-full bg-rose-500/10 blur-3xl" />
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[500px] rounded-full bg-indigo-500/5 blur-3xl" />
          {/* Grid lines */}
          <div className="absolute inset-0 opacity-[0.03]"
            style={{
              backgroundImage: "linear-gradient(rgba(255,255,255,0.5) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.5) 1px, transparent 1px)",
              backgroundSize: "60px 60px",
            }}
          />
        </div>

        {/* Logo */}
        <div className="relative flex items-center gap-3">
          <div className="w-10 h-10 rounded-2xl bg-gradient-to-br from-orange-400 to-rose-500 flex items-center justify-center shadow-lg shadow-orange-500/30">
            <FileText className="w-5 h-5 text-white" />
          </div>
          <span className="text-white font-bold text-xl tracking-tight">ContentFlow</span>
        </div>

        {/* Center content */}
        <div className="relative space-y-8">
          <div>
            <div className="inline-flex items-center gap-2 bg-white/10 border border-white/10 text-white/70 text-xs font-semibold px-3 py-1.5 rounded-full mb-5 backdrop-blur-sm">
              <Sparkles className="w-3 h-3 text-orange-400" />
              Premium Content Platform
            </div>
            <h1 className="text-4xl font-extrabold text-white leading-tight tracking-tight">
              Your content,<br />
              <span className="bg-gradient-to-r from-orange-400 to-rose-400 bg-clip-text text-transparent">
                delivered on time.
              </span>
            </h1>
            <p className="text-white/50 mt-4 text-base leading-relaxed max-w-sm">
              Manage your entire content pipeline from a single, beautiful dashboard built for busy teams.
            </p>
          </div>

          <ul className="space-y-3">
            {FEATURES.map((f) => (
              <li key={f} className="flex items-center gap-3">
                <div className="w-5 h-5 rounded-full bg-orange-500/20 border border-orange-500/30 flex items-center justify-center shrink-0">
                  <CheckCircle className="w-3 h-3 text-orange-400" />
                </div>
                <span className="text-white/60 text-sm font-medium">{f}</span>
              </li>
            ))}
          </ul>

          {/* Floating order card preview */}
          <div className="bg-white/5 border border-white/10 rounded-2xl p-4 backdrop-blur-sm max-w-xs">
            <div className="flex items-center gap-3 mb-3">
              <div className="w-8 h-8 rounded-xl bg-gradient-to-br from-orange-400 to-amber-300 shadow" />
              <div>
                <p className="text-white text-xs font-semibold">Blog Series — SaaS Brand</p>
                <p className="text-white/40 text-[10px]">CF-0042 · 12,000 words</p>
              </div>
              <span className="ml-auto bg-blue-500/20 text-blue-300 text-[9px] font-bold px-2 py-0.5 rounded-full border border-blue-500/20">
                IN PROGRESS
              </span>
            </div>
            <div className="h-1.5 bg-white/10 rounded-full overflow-hidden">
              <div className="h-full w-[65%] rounded-full bg-gradient-to-r from-orange-400 to-amber-300" />
            </div>
            <div className="flex justify-between mt-1.5">
              <span className="text-white/30 text-[10px]">Progress</span>
              <span className="text-white/50 text-[10px] font-semibold">65%</span>
            </div>
          </div>
        </div>

        {/* Bottom */}
        <div className="relative flex items-center gap-4">
          <div className="flex -space-x-2">
            {[47, 12, 5, 33].map((i) => (
              <img key={i} src={`https://i.pravatar.cc/40?img=${i}`} alt="" className="w-8 h-8 rounded-full border-2 border-gray-900 object-cover" />
            ))}
          </div>
          <div>
            <p className="text-white/70 text-xs font-semibold">Trusted by 2,400+ clients</p>
            <div className="flex items-center gap-1 mt-0.5">
              {"★★★★★".split("").map((s, i) => (
                <span key={i} className="text-amber-400 text-xs">{s}</span>
              ))}
              <span className="text-white/40 text-[11px] ml-1">4.9/5 rating</span>
            </div>
          </div>
        </div>
      </div>

      {/* Right panel — login form */}
      <div className="flex-1 flex flex-col items-center justify-center p-8 bg-gradient-to-br from-slate-50 via-white to-sky-50 relative">
        {/* Subtle background glow */}
        <div className="absolute top-0 right-0 w-96 h-96 bg-orange-100/50 rounded-full blur-3xl pointer-events-none" />
        <div className="absolute bottom-0 left-0 w-64 h-64 bg-indigo-100/40 rounded-full blur-3xl pointer-events-none" />

        <div className="relative w-full max-w-md">
          {/* Mobile logo */}
          <div className="lg:hidden flex items-center gap-2.5 justify-center mb-8">
            <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-orange-400 to-rose-500 flex items-center justify-center shadow-lg shadow-orange-500/30">
              <FileText className="w-4 h-4 text-white" />
            </div>
            <span className="font-bold text-gray-900 text-lg tracking-tight">ContentFlow</span>
          </div>

          {/* Heading */}
          <div className="mb-8">
            <h2 className="text-3xl font-extrabold text-gray-900 tracking-tight">
              {isSignUp ? "Create an account" : "Welcome back"}
            </h2>
            <p className="text-gray-500 text-sm mt-2">
              {isSignUp ? "Sign up for your ContentFlow dashboard" : "Sign in to your ContentFlow dashboard"}
            </p>
          </div>

          {/* Demo hint */}
          <button
            type="button"
            onClick={fillDemo}
            className="w-full flex items-center justify-between bg-gradient-to-r from-orange-50 to-amber-50 border border-orange-200 rounded-2xl px-4 py-3 mb-6 hover:border-orange-300 transition-all group"
          >
            <div className="flex items-center gap-2.5">
              <div className="w-7 h-7 rounded-lg bg-orange-400/20 flex items-center justify-center">
                <Sparkles className="w-3.5 h-3.5 text-orange-500" />
              </div>
              <div className="text-left">
                <p className="text-xs font-bold text-orange-700">Try demo account</p>
                <p className="text-[11px] text-orange-500/80">admin@contentflow.io · content123</p>
              </div>
            </div>
            <ArrowRight className="w-4 h-4 text-orange-400 group-hover:translate-x-0.5 transition-transform" />
          </button>

          <div className="flex items-center gap-3 mb-6">
            <div className="flex-1 h-px bg-gray-200" />
            <span className="text-xs text-gray-400 font-medium">
              {isSignUp ? "or sign up with email" : "or sign in with email"}
            </span>
            <div className="flex-1 h-px bg-gray-200" />
          </div>

          {/* Form */}
          <form onSubmit={handleSubmit} className="space-y-4">
            {/* Email */}
            <div>
              <label className="block text-xs font-semibold text-gray-700 mb-1.5">Email address</label>
              <div className={`relative flex items-center bg-white border-2 rounded-2xl transition-all shadow-sm ${
                focusedField === "email"
                  ? "border-orange-400 shadow-orange-100 shadow-md"
                  : error && !email
                  ? "border-red-300"
                  : "border-gray-200 hover:border-gray-300"
              }`}>
                <input
                  id="email"
                  type="email"
                  value={email}
                  onChange={(e) => { setEmail(e.target.value); setError(""); setSuccess(""); }}
                  onFocus={() => setFocusedField("email")}
                  onBlur={() => setFocusedField(null)}
                  placeholder="you@company.com"
                  autoComplete="email"
                  className="flex-1 bg-transparent px-4 py-3.5 text-sm text-gray-800 placeholder:text-gray-400 outline-none font-medium"
                />
                {email && /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email) && (
                  <CheckCircle className="w-4 h-4 text-green-400 mr-4" />
                )}
              </div>
            </div>

            {/* Password */}
            <div>
              <div className="flex items-center justify-between mb-1.5">
                <label className="block text-xs font-semibold text-gray-700">Password</label>
                <button type="button" className="text-xs text-orange-500 hover:text-orange-600 font-semibold transition-colors">
                  Forgot password?
                </button>
              </div>
              <div className={`relative flex items-center bg-white border-2 rounded-2xl transition-all shadow-sm ${
                focusedField === "password"
                  ? "border-orange-400 shadow-orange-100 shadow-md"
                  : error && !password
                  ? "border-red-300"
                  : "border-gray-200 hover:border-gray-300"
              }`}>
                <input
                  id="password"
                  type={showPassword ? "text" : "password"}
                  value={password}
                  onChange={(e) => { setPassword(e.target.value); setError(""); setSuccess(""); }}
                  onFocus={() => setFocusedField("password")}
                  onBlur={() => setFocusedField(null)}
                  placeholder="••••••••"
                  autoComplete="current-password"
                  className="flex-1 bg-transparent px-4 py-3.5 text-sm text-gray-800 placeholder:text-gray-400 outline-none font-medium"
                />
                <button
                  type="button"
                  onClick={() => setShowPassword((v) => !v)}
                  className="mr-4 text-gray-400 hover:text-gray-600 transition-colors"
                >
                  {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                </button>
              </div>
            </div>

            {/* Error message */}
            {error && (
              <div className="flex items-start gap-2.5 bg-red-50 border border-red-200 rounded-xl px-4 py-3">
                <AlertCircle className="w-4 h-4 text-red-500 shrink-0 mt-0.5" />
                <p className="text-xs text-red-600 font-medium leading-relaxed">{error}</p>
              </div>
            )}

            {success && (
              <div className="flex items-start gap-2.5 bg-emerald-50 border border-emerald-200 rounded-xl px-4 py-3">
                <CheckCircle className="w-4 h-4 text-emerald-500 shrink-0 mt-0.5" />
                <p className="text-xs text-emerald-700 font-medium leading-relaxed">{success}</p>
              </div>
            )}

            {/* Submit */}
            <button
              type="submit"
              disabled={loading}
              className="w-full flex items-center justify-center gap-2.5 bg-gradient-to-r from-orange-400 to-rose-500 text-white font-bold text-sm py-4 rounded-2xl hover:opacity-90 transition-all shadow-lg shadow-orange-200 disabled:opacity-70 disabled:cursor-not-allowed mt-2"
              style={{ marginTop: "24px" }}
            >
              {loading ? (
                <>
                  <svg className="w-4 h-4 animate-spin" viewBox="0 0 24 24" fill="none">
                    <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
                    <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z" />
                  </svg>
                  {isSignUp ? "Creating account..." : "Signing in..."}
                </>
              ) : (
                <>
                  {isSignUp ? "Create Account" : "Sign in to Dashboard"}
                  <ArrowRight className="w-4 h-4" />
                </>
              )}
            </button>
          </form>

          {/* Footer */}
          <p className="text-center text-xs text-gray-400 mt-8">
            {isSignUp ? "Already have an account?" : "Don't have an account?"}{" "}
            <button 
              onClick={() => { setIsSignUp(!isSignUp); setError(""); setSuccess(""); }}
              className="text-orange-500 font-semibold hover:text-orange-600 transition-colors"
            >
              {isSignUp ? "Sign in instead" : "Sign up now"}
            </button>
          </p>
          <p className="text-center text-[11px] text-gray-300 mt-6">
            © 2025 ContentFlow. All rights reserved. · Privacy · Terms
          </p>
        </div>
      </div>
    </div>
  );
}
