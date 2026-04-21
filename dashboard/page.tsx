"use client";
import { useState } from "react";
import Link from "next/link";
import { TrendingUp, TrendingDown, MoreHorizontal, Paperclip, ArrowUp, Plus, Sparkles } from "lucide-react";
import { useOrders } from "@/lib/OrdersContext";
import { HeaderActions } from "@/components/layout/HeaderActions";

const statusColor: Record<string, string> = {
  "In Progress": "bg-blue-100 text-blue-700",
  "In Review": "bg-amber-100 text-amber-700",
  "Pending": "bg-gray-100 text-gray-600",
  "Completed": "bg-green-100 text-green-700",
};

type CardOrder = {
  id: string | number;
  title: string;
  type: string;
  status: string;
  badge?: string;
  gradient: string;
  image: string;
  is_new?: boolean;
};

const formatDeliveryTime = (hours: number | null) => {
  if (hours === null || Number.isNaN(hours)) return "N/A";

  const roundedHours = Math.max(0, Math.round(hours));
  const days = Math.floor(roundedHours / 24);
  const restHours = roundedHours % 24;

  if (days === 0) return `${restHours}h`;
  if (restHours === 0) return `${days}d`;
  return `${days}d ${restHours}h`;
};

const getActualDeliveryHours = (order: { actual_delivery_hours?: number; created_at?: string; completed_at?: string }) => {
  if (typeof order.actual_delivery_hours === "number") return order.actual_delivery_hours;
  if (!order.created_at || !order.completed_at) return null;

  const createdAt = new Date(order.created_at).getTime();
  const completedAt = new Date(order.completed_at).getTime();
  if (Number.isNaN(createdAt) || Number.isNaN(completedAt) || completedAt < createdAt) return null;

  return (completedAt - createdAt) / (1000 * 60 * 60);
};

const getRepeatClientCount = () => {
  if (typeof window === "undefined") return 0;

  return Object.keys(localStorage).filter((key) => {
    if (!key.startsWith("cf_orders_")) return false;

    try {
      const clientOrders = JSON.parse(localStorage.getItem(key) || "[]") as unknown[];
      return clientOrders.length > 1;
    } catch {
      return false;
    }
  }).length;
};

function OrderCard({ order }: { order: CardOrder }) {
  return (
    <div
      className="group relative rounded-2xl overflow-hidden border-4 border-white shadow-md cursor-pointer hover:shadow-xl hover:-translate-y-1 transition-all duration-300"
      style={{ boxShadow: "0 0 0 2px #e5e7eb, 0 4px 16px 0 rgba(0,0,0,0.08)" }}
    >
      <div className={`relative h-44 bg-gradient-to-br ${order.gradient} overflow-hidden`}>
        <img src={order.image} alt={order.title} className="absolute inset-0 w-full h-full object-cover mix-blend-overlay opacity-80" />
        {order.badge && (
          <div className="absolute top-3 right-3 bg-white text-gray-900 text-[9px] font-black px-2 py-1 rounded-full tracking-wider shadow">
            {order.badge}
          </div>
        )}
        {order.is_new && (
          <div className="absolute top-3 left-3 bg-orange-500 text-white text-[9px] font-black px-2 py-1 rounded-full tracking-wider shadow flex items-center gap-1">
            <Sparkles className="w-2.5 h-2.5" /> NEW
          </div>
        )}
      </div>
      <div className="p-3 bg-white">
        <p className="text-sm font-semibold text-gray-900 leading-snug line-clamp-2 mb-2">{order.title}</p>
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-1.5">
            <div className="w-3.5 h-3.5 rounded-full bg-gray-100 flex items-center justify-center">
              <span className="text-[7px]">✦</span>
            </div>
            <span className="text-[11px] text-gray-500 font-medium">
              Type: <span className="text-gray-700">{order.type}</span>
            </span>
          </div>
          <button className="text-gray-400 hover:text-gray-600">
            <MoreHorizontal className="w-4 h-4" />
          </button>
        </div>
      </div>
    </div>
  );
}

