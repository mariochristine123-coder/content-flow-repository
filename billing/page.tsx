"use client";
import { useState } from "react";
import { Download, CreditCard, CheckCircle, Clock, AlertCircle, Plus } from "lucide-react";
import { HeaderActions } from "@/components/layout/HeaderActions";

const invoices = [
  { id: "INV-2025-04", date: "Apr 1, 2025", amount: "$1,240", status: "Paid", items: "April Content Package", method: "Visa •••• 4242" },
  { id: "INV-2025-03", date: "Mar 1, 2025", amount: "$980", status: "Paid", items: "March Content Package", method: "Visa •••• 4242" },
  { id: "INV-2025-02", date: "Feb 1, 2025", amount: "$760", status: "Paid", items: "February Content Package", method: "PayPal" },
  { id: "INV-2025-05", date: "May 1, 2025", amount: "$1,480", status: "Pending", items: "May Content Package", method: "Visa •••• 4242" },
  { id: "INV-2025-01", date: "Jan 1, 2025", amount: "$620", status: "Paid", items: "January Content Package", method: "PayPal" },
  { id: "INV-2024-12", date: "Dec 1, 2024", amount: "$540", status: "Overdue", items: "December Add-ons", method: "Visa •••• 4242" },
];

const plans = [
  { name: "Starter", price: "$299", words: "20,000 words/mo", orders: "5 orders/mo", features: ["Blog posts", "Social content", "Email support"], color: "from-gray-100 to-gray-50", badge: "" },
  { name: "Growth", price: "$599", words: "60,000 words/mo", orders: "15 orders/mo", features: ["All content types", "Priority delivery", "Dedicated manager", "Revision rounds"], color: "from-orange-400 to-rose-500", badge: "Current Plan", current: true },
  { name: "Enterprise", price: "Custom", words: "Unlimited", orders: "Unlimited", features: ["All content types", "Same-day delivery", "Account team", "White-label option"], color: "from-gray-900 to-gray-700", badge: "Contact Sales" },
];

const statusIcon: Record<string, JSX.Element> = {
  Paid: <CheckCircle className="w-3.5 h-3.5 text-green-500" />,
  Pending: <Clock className="w-3.5 h-3.5 text-amber-500" />,
  Overdue: <AlertCircle className="w-3.5 h-3.5 text-red-500" />,
};

const statusStyle: Record<string, string> = {
  Paid: "text-green-700 bg-green-50",
  Pending: "text-amber-700 bg-amber-50",
  Overdue: "text-red-700 bg-red-50",
};

