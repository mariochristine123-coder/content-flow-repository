"use client";
import { useEffect, useState } from "react";
import { Bell, Search, Star, Paperclip, MoreHorizontal, ChevronRight } from "lucide-react";
import { HeaderActions } from "@/components/layout/HeaderActions";
import { useAuth } from "@/lib/AuthContext";

const messages = [
  {
    id: 1,
    from: "Alex — Content Manager",
    avatar: "https://i.pravatar.cc/150?img=12",
    subject: "Your 10-Part Blog Series is ready for review",
    preview: "Hi! We've completed the first draft of your blog series. Please review and leave comments by Friday...",
    time: "2m ago",
    unread: true,
    starred: true,
    tag: "Review",
    tagColor: "bg-amber-100 text-amber-700",
  },
  {
    id: 2,
    from: "ContentFlow System",
    avatar: null,
    subject: "Order #CF-0042 — Status Updated to In Progress",
    preview: "Your LinkedIn Thought Leadership Articles order has moved to In Progress. Estimated delivery: 3 days...",
    time: "1h ago",
    unread: true,
    starred: false,
    tag: "Update",
    tagColor: "bg-blue-100 text-blue-700",
  },
  {
    id: 3,
    from: "Sarah — Senior Copywriter",
    avatar: "https://i.pravatar.cc/150?img=5",
    subject: "Question about brand voice guidelines",
    preview: "Hey! Before I start on the email sequence, could you share any existing brand docs or tone preferences?...",
    time: "3h ago",
    unread: true,
    starred: false,
    tag: "Question",
    tagColor: "bg-purple-100 text-purple-700",
  },
  {
    id: 4,
    from: "Billing Team",
    avatar: null,
    subject: "Invoice #INV-2025-04 — Payment Received",
    preview: "Thank you! We've received your payment of $1,240 for the April content package. Your receipt is attached...",
    time: "Yesterday",
    unread: false,
    starred: false,
    tag: "Billing",
    tagColor: "bg-green-100 text-green-700",
  },
  {
    id: 5,
    from: "James — Account Manager",
    avatar: "https://i.pravatar.cc/150?img=33",
    subject: "Q2 Content Strategy — Let's align!",
    preview: "Hope you're doing well! I wanted to touch base on your Q2 content roadmap and see if we can schedule a quick call...",
    time: "2 days ago",
    unread: false,
    starred: true,
    tag: "Strategy",
    tagColor: "bg-indigo-100 text-indigo-700",
  },
  {
    id: 6,
    from: "ContentFlow System",
    avatar: null,
    subject: "Order #CF-0039 — Delivered Successfully",
    preview: "Great news! Your Whitepaper: AI in Modern Finance has been delivered. Please confirm delivery and leave a review...",
    time: "3 days ago",
    unread: false,
    starred: false,
    tag: "Delivered",
    tagColor: "bg-emerald-100 text-emerald-700",
  },
];

const tabs = ["All", "Unread", "Starred", "Archived"];

type SentReplies = Record<number, { text: string; time: string }[]>;