export default function Dashboard() {
  const [prompt, setPrompt] = useState("");
  const { orders, openModal } = useOrders();

  const recentOrders = orders.slice(0, 8);
  const row1 = recentOrders.slice(0, 4);
  const row2 = recentOrders.slice(4, 8);
  const completedOrders = orders.filter((order) => order.status === "Completed");
  const activeOrders = orders.filter((order) => order.status !== "Completed");
  const deliveryHours = completedOrders
    .map(getActualDeliveryHours)
    .filter((hours): hours is number => typeof hours === "number");
  const averageDeliveryHours =
    deliveryHours.length > 0
      ? deliveryHours.reduce((total, hours) => total + hours, 0) / deliveryHours.length
      : null;
  const stats = [
    { label: "Active Orders", value: String(activeOrders.length), change: "live", up: true, sub: "orders not completed yet" },
    { label: "Orders Completed", value: String(completedOrders.length), change: "actual", up: true, sub: "orders marked complete" },
    { label: "Avg. Delivery Time", value: formatDeliveryTime(averageDeliveryHours), change: deliveryHours.length ? `${deliveryHours.length} tracked` : "no data", up: Boolean(deliveryHours.length), sub: "from completed orders" },
    { label: "Repeat Clients", value: String(getRepeatClientCount()), change: "local", up: true, sub: "clients with 2+ orders saved" },
  ];

  return (
    <div className="flex flex-col h-full">
      <div className="flex items-center justify-between px-8 py-4 bg-white border-b border-gray-100">
        <nav className="flex items-center gap-2 text-sm text-gray-400 font-medium">
          <Link href="/" className="hover:text-gray-700 cursor-pointer transition-colors">Home</Link>
          <span>/</span>
          <span className="text-gray-900 font-semibold">Dashboard</span>
        </nav>
        <div className="flex items-center gap-3">
          <button onClick={openModal} className="flex items-center gap-2 bg-gradient-to-r from-orange-400 to-rose-500 text-white text-xs font-bold px-3.5 py-2 rounded-xl hover:opacity-90 transition-opacity shadow-md">
            <Plus className="w-3.5 h-3.5" /> New Order
          </button>
          <HeaderActions />
        </div>
      </div>

      <div className="flex-1 overflow-y-auto custom-scrollbar px-8 py-6 space-y-8">
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-2xl font-bold text-gray-900 tracking-tight">My Dashboard</h1>
            <p className="text-sm text-gray-500 mt-1">Track and manage all your content orders in one place.</p>
          </div>
        </div>

        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
          {stats.map((stat) => (
            <div key={stat.label} className="bg-white rounded-2xl p-5 border border-gray-100 shadow-sm hover:shadow-md transition-shadow">
              <p className="text-xs text-gray-500 font-medium mb-3">{stat.label}</p>
              <div className="flex items-end gap-2 mb-1">
                <span className="text-2xl font-bold text-gray-900 tracking-tight">{stat.value}</span>
                <div className={`flex items-center gap-0.5 mb-0.5 text-xs font-bold px-1.5 py-0.5 rounded-full ${stat.up ? "text-green-700 bg-green-50" : "text-red-600 bg-red-50"}`}>
                  {stat.up ? <TrendingUp className="w-3 h-3" /> : <TrendingDown className="w-3 h-3" />}
                  {stat.change}
                </div>
              </div>
              <p className="text-[11px] text-gray-400">{stat.sub}</p>
            </div>
          ))}
        </div>

        <div className="flex items-center justify-between">
          <h2 className="text-base font-bold text-gray-900">Recent Orders</h2>
          <Link href="/orders" className="text-sm text-gray-500 font-medium hover:text-orange-500 transition-colors underline underline-offset-2 decoration-gray-300 hover:decoration-orange-400">View All</Link>
        </div>

        {row1.length > 0 && (
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
            {row1.map((order) => <OrderCard key={order.id} order={order} />)}
          </div>
        )}
        {row2.length > 0 && (
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
            {row2.map((order) => <OrderCard key={order.id} order={order} />)}
          </div>
        )}
        {orders.length === 0 && (
          <div className="text-center py-16 bg-white rounded-2xl border border-gray-100">
            <p className="text-sm font-semibold text-gray-600 mb-1">No orders yet</p>
            <p className="text-xs text-gray-400 mb-4">Place your first content order to get started.</p>
            <button onClick={openModal} className="inline-flex items-center gap-2 bg-gray-900 text-white text-xs font-bold px-4 py-2 rounded-xl">
              <Plus className="w-3.5 h-3.5" /> Place New Order
            </button>
          </div>
        )}
      </div>

      <div className="px-8 py-5 bg-white border-t border-gray-100">
        <div className="max-w-2xl mx-auto">
          <div className="bg-white border border-gray-200 rounded-2xl shadow-md overflow-hidden">
            <div className="flex items-center px-4 py-3.5">
              <input type="text" value={prompt} onChange={(e) => setPrompt(e.target.value)}
                onKeyDown={(e) => { if (e.key === "Enter" && prompt.trim()) openModal(); }}
                placeholder="Request a new content order or ask anything..."
                className="flex-1 text-sm text-gray-700 placeholder:text-gray-400 outline-none bg-transparent font-medium" />
            </div>
            <div className="flex items-center justify-between px-4 pb-3">
              <button className="p-1.5 rounded-lg text-gray-400 hover:text-gray-600 hover:bg-gray-100 transition-colors">
                <Paperclip className="w-4 h-4" />
              </button>
              <button onClick={() => { if (prompt.trim()) openModal(); }}
                className={`flex items-center justify-center w-8 h-8 rounded-xl transition-all ${prompt.trim() ? "bg-gray-900 text-white shadow-md hover:bg-gray-700" : "bg-gray-100 text-gray-400 cursor-not-allowed"}`}
                disabled={!prompt.trim()}>
                <ArrowUp className="w-4 h-4" />
              </button>
            </div>
          </div>
          <p className="text-center text-[11px] text-gray-400 mt-2 font-medium">ContentFlow AI is in beta and responses may vary. Verify all order details before submitting.</p>
        </div>
      </div>
    </div>
  );
}