export default function BillingPage() {
  const [activeTab, setActiveTab] = useState<"overview" | "invoices" | "plans">("overview");

  return (
    <div className="flex flex-col h-full">
      <div className="flex items-center justify-between px-8 py-4 bg-white border-b border-gray-100">
        <nav className="flex items-center gap-2 text-sm text-gray-400 font-medium">
          <span className="hover:text-gray-700 cursor-pointer">Home</span>
          <span>/</span>
          <span className="text-gray-900 font-semibold">Billing</span>
        </nav>
        <HeaderActions />
      </div>

      <div className="flex-1 overflow-y-auto px-8 py-6 space-y-6">
        <div>
          <h1 className="text-2xl font-bold text-gray-900 tracking-tight">Billing & Payments</h1>
          <p className="text-sm text-gray-500 mt-1">Manage your subscription, invoices, and payment methods.</p>
        </div>

        {/* Tabs */}
        <div className="flex gap-1 bg-gray-100 p-1 rounded-xl w-fit">
          {(["overview", "invoices", "plans"] as const).map((tab) => (
            <button
              key={tab}
              onClick={() => setActiveTab(tab)}
              className={`px-4 py-1.5 rounded-lg text-xs font-semibold capitalize transition-all ${
                activeTab === tab ? "bg-white text-gray-900 shadow-sm" : "text-gray-500 hover:text-gray-700"
              }`}
            >
              {tab}
            </button>
          ))}
        </div>

        {/* Overview Tab */}
        {activeTab === "overview" && (
          <div className="space-y-6">
            {/* Summary cards */}
            <div className="grid grid-cols-3 gap-4">
              {[
                { label: "Current Balance", value: "$0.00", sub: "No outstanding balance", color: "text-green-600", bg: "bg-green-50" },
                { label: "Next Invoice", value: "$1,480", sub: "Due May 1, 2025", color: "text-gray-900", bg: "bg-gray-50" },
                { label: "Total Spent", value: "$4,140", sub: "Since Jan 2025", color: "text-gray-900", bg: "bg-gray-50" },
              ].map((card) => (
                <div key={card.label} className={`${card.bg} rounded-2xl p-5 border border-gray-100 shadow-sm`}>
                  <p className="text-xs text-gray-500 font-medium mb-2">{card.label}</p>
                  <p className={`text-2xl font-bold ${card.color} mb-1`}>{card.value}</p>
                  <p className="text-[11px] text-gray-400">{card.sub}</p>
                </div>
              ))}
            </div>

            {/* Current Plan */}
            <div className="bg-gradient-to-br from-orange-400 to-rose-500 rounded-2xl p-6 text-white shadow-lg">
              <div className="flex items-start justify-between">
                <div>
                  <span className="text-[10px] font-bold bg-white/20 px-2 py-0.5 rounded-full uppercase tracking-wider">Current Plan</span>
                  <h2 className="text-2xl font-bold mt-2 mb-1">Growth Plan</h2>
                  <p className="text-white/80 text-sm">60,000 words/month · 15 active orders · Priority delivery</p>
                </div>
                <div className="text-right">
                  <p className="text-3xl font-bold">$599</p>
                  <p className="text-white/70 text-xs">/month</p>
                </div>
              </div>
              <div className="mt-4 pt-4 border-t border-white/20 flex items-center justify-between">
                <p className="text-sm text-white/80">Renews on <span className="font-semibold text-white">May 1, 2025</span></p>
                <div className="flex gap-2">
                  <button className="bg-white/20 hover:bg-white/30 text-white text-xs font-bold px-4 py-2 rounded-xl transition-colors">Change Plan</button>
                  <button className="bg-white text-orange-500 text-xs font-bold px-4 py-2 rounded-xl hover:bg-orange-50 transition-colors">Manage</button>
                </div>
              </div>
            </div>

            {/* Payment Method */}
            <div className="bg-white rounded-2xl p-5 border border-gray-100 shadow-sm">
              <div className="flex items-center justify-between mb-4">
                <h3 className="text-sm font-bold text-gray-900">Payment Method</h3>
                <button className="flex items-center gap-1.5 text-xs font-semibold text-orange-500 hover:text-orange-600">
                  <Plus className="w-3 h-3" /> Add New
                </button>
              </div>
              <div className="flex items-center justify-between p-4 bg-gray-50 rounded-xl border border-gray-200">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-7 bg-gradient-to-r from-blue-600 to-blue-400 rounded-md flex items-center justify-center shadow-sm">
                    <CreditCard className="w-4 h-4 text-white" />
                  </div>
                  <div>
                    <p className="text-sm font-semibold text-gray-900">Visa •••• 4242</p>
                    <p className="text-xs text-gray-400">Expires 12/2027</p>
                  </div>
                </div>
                <span className="text-[10px] font-bold bg-green-100 text-green-700 px-2 py-0.5 rounded-full">Default</span>
              </div>
            </div>
          </div>
        )}

        {/* Invoices Tab */}
        {activeTab === "invoices" && (
          <div className="bg-white rounded-2xl border border-gray-100 shadow-sm overflow-hidden">
            <table className="w-full">
              <thead>
                <tr className="border-b border-gray-100">
                  {["Invoice", "Date", "Items", "Method", "Amount", "Status", ""].map((h) => (
                    <th key={h} className="text-left px-5 py-3.5 text-[10px] font-semibold text-gray-400 uppercase tracking-wider">{h}</th>
                  ))}
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-50">
                {invoices.map((inv) => (
                  <tr key={inv.id} className="hover:bg-gray-50/50 transition-colors">
                    <td className="px-5 py-4"><span className="text-xs font-mono font-semibold text-gray-700">{inv.id}</span></td>
                    <td className="px-5 py-4"><span className="text-xs text-gray-600">{inv.date}</span></td>
                    <td className="px-5 py-4"><span className="text-xs text-gray-600">{inv.items}</span></td>
                    <td className="px-5 py-4"><span className="text-xs text-gray-500">{inv.method}</span></td>
                    <td className="px-5 py-4"><span className="text-sm font-bold text-gray-900">{inv.amount}</span></td>
                    <td className="px-5 py-4">
                      <span className={`inline-flex items-center gap-1.5 text-[11px] font-bold px-2.5 py-1 rounded-full ${statusStyle[inv.status]}`}>
                        {statusIcon[inv.status]} {inv.status}
                      </span>
                    </td>
                    <td className="px-5 py-4">
                      <button className="flex items-center gap-1.5 text-[11px] font-semibold text-gray-400 hover:text-orange-500 transition-colors">
                        <Download className="w-3.5 h-3.5" /> PDF
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}

        {/* Plans Tab */}
        {activeTab === "plans" && (
          <div className="grid grid-cols-3 gap-5">
            {plans.map((plan) => (
              <div
                key={plan.name}
                className={`rounded-2xl p-6 shadow-md ${
                  plan.current
                    ? "bg-gradient-to-br from-orange-400 to-rose-500 text-white ring-2 ring-orange-400"
                    : plan.name === "Enterprise"
                    ? "bg-gradient-to-br from-gray-900 to-gray-700 text-white"
                    : "bg-white border border-gray-200 text-gray-900"
                }`}
              >
                {plan.badge && (
                  <span className={`text-[10px] font-bold px-2 py-0.5 rounded-full uppercase tracking-wider mb-3 inline-block ${
                    plan.current ? "bg-white/20 text-white" : "bg-gray-100 text-gray-600"
                  }`}>{plan.badge}</span>
                )}
                <h3 className="text-lg font-bold mb-1">{plan.name}</h3>
                <p className={`text-3xl font-bold mb-1 ${plan.current || plan.name === "Enterprise" ? "text-white" : "text-gray-900"}`}>
                  {plan.price}
                  {plan.price !== "Custom" && <span className="text-sm font-normal opacity-70">/mo</span>}
                </p>
                <p className={`text-xs mb-4 ${plan.current || plan.name === "Enterprise" ? "text-white/70" : "text-gray-500"}`}>
                  {plan.words} · {plan.orders}
                </p>
                <ul className="space-y-2 mb-6">
                  {plan.features.map((f) => (
                    <li key={f} className="flex items-center gap-2 text-xs font-medium">
                      <CheckCircle className="w-3.5 h-3.5 shrink-0" />
                      {f}
                    </li>
                  ))}
                </ul>
                <button className={`w-full py-2.5 rounded-xl text-xs font-bold transition-colors ${
                  plan.current
                    ? "bg-white text-orange-500 hover:bg-orange-50"
                    : plan.name === "Enterprise"
                    ? "bg-white text-gray-900 hover:bg-gray-100"
                    : "bg-gray-900 text-white hover:bg-gray-700"
                }`}>
                  {plan.current ? "Current Plan" : plan.name === "Enterprise" ? "Contact Sales" : "Switch Plan"}
                </button>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
