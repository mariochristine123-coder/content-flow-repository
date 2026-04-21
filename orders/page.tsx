"use client";
import { useState } from "react";
import Link from "next/link";
import { Search, Filter, MoreHorizontal, ChevronRight, Plus, Sparkles } from "lucide-react";
import { useOrders } from "@/lib/OrdersContext";
import { HeaderActions } from "@/components/layout/HeaderActions";

const statusConfig: Record<string, { bg: string; text: string; dot: string }> = {
  "In Progress": { bg: "bg-blue-50", text: "text-blue-700", dot: "bg-blue-500" },
  "In Review":   { bg: "bg-amber-50", text: "text-amber-700", dot: "bg-amber-500" },
  "Pending":     { bg: "bg-gray-100", text: "text-gray-600", dot: "bg-gray-400" },
  "Completed":   { bg: "bg-green-50", text: "text-green-700", dot: "bg-green-500" },
};

const filterTabs = ["All", "In Progress", "In Review", "Pending", "Completed"];

export default function OrdersPage() {
  const { orders, openModal } = useOrders();
  const [activeFilter, setActiveFilter] = useState("All");
  const [search, setSearch] = useState("");

  const filtered = orders
    .filter((o) => activeFilter === "All" || o.status === activeFilter)
    .filter((o) => o.title.toLowerCase().includes(search.toLowerCase()) || o.type.toLowerCase().includes(search.toLowerCase()));

  return (
    <div className="flex flex-col h-full">
      {/* Top bar */}
      <div className="flex items-center justify-between px-8 py-4 bg-white border-b border-gray-100">
        <nav className="flex items-center gap-2 text-sm text-gray-400 font-medium">
          <span className="hover:text-gray-700 cursor-pointer transition-colors">Home</span>
          <span>/</span>
          <span className="text-gray-900 font-semibold">Orders</span>
        </nav>
        <HeaderActions />
      </div>

      <div className="flex-1 overflow-y-auto px-8 py-6 space-y-6">
        {/* Heading */}
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-2xl font-bold text-gray-900 tracking-tight">All Orders</h1>
            <p className="text-sm text-gray-500 mt-1">
              {orders.length} total orders · {orders.filter((o) => o.status === "In Progress").length} in progress
            </p>
          </div>
          <button
            onClick={openModal}
            className="flex items-center gap-2 bg-gradient-to-r from-orange-400 to-rose-500 text-white text-sm font-bold px-5 py-2.5 rounded-xl hover:opacity-90 transition-opacity shadow-md"
          >
            <Plus className="w-4 h-4" /> New Order
          </button>
        </div>

        {/* Filters + Search */}
        <div className="flex items-center justify-between gap-4 flex-wrap">
          <div className="flex gap-1.5 flex-wrap">
            {filterTabs.map((tab) => (
              <button
                key={tab}
                onClick={() => setActiveFilter(tab)}
                className={`px-3.5 py-1.5 rounded-xl text-xs font-semibold transition-all ${
                  activeFilter === tab ? "bg-gray-900 text-white shadow" : "bg-white border border-gray-200 text-gray-600 hover:border-gray-300"
                }`}
              >
                {tab}
                {tab !== "All" && (
                  <span className="ml-1.5 opacity-60">{orders.filter((o) => o.status === tab).length}</span>
                )}
              </button>
            ))}
          </div>
          <div className="flex items-center gap-2">
            <div className="relative">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-3.5 h-3.5 text-gray-400" />
              <input
                type="text"
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                placeholder="Search orders..."
                className="bg-white border border-gray-200 rounded-xl pl-8 pr-3 py-2 text-xs text-gray-700 placeholder:text-gray-400 outline-none focus:border-orange-300 transition-colors w-48"
              />
            </div>
            <button className="flex items-center gap-2 bg-white border border-gray-200 text-gray-600 text-xs font-semibold px-3 py-2 rounded-xl hover:border-gray-300 transition-colors">
              <Filter className="w-3.5 h-3.5" /> Filter
            </button>
          </div>
        </div>

        {/* Table */}
        <div className="bg-white rounded-2xl border border-gray-100 shadow-sm overflow-hidden">
          <table className="w-full">
            <thead>
              <tr className="border-b border-gray-100">
                {["Order", "Type", "Status", "Progress", "Delivery", "Words", "Price", ""].map((h) => (
                  <th key={h} className="text-left px-5 py-3.5 text-[10px] font-semibold text-gray-400 uppercase tracking-wider">{h}</th>
                ))}
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-50">
              {filtered.map((order) => {
                const sc = statusConfig[order.status] ?? { bg: "bg-gray-100", text: "text-gray-600", dot: "bg-gray-400" };
                return (
                   <tr
                    key={order.id}
                    className={`hover:bg-gray-50/50 transition-colors group cursor-pointer ${order.is_new ? "animate-pulse-once" : ""}`}
                  >
                    <td className="px-5 py-4">
                      <Link href={`/orders/${order.id}`} className="flex items-center gap-3">
                        <div className={`w-10 h-10 rounded-xl bg-gradient-to-br ${order.gradient} overflow-hidden shrink-0 shadow-sm`}>
                          <img src={order.image} alt="" className="w-full h-full object-cover mix-blend-overlay opacity-75" />
                        </div>
                        <div>
                          <div className="flex items-center gap-2">
                            <p className="text-sm font-semibold text-gray-900 leading-snug max-w-[200px] truncate">{order.title}</p>
                            {order.is_new && (
                              <span className="inline-flex items-center gap-1 bg-orange-100 text-orange-600 text-[9px] font-black px-1.5 py-0.5 rounded-full shrink-0">
                                <Sparkles className="w-2.5 h-2.5" /> NEW
                              </span>
                            )}
                          </div>
                          <p className="text-[11px] text-gray-400 font-mono">{order.display_id}</p>
                        </div>
                      </Link>
                    </td>
                    <td className="px-5 py-4"><span className="text-xs text-gray-600 font-medium">{order.type}</span></td>
                    <td className="px-5 py-4">
                      <span className={`inline-flex items-center gap-1.5 text-[11px] font-bold px-2.5 py-1 rounded-full ${sc.bg} ${sc.text}`}>
                        <span className={`w-1.5 h-1.5 rounded-full ${sc.dot}`}></span>
                        {order.status}
                      </span>
                    </td>
                    <td className="px-5 py-4">
                      <div className="flex items-center gap-2">
                        <div className="w-20 h-1.5 bg-gray-100 rounded-full overflow-hidden">
                          <div className={`h-full rounded-full bg-gradient-to-r ${order.gradient}`} style={{ width: `${order.progress}%` }} />
                        </div>
                        <span className="text-[11px] text-gray-500 font-medium">{order.progress}%</span>
                      </div>
                    </td>
                    <td className="px-5 py-4"><span className="text-xs text-gray-600">{order.delivery_date}</span></td>
                    <td className="px-5 py-4"><span className="text-xs text-gray-600 font-medium">{order.words}</span></td>
                    <td className="px-5 py-4"><span className="text-sm font-bold text-gray-900">{order.price}</span></td>
                    <td className="px-5 py-4">
                      <div className="flex items-center gap-2 opacity-0 group-hover:opacity-100 transition-opacity">
                        <Link href={`/orders/${order.id}`} className="flex items-center gap-1 text-[11px] font-semibold text-orange-500 hover:text-orange-600">
                          View <ChevronRight className="w-3 h-3" />
                        </Link>
                        <button className="text-gray-400 hover:text-gray-600"><MoreHorizontal className="w-4 h-4" /></button>
                      </div>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>

          {filtered.length === 0 && (
            <div className="text-center py-16">
              <div className="w-12 h-12 bg-gray-100 rounded-2xl flex items-center justify-center mx-auto mb-3">
                <Package className="w-6 h-6 text-gray-400" />
              </div>
              <p className="text-sm font-semibold text-gray-600 mb-1">No orders found</p>
              <p className="text-xs text-gray-400 mb-4">Try adjusting your filters or place a new order.</p>
              <button
                onClick={openModal}
                className="inline-flex items-center gap-2 bg-gray-900 text-white text-xs font-bold px-4 py-2 rounded-xl hover:bg-gray-700 transition-colors"
              >
                <Plus className="w-3.5 h-3.5" /> Place New Order
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

function Package({ className }: { className?: string }) {
  return (
    <svg className={className} fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
      <path strokeLinecap="round" strokeLinejoin="round" d="M20.25 7.5l-.625 10.632a2.25 2.25 0 01-2.247 2.118H6.622a2.25 2.25 0 01-2.247-2.118L3.75 7.5M10 11.25h4M3.375 7.5h17.25c.621 0 1.125-.504 1.125-1.125v-1.5c0-.621-.504-1.125-1.125-1.125H3.375c-.621 0-1.125.504-1.125 1.125v1.5c0 .621.504 1.125 1.125 1.125z" />
    </svg>
  );
}
