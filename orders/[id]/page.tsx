"use client";
import { useState } from "react";
import { useParams, useRouter } from "next/navigation";
import Link from "next/link";
import { useOrders } from "@/lib/OrdersContext";
import { HeaderActions } from "@/components/layout/HeaderActions";
import {
  ArrowLeft, Calendar, FileText, Clock, CheckCircle,
  AlertCircle, MessageSquare, Download, MoreHorizontal,
  Sparkles, ChevronRight, Package, Type, DollarSign
} from "lucide-react";

const statusConfig: Record<string, { bg: string; text: string; dot: string; border: string }> = {
  "In Progress": { bg: "bg-blue-50",  text: "text-blue-700",  dot: "bg-blue-500",  border: "border-blue-200" },
  "In Review":   { bg: "bg-amber-50", text: "text-amber-700", dot: "bg-amber-500", border: "border-amber-200" },
  "Pending":     { bg: "bg-gray-100", text: "text-gray-600",  dot: "bg-gray-400",  border: "border-gray-200" },
  "Completed":   { bg: "bg-green-50", text: "text-green-700", dot: "bg-green-500", border: "border-green-200" },
};

const milestones = [
  { label: "Order Placed",       done: true,  time: "Apr 18 · 9:00 AM" },
  { label: "Writer Assigned",    done: true,  time: "Apr 18 · 11:30 AM" },
  { label: "First Draft",        done: true,  time: "Apr 20 · 2:15 PM" },
  { label: "Internal Review",    done: false, time: "Est. Apr 22" },
  { label: "Client Delivery",    done: false, time: "Est. Apr 24" },
];

const messages = [
  { from: "Sarah — Senior Writer", avatar: "https://i.pravatar.cc/150?img=5",   time: "2h ago",      text: "Hi! I've completed the first 4 articles of the series. I've attached them for your review. Let me know if the tone and format match your brand guidelines." },
  { from: "Alex — Account Manager", avatar: "https://i.pravatar.cc/150?img=12", time: "Yesterday",   text: "Just checking in — everything is on track! The remaining articles will be ready by the 22nd. Feel free to leave any comments directly on the docs." },
  { from: "You",                    avatar: "https://i.pravatar.cc/150?img=47", time: "3 days ago",  text: "Looks great so far! Please make sure each article ends with a strong CTA and includes at least 2 internal links. Thanks!" },
];

const deliverables = [
  { name: "Article_01_SaaS_Intro.docx",        size: "48 KB",  ready: true },
  { name: "Article_02_Onboarding.docx",         size: "52 KB",  ready: true },
  { name: "Article_03_Feature_Deep_Dive.docx",  size: "61 KB",  ready: true },
  { name: "Article_04_Case_Study.docx",         size: "55 KB",  ready: true },
  { name: "Articles_05-10.docx",               size: "—",      ready: false },
];

const formatDeliveryTime = (hours: number | null) => {
  if (hours === null || Number.isNaN(hours)) return "Not tracked yet";

  const roundedHours = Math.max(0, Math.round(hours));
  const days = Math.floor(roundedHours / 24);
  const restHours = roundedHours % 24;

  if (days === 0) return `${restHours} hours`;
  if (restHours === 0) return `${days} days`;
  return `${days} days ${restHours} hours`;
};