export default function InboxPage() {
  const { user } = useAuth();
  const [activeTab, setActiveTab] = useState("All");
  const [search, setSearch] = useState("");
  const [selectedId, setSelectedId] = useState<number | null>(1);
  const [replyText, setReplyText] = useState("");
  const [sentReplies, setSentReplies] = useState<SentReplies>({});

  useEffect(() => {
    if (!user) {
      setSentReplies({});
      return;
    }

    try {
      const stored = localStorage.getItem(`cf_inbox_replies_${user.id}`);
      setSentReplies(stored ? (JSON.parse(stored) as SentReplies) : {});
    } catch {
      localStorage.removeItem(`cf_inbox_replies_${user.id}`);
      setSentReplies({});
    }
  }, [user]);

  const filtered = messages.filter((m) => {
    if (activeTab === "Unread") return m.unread;
    if (activeTab === "Starred") return m.starred;
    return true;
  }).filter((m) =>
    m.subject.toLowerCase().includes(search.toLowerCase()) ||
    m.from.toLowerCase().includes(search.toLowerCase())
  );

  const selected = messages.find((m) => m.id === selectedId);

  const selectedReplies = selectedId ? sentReplies[selectedId] || [] : [];

  const sendReply = () => {
    if (!selectedId || !replyText.trim()) return;

    const newReply = {
      text: replyText.trim(),
      time: "Just now",
    };

    setSentReplies((prev) => {
      const nextReplies = {
        ...prev,
        [selectedId]: [...(prev[selectedId] || []), newReply],
      };

      if (user) {
        localStorage.setItem(`cf_inbox_replies_${user.id}`, JSON.stringify(nextReplies));
      }

      return nextReplies;
    });
    setReplyText("");
  };

  return (
    <div className="flex flex-col h-full">
      {/* Top bar */}
      <div className="flex items-center justify-between px-8 py-4 bg-white border-b border-gray-100">
        <nav className="flex items-center gap-2 text-sm text-gray-400 font-medium">
          <span className="hover:text-gray-700 cursor-pointer transition-colors">Home</span>
          <span>/</span>
          <span className="text-gray-900 font-semibold">Inbox</span>
        </nav>
        <HeaderActions />
      </div>

      {/* Main */}
      <div className="flex flex-1 overflow-hidden">
        {/* Message list */}
        <div className="w-[340px] shrink-0 border-r border-gray-100 bg-white flex flex-col">
          {/* Header */}
          <div className="px-5 pt-5 pb-3">
            <div className="flex items-center justify-between mb-4">
              <h1 className="text-xl font-bold text-gray-900">Inbox</h1>
              <span className="bg-orange-100 text-orange-600 text-[11px] font-bold px-2 py-0.5 rounded-full">
                {messages.filter((m) => m.unread).length} new
              </span>
            </div>
            {/* Search */}
            <div className="relative">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-3.5 h-3.5 text-gray-400" />
              <input
                type="text"
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                placeholder="Search messages..."
                className="w-full bg-gray-50 border border-gray-200 rounded-xl pl-8 pr-3 py-2 text-xs text-gray-700 placeholder:text-gray-400 outline-none focus:border-orange-300 transition-colors"
              />
            </div>
          </div>

          {/* Tabs */}
          <div className="flex gap-1 px-5 pb-3">
            {tabs.map((tab) => (
              <button
                key={tab}
                onClick={() => setActiveTab(tab)}
                className={`px-3 py-1 rounded-lg text-xs font-semibold transition-all ${
                  activeTab === tab
                    ? "bg-gray-900 text-white"
                    : "text-gray-500 hover:bg-gray-100"
                }`}
              >
                {tab}
              </button>
            ))}
          </div>

          {/* Messages */}
          <div className="flex-1 overflow-y-auto divide-y divide-gray-50">
            {filtered.map((msg) => (
              <button
                key={msg.id}
                onClick={() => setSelectedId(msg.id)}
                className={`w-full text-left px-5 py-3.5 hover:bg-gray-50 transition-colors ${
                  selectedId === msg.id ? "bg-orange-50 border-l-2 border-orange-400" : ""
                }`}
              >
                <div className="flex items-start gap-3">
                  {/* Avatar */}
                  <div className="shrink-0 mt-0.5">
                    {msg.avatar ? (
                      <img src={msg.avatar} alt={msg.from} className="w-8 h-8 rounded-full object-cover" />
                    ) : (
                      <div className="w-8 h-8 rounded-full bg-gradient-to-br from-orange-400 to-rose-500 flex items-center justify-center">
                        <Bell className="w-3.5 h-3.5 text-white" />
                      </div>
                    )}
                  </div>
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center justify-between mb-0.5">
                      <span className={`text-xs font-semibold truncate ${msg.unread ? "text-gray-900" : "text-gray-600"}`}>
                        {msg.from}
                      </span>
                      <span className="text-[10px] text-gray-400 shrink-0 ml-2">{msg.time}</span>
                    </div>
                    <p className={`text-xs truncate mb-1 ${msg.unread ? "text-gray-800 font-medium" : "text-gray-600"}`}>
                      {msg.subject}
                    </p>
                    <div className="flex items-center gap-1.5">
                      <span className={`text-[9px] font-bold px-1.5 py-0.5 rounded-full ${msg.tagColor}`}>
                        {msg.tag}
                      </span>
                      {msg.unread && <span className="w-1.5 h-1.5 rounded-full bg-orange-400"></span>}
                      {msg.starred && <Star className="w-2.5 h-2.5 text-amber-400 fill-amber-400" />}
                    </div>
                  </div>
                </div>
              </button>
            ))}
          </div>
        </div>

        {/* Message detail */}
        <div className="flex-1 flex flex-col bg-gray-50/30 overflow-y-auto">
          {selected ? (
            <div className="p-8 max-w-2xl">
              {/* Subject */}
              <div className="flex items-start justify-between mb-6">
                <div>
                  <span className={`text-[10px] font-bold px-2 py-0.5 rounded-full mb-2 inline-block ${selected.tagColor}`}>
                    {selected.tag}
                  </span>
                  <h2 className="text-xl font-bold text-gray-900 leading-snug">{selected.subject}</h2>
                </div>
                <button className="text-gray-400 hover:text-gray-600">
                  <MoreHorizontal className="w-5 h-5" />
                </button>
              </div>

              {/* Sender info */}
              <div className="flex items-center gap-3 mb-6 p-4 bg-white rounded-2xl border border-gray-100 shadow-sm">
                {selected.avatar ? (
                  <img src={selected.avatar} alt={selected.from} className="w-10 h-10 rounded-full object-cover" />
                ) : (
                  <div className="w-10 h-10 rounded-full bg-gradient-to-br from-orange-400 to-rose-500 flex items-center justify-center">
                    <Bell className="w-4 h-4 text-white" />
                  </div>
                )}
                <div>
                  <p className="text-sm font-semibold text-gray-900">{selected.from}</p>
                  <p className="text-xs text-gray-400">to you · {selected.time}</p>
                </div>
              </div>

              {/* Body */}
              <div className="bg-white rounded-2xl p-6 border border-gray-100 shadow-sm mb-6">
                <p className="text-sm text-gray-700 leading-relaxed">{selected.preview}</p>
                <br />
                <p className="text-sm text-gray-700 leading-relaxed">
                  Please let us know if you have any questions or feedback. We're always here to help make your content
                  the best it can be.
                </p>
                <br />
                <p className="text-sm text-gray-700">
                  Best regards,<br />
                  <span className="font-semibold">{selected.from.split("—")[0].trim()}</span><br />
                  ContentFlow Team
                </p>
              </div>

              {selectedReplies.length > 0 && (
                <div className="space-y-3 mb-6">
                  {selectedReplies.map((reply, index) => (
                    <div key={`${reply.time}-${index}`} className="ml-auto max-w-xl bg-gradient-to-r from-orange-50 to-rose-50 rounded-2xl p-4 border border-orange-100 shadow-sm">
                      <div className="flex items-center justify-between mb-2">
                        <p className="text-xs font-bold text-gray-900">You</p>
                        <span className="text-[10px] text-gray-400">{reply.time}</span>
                      </div>
                      <p className="text-sm text-gray-700 leading-relaxed whitespace-pre-wrap">{reply.text}</p>
                    </div>
                  ))}
                </div>
              )}

              {/* Reply */}
              <div className="bg-white rounded-2xl border border-gray-200 shadow-sm p-4">
                <p className="text-xs text-gray-500 font-medium mb-3">Reply to {selected.from}</p>
                <textarea
                  rows={4}
                  value={replyText}
                  onChange={(e) => setReplyText(e.target.value)}
                  onKeyDown={(e) => {
                    if ((e.ctrlKey || e.metaKey) && e.key === "Enter") {
                      e.preventDefault();
                      sendReply();
                    }
                  }}
                  placeholder="Write your reply..."
                  className="w-full text-sm text-gray-700 placeholder:text-gray-400 outline-none resize-none bg-transparent"
                />
                <div className="flex items-center justify-between pt-3 border-t border-gray-100">
                  <button className="text-gray-400 hover:text-gray-600 transition-colors">
                    <Paperclip className="w-4 h-4" />
                  </button>
                  <button
                    type="button"
                    onClick={sendReply}
                    disabled={!replyText.trim()}
                    className="bg-gray-900 text-white text-xs font-bold px-4 py-2 rounded-xl hover:bg-gray-700 transition-colors flex items-center gap-2 disabled:opacity-40 disabled:cursor-not-allowed disabled:hover:bg-gray-900"
                  >
                    Send Reply <ChevronRight className="w-3.5 h-3.5" />
                  </button>
                </div>
              </div>
            </div>
          ) : (
            <div className="flex-1 flex items-center justify-center text-gray-400">
              <p className="text-sm">Select a message to read</p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