export default function OrderDetailPage() {
  const { id } = useParams<{ id: string }>();
  const router = useRouter();
  const { orders, completeOrder } = useOrders();
  const [deliveryHoursInput, setDeliveryHoursInput] = useState("");
  const [completionError, setCompletionError] = useState("");

  const order = orders.find((o) => o.id === id);

  if (!order) {
    return (
      <div className="flex flex-col items-center justify-center h-full text-gray-400 gap-4">
        <Package className="w-12 h-12" />
        <div className="text-center">
          <p className="text-sm font-semibold text-gray-600">Order not found</p>
          <p className="text-xs mt-1">This order may have been removed or doesn't exist.</p>
        </div>
        <Link href="/orders" className="flex items-center gap-2 text-xs font-semibold text-orange-500 hover:text-orange-600 transition-colors">
          <ArrowLeft className="w-3.5 h-3.5" /> Back to Orders
        </Link>
      </div>
    );
  }

  const sc = statusConfig[order.status] ?? statusConfig["Pending"];
  const doneCount = order.progress === 100 ? milestones.length : Math.floor((order.progress / 100) * milestones.length);
  const adjustedMilestones = milestones.map((m, i) => ({ ...m, done: i < doneCount }));
  const trackedDeliveryHours = typeof order.actual_delivery_hours === "number" ? order.actual_delivery_hours : null;

  const handleCompleteOrder = () => {
    const deliveryHours = Number(deliveryHoursInput || trackedDeliveryHours);

    if (!Number.isFinite(deliveryHours) || deliveryHours <= 0) {
      setCompletionError("Enter how many hours this order took before marking it complete.");
      return;
    }

    completeOrder(order.id, deliveryHours);
    setDeliveryHoursInput("");
    setCompletionError("");
  };

  return (
    <div className="flex flex-col h-full">
      {/* Top bar */}
      <div className="flex items-center justify-between px-8 py-4 bg-white border-b border-gray-100">
        <nav className="flex items-center gap-2 text-sm text-gray-400 font-medium">
          <Link href="/" className="hover:text-gray-700 transition-colors">Home</Link>
          <span>/</span>
          <Link href="/orders" className="hover:text-gray-700 transition-colors">Orders</Link>
          <span>/</span>
          <span className="text-gray-900 font-semibold truncate max-w-[200px]">{order.display_id}</span>
        </nav>
        <HeaderActions />
      </div>

      {/* Content */}
      <div className="flex-1 overflow-y-auto px-8 py-6 space-y-6">

        {/* Back + header */}
        <div>
          <button onClick={() => router.back()} className="flex items-center gap-1.5 text-xs text-gray-400 font-semibold hover:text-gray-700 transition-colors mb-4">
            <ArrowLeft className="w-3.5 h-3.5" /> Back to Orders
          </button>

          <div className="flex items-start justify-between gap-4 flex-wrap">
            <div className="flex items-start gap-4">
              {/* Gradient thumbnail */}
              <div className={`w-16 h-16 rounded-2xl bg-gradient-to-br ${order.gradient} overflow-hidden shrink-0 shadow-md`}>
                <img src={order.image} alt="" className="w-full h-full object-cover mix-blend-overlay opacity-75" />
              </div>
              <div>
                <div className="flex items-center gap-2 mb-1">
                  <h1 className="text-2xl font-extrabold text-gray-900 tracking-tight leading-snug">{order.title}</h1>
                  {order.is_new && (
                    <span className="inline-flex items-center gap-1 bg-orange-100 text-orange-600 text-[9px] font-black px-2 py-0.5 rounded-full shrink-0">
                      <Sparkles className="w-2.5 h-2.5" /> NEW
                    </span>
                  )}
                </div>
                <div className="flex items-center gap-3 flex-wrap">
                  <span className="text-xs text-gray-400 font-mono font-semibold">{order.display_id}</span>
                  <span className="text-gray-300">·</span>
                  <span className="text-xs text-gray-500 font-medium">{order.type}</span>
                  <span className="text-gray-300">·</span>
                  <span className="text-xs text-gray-500 font-medium">{order.words} words</span>
                </div>
              </div>
            </div>

            <div className="flex items-center gap-2">
              <span className={`inline-flex items-center gap-1.5 text-xs font-bold px-3 py-1.5 rounded-full border ${sc.bg} ${sc.text} ${sc.border}`}>
                <span className={`w-1.5 h-1.5 rounded-full ${sc.dot}`}></span>
                {order.status}
              </span>
              <button className="w-9 h-9 rounded-xl border border-gray-200 flex items-center justify-center text-gray-400 hover:bg-gray-50 transition-colors">
                <MoreHorizontal className="w-4 h-4" />
              </button>
            </div>
          </div>
        </div>

        {/* 3-column layout */}
        <div className="grid grid-cols-3 gap-6">

          {/* LEFT: progress + milestones + deliverables */}
          <div className="col-span-2 space-y-5">

            {/* Progress card */}
            <div className="bg-white rounded-2xl border border-gray-100 shadow-sm p-5">
              <div className="flex items-center justify-between mb-4">
                <h2 className="text-sm font-bold text-gray-900">Overall Progress</h2>
                <span className="text-lg font-extrabold text-gray-900">{order.progress}%</span>
              </div>
              <div className="h-3 bg-gray-100 rounded-full overflow-hidden mb-3">
                <div
                  className={`h-full rounded-full bg-gradient-to-r ${order.gradient} transition-all duration-700`}
                  style={{ width: `${order.progress}%` }}
                />
              </div>
              <div className="flex justify-between text-[11px] text-gray-400 font-medium">
                <span>Started</span>
                <span>Est. delivery: {order.delivery_date}</span>
              </div>
            </div>

            {/* Timeline */}
            <div className="bg-white rounded-2xl border border-gray-100 shadow-sm p-5">
              <h2 className="text-sm font-bold text-gray-900 mb-5">Order Timeline</h2>
              <div className="relative">
                {/* Vertical line */}
                <div className="absolute left-[11px] top-0 bottom-0 w-px bg-gray-100" />
                <div className="space-y-5">
                  {adjustedMilestones.map((m, i) => (
                    <div key={i} className="flex items-start gap-4 relative">
                      <div className={`w-[23px] h-[23px] rounded-full flex items-center justify-center shrink-0 z-10 border-2 ${
                        m.done ? "bg-green-500 border-green-500" : "bg-white border-gray-200"
                      }`}>
                        {m.done
                          ? <CheckCircle className="w-3.5 h-3.5 text-white fill-white" />
                          : <Clock className="w-3 h-3 text-gray-300" />
                        }
                      </div>
                      <div className="pt-0.5">
                        <p className={`text-sm font-semibold ${m.done ? "text-gray-900" : "text-gray-400"}`}>{m.label}</p>
                        <p className={`text-[11px] mt-0.5 ${m.done ? "text-gray-400" : "text-gray-300"}`}>{m.time}</p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* Deliverables */}
            <div className="bg-white rounded-2xl border border-gray-100 shadow-sm p-5">
              <h2 className="text-sm font-bold text-gray-900 mb-4">Deliverables</h2>
              <div className="space-y-2">
                {deliverables.map((file) => (
                  <div key={file.name} className={`flex items-center gap-3 p-3 rounded-xl border transition-all ${
                    file.ready ? "border-gray-200 hover:border-orange-200 hover:bg-orange-50/30 cursor-pointer" : "border-dashed border-gray-100 opacity-50"
                  }`}>
                    <div className={`w-8 h-8 rounded-lg flex items-center justify-center shrink-0 ${
                      file.ready ? "bg-blue-50" : "bg-gray-50"
                    }`}>
                      <FileText className={`w-4 h-4 ${file.ready ? "text-blue-500" : "text-gray-300"}`} />
                    </div>
                    <div className="flex-1 min-w-0">
                      <p className={`text-xs font-semibold truncate ${file.ready ? "text-gray-800" : "text-gray-400"}`}>{file.name}</p>
                      <p className="text-[10px] text-gray-400">{file.size}</p>
                    </div>
                    {file.ready && (
                      <button className="shrink-0 w-7 h-7 rounded-lg flex items-center justify-center text-gray-400 hover:text-orange-500 hover:bg-orange-50 transition-all">
                        <Download className="w-3.5 h-3.5" />
                      </button>
                    )}
                    {!file.ready && (
                      <span className="text-[10px] text-gray-300 font-medium shrink-0">Pending</span>
                    )}
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* RIGHT: details + messages */}
          <div className="space-y-5">

            {/* Order details card */}
            <div className="bg-white rounded-2xl border border-gray-100 shadow-sm p-5">
              <h2 className="text-sm font-bold text-gray-900 mb-4">Order Details</h2>
              <div className="space-y-3">
                {[
                  { label: "Order ID",    value: order.display_id,       icon: FileText },
                  { label: "Format",      value: order.type,     icon: Type },
                  { label: "Words",       value: order.words,    icon: FileText },
                  { label: "Price",       value: order.price,    icon: DollarSign },
                  { label: "Delivery",    value: order.delivery_date, icon: Calendar },
                  { label: "Actual Time", value: formatDeliveryTime(trackedDeliveryHours), icon: Clock },
                ].map(({ label, value, icon: Icon }) => (
                  <div key={label} className="flex items-center justify-between py-2 border-b border-gray-50 last:border-0">
                    <span className="text-[11px] text-gray-400 font-medium flex items-center gap-1.5">
                      <Icon className="w-3 h-3" /> {label}
                    </span>
                    <span className="text-xs font-semibold text-gray-800">{value}</span>
                  </div>
                ))}
              </div>
            </div>

            <div className="bg-white rounded-2xl border border-gray-100 shadow-sm p-5">
              <h2 className="text-sm font-bold text-gray-900 mb-1">Completion</h2>
              <p className="text-xs text-gray-400 mb-4">
                Mark this order complete and record the real delivery time for dashboard stats.
              </p>
              <label className="block text-xs font-semibold text-gray-700 mb-1.5">Actual delivery time</label>
              <div className="flex items-center gap-2">
                <input
                  type="number"
                  min="1"
                  value={deliveryHoursInput}
                  onChange={(event) => {
                    setDeliveryHoursInput(event.target.value);
                    setCompletionError("");
                  }}
                  placeholder={trackedDeliveryHours ? String(trackedDeliveryHours) : "Hours"}
                  className="min-w-0 flex-1 bg-gray-50 border border-gray-200 rounded-xl px-3 py-2.5 text-sm text-gray-800 outline-none focus:border-orange-300 focus:bg-white transition-colors"
                />
                <span className="text-xs text-gray-400 font-medium">hours</span>
              </div>
              {completionError && (
                <p className="flex items-start gap-1.5 text-xs text-red-500 font-medium mt-2">
                  <AlertCircle className="w-3.5 h-3.5 shrink-0 mt-0.5" /> {completionError}
                </p>
              )}
              {order.status === "Completed" && (
                <p className="flex items-center gap-1.5 text-xs text-green-600 font-semibold mt-3">
                  <CheckCircle className="w-3.5 h-3.5" /> Completed in {formatDeliveryTime(trackedDeliveryHours)}
                </p>
              )}
              <button
                type="button"
                onClick={handleCompleteOrder}
                className="w-full mt-4 flex items-center justify-center gap-1.5 text-xs font-bold bg-green-600 text-white py-2.5 rounded-xl hover:bg-green-700 transition-colors"
              >
                <CheckCircle className="w-3.5 h-3.5" /> {order.status === "Completed" ? "Update Completion Time" : "Mark Complete"}
              </button>
            </div>

            {/* Messages */}
            <div className="bg-white rounded-2xl border border-gray-100 shadow-sm p-5">
              <div className="flex items-center justify-between mb-4">
                <h2 className="text-sm font-bold text-gray-900">Messages</h2>
                <span className="text-[10px] font-bold bg-orange-100 text-orange-600 px-1.5 py-0.5 rounded-full">
                  {messages.filter(m => m.from !== "You").length} new
                </span>
              </div>
              <div className="space-y-4">
                {messages.map((msg, i) => (
                  <div key={i} className="flex items-start gap-2.5">
                    <img src={msg.avatar} alt={msg.from} className="w-7 h-7 rounded-full object-cover border border-gray-100 shrink-0 mt-0.5" />
                    <div className="flex-1 min-w-0">
                      <div className="flex items-center justify-between mb-1">
                        <span className="text-[11px] font-bold text-gray-800 truncate">{msg.from}</span>
                        <span className="text-[10px] text-gray-300 shrink-0 ml-1">{msg.time}</span>
                      </div>
                      <p className="text-[11px] text-gray-500 leading-relaxed">{msg.text}</p>
                    </div>
                  </div>
                ))}
              </div>
              <button className="w-full mt-4 flex items-center justify-center gap-1.5 text-xs font-semibold text-orange-500 hover:text-orange-600 transition-colors py-2 border border-dashed border-orange-200 rounded-xl hover:bg-orange-50">
                <MessageSquare className="w-3.5 h-3.5" /> Reply
              </button>
            </div>

            {/* Quick actions */}
            <div className="bg-white rounded-2xl border border-gray-100 shadow-sm p-5">
              <h2 className="text-sm font-bold text-gray-900 mb-3">Quick Actions</h2>
              <div className="space-y-2">
                {[
                  { label: "Request Revision",   color: "text-orange-500 hover:bg-orange-50" },
                  { label: "Approve & Close",     color: "text-green-600 hover:bg-green-50", action: handleCompleteOrder },
                  { label: "Cancel Order",        color: "text-red-500 hover:bg-red-50" },
                ].map(({ label, color, action }) => (
                  <button key={label} onClick={action} className={`w-full flex items-center justify-between px-4 py-2.5 rounded-xl border border-gray-100 text-xs font-semibold transition-all ${color}`}>
                    {label}
                    <ChevronRight className="w-3.5 h-3.5" />
                  </button>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
