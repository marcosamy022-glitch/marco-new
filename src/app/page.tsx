'use client';

import React, { useState, useRef } from 'react';
import { 
  LayoutDashboard, 
  BookOpen, 
  MessageSquare, 
  Users, 
  Send, 
  ShieldAlert,
  Lock,
  Globe,
  MessageCircle,
  Calendar,
  Filter,
  Mail
} from 'lucide-react';

export default function AurenDashboard() {
  const [activeTab, setActiveTab] = useState('dashboard');
  const [selectedChat, setSelectedChat] = useState<number | null>(1);
  const [replyText, setReplyText] = useState('');
  
  // Timeframe and custom date state
  const [timeframe, setTimeframe] = useState<'today' | 'weeks' | 'months' | 'years' | 'custom'>('today');
  const [selectedDate, setSelectedDate] = useState<string>('');
  const [selectedChannelFilter, setSelectedChannelFilter] = useState<string | null>(null);

  const dateInputRef = useRef<HTMLInputElement>(null);

  const [conversations, setConversations] = useState([
    {
      id: 1,
      customer: 'Sami Hassan',
      channel: 'Website',
      status: 'escalated',
      intent: 'complaint',
      lastMessage: 'Do you offer custom sizing for oversized hoodies?',
      time: '10m ago',
      messages: [
        { sender: 'customer', text: 'Hi, I want to know about your sweatpants.' },
        { sender: 'ai', text: 'Hello! Our oversized heavy-cotton sweatpants come in M, L, and XL.' },
        { sender: 'customer', text: 'Do you offer custom sizing for oversized hoodies?' },
        { sender: 'ai', text: 'ESCALATE' }
      ]
    },
    {
      id: 2,
      customer: 'Nour El-Din',
      channel: 'Gmail',
      status: 'ai_handled',
      intent: 'product_inquiry',
      lastMessage: 'Requesting wholesale catalog for gym wear.',
      time: '45m ago',
      messages: [
        { sender: 'customer', text: 'Hi AUREN team, do you have a B2B catalog for oversized apparel?' },
        { sender: 'ai', text: 'Hello Nour! I have sent our digital summer catalog to your email address.' }
      ]
    },
    {
      id: 3,
      customer: 'Omar Farouk',
      channel: 'TikTok',
      status: 'ai_handled',
      intent: 'product_inquiry',
      lastMessage: 'Do you ship to Alexandria?',
      time: '2h ago',
      messages: [
        { sender: 'customer', text: 'Do you ship to Alexandria?' },
        { sender: 'ai', text: 'Yes! We deliver across all governorates in Egypt within 2-4 business days.' }
      ]
    },
    {
      id: 4,
      customer: 'Youssef Ali',
      channel: 'Instagram',
      status: 'ai_handled',
      intent: 'lead',
      lastMessage: 'When is the next drop?',
      time: '3h ago',
      messages: [
        { sender: 'customer', text: 'When is the next drop?' },
        { sender: 'ai', text: 'Our Summer Collection launches this Friday at 6 PM!' }
      ]
    },
    {
      id: 5,
      customer: 'Mariam Ahmed',
      channel: 'WhatsApp',
      status: 'resolved',
      intent: 'order_status',
      lastMessage: 'Thanks, received my order!',
      time: '5h ago',
      messages: [
        { sender: 'customer', text: 'Where is order #4082?' },
        { sender: 'ai', text: 'Your order is currently out for delivery with the courier.' }
      ]
    }
  ]);

  // Multiplier logic for UI display based on date or timeframe selection
  const timeframeMultipliers = {
    today: 1,
    weeks: 7,
    months: 30,
    years: 365,
    custom: 1
  };

  const mult = timeframeMultipliers[timeframe];
  const totalChatsCount = 15 * mult;
  const hotLeadsCount = Math.round(2 * mult);
  const websiteCount = 5 * mult;
  const instagramCount = 4 * mult;
  const whatsappCount = 3 * mult;
  const gmailCount = 2 * mult;
  const tiktokCount = 1 * mult;

  const filteredConversations = selectedChannelFilter
    ? conversations.filter(c => c.channel.toLowerCase() === selectedChannelFilter.toLowerCase())
    : conversations;

  const activeConversation = conversations.find(c => c.id === selectedChat);

  const handleChannelClick = (channelName: string) => {
    setSelectedChannelFilter(channelName);
    setActiveTab('inbox');
    const firstConv = conversations.find(c => c.channel.toLowerCase() === channelName.toLowerCase());
    if (firstConv) {
      setSelectedChat(firstConv.id);
    }
  };

  const handleSendMessage = () => {
    if (!replyText.trim() || !selectedChat) return;
    setConversations(prev => prev.map(c => {
      if (c.id === selectedChat) {
        return {
          ...c,
          status: 'resolved',
          messages: [...c.messages, { sender: 'human_agent', text: replyText }]
        };
      }
      return c;
    }));
    setReplyText('');
  };

  // Open the native hidden date picker when clicking the calendar icon
  const handleCalendarButtonClick = () => {
    if (dateInputRef.current) {
      dateInputRef.current.showPicker();
    }
  };

  // Triggered when a custom date is chosen from the calendar
  const handleDateChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const val = e.target.value;
    if (val) {
      setSelectedDate(val);
      setTimeframe('custom');
    }
  };

  return (
    <div className="flex h-screen bg-[#060813] text-slate-100 font-sans">
      {/* SIDEBAR NAVIGATION */}
      <aside className="w-64 border-r border-slate-800/80 bg-[#0A0D1D] flex flex-col justify-between p-4">
        <div>
          {/* LOGO HEADER */}
          <div className="px-2 py-4 border-b border-slate-800/80 mb-6 flex flex-col items-start gap-1">
            <div className="flex items-center gap-3">
              <div className="w-9 h-9 rounded-xl bg-gradient-to-tr from-cyan-500 via-blue-600 to-purple-600 p-[2px] flex items-center justify-center shadow-lg shadow-cyan-500/20">
                <div className="w-full h-full bg-[#060813] rounded-[10px] flex items-center justify-center">
                  <span className="font-extrabold text-xl text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 via-blue-400 to-purple-500 tracking-tighter">
                    Λ
                  </span>
                </div>
              </div>
              <div>
                <h1 className="font-black text-xl tracking-widest text-white flex items-center gap-1 font-mono">
                  <span>ΛUREN</span>
                </h1>
              </div>
            </div>
            <p className="text-[9px] font-bold tracking-widest text-cyan-400 uppercase mt-1">
              YOUR BUSINESS. RUNNING ITSELF.
            </p>
          </div>

          <nav className="space-y-1">
            <button
              onClick={() => setActiveTab('dashboard')}
              className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-medium transition ${
                activeTab === 'dashboard' 
                  ? 'bg-gradient-to-r from-cyan-500/10 to-blue-500/10 text-cyan-400 border border-cyan-500/30' 
                  : 'text-slate-400 hover:bg-slate-800/60 hover:text-slate-200'
              }`}
            >
              <LayoutDashboard size={18} /> Overview
            </button>
            <button
              onClick={() => {
                setActiveTab('inbox');
                setSelectedChannelFilter(null);
              }}
              className={`w-full flex items-center justify-between px-3 py-2.5 rounded-lg text-sm font-medium transition ${
                activeTab === 'inbox' 
                  ? 'bg-gradient-to-r from-cyan-500/10 to-blue-500/10 text-cyan-400 border border-cyan-500/30' 
                  : 'text-slate-400 hover:bg-slate-800/60 hover:text-slate-200'
              }`}
            >
              <div className="flex items-center gap-3">
                <MessageSquare size={18} /> Unified Inbox
              </div>
              <span className="bg-red-500/20 text-red-400 text-xs px-2 py-0.5 rounded-full border border-red-500/30 font-semibold">1</span>
            </button>
            <button
              onClick={() => setActiveTab('knowledge')}
              className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-medium transition ${
                activeTab === 'knowledge' 
                  ? 'bg-gradient-to-r from-cyan-500/10 to-blue-500/10 text-cyan-400 border border-cyan-500/30' 
                  : 'text-slate-400 hover:bg-slate-800/60 hover:text-slate-200'
              }`}
            >
              <BookOpen size={18} /> Knowledge Base
            </button>
            <button
              onClick={() => setActiveTab('customers')}
              className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-medium transition ${
                activeTab === 'customers' 
                  ? 'bg-gradient-to-r from-cyan-500/10 to-blue-500/10 text-cyan-400 border border-cyan-500/30' 
                  : 'text-slate-400 hover:bg-slate-800/60 hover:text-slate-200'
              }`}
            >
              <Users size={18} /> Customers
            </button>
          </nav>
        </div>

        <div className="border-t border-slate-800/80 pt-4">
          <div className="flex items-center gap-3 px-2 py-2">
            <div className="w-8 h-8 rounded-full bg-gradient-to-br from-cyan-500 to-purple-600 flex items-center justify-center font-bold text-white text-xs shadow">
              ME
            </div>
            <div className="overflow-hidden">
              <p className="text-sm font-medium text-slate-200 truncate">Marco Ebeid</p>
              <p className="text-xs text-slate-500 truncate">Tenant Client</p>
            </div>
          </div>
        </div>
      </aside>

      {/* MAIN CONTENT AREA */}
      <main className="flex-1 flex flex-col overflow-hidden">
        <header className="h-16 border-b border-slate-800/80 bg-[#0A0D1D]/60 flex items-center justify-between px-6">
          <h2 className="font-semibold text-lg text-slate-100 capitalize flex items-center gap-2">
            {activeTab}
            {activeTab === 'inbox' && selectedChannelFilter && (
              <span className="text-xs bg-cyan-500/10 text-cyan-400 border border-cyan-500/20 px-2.5 py-0.5 rounded-full flex items-center gap-1">
                <Filter size={12} /> Channel: {selectedChannelFilter}
                <button onClick={() => setSelectedChannelFilter(null)} className="ml-1 text-slate-400 hover:text-white">×</button>
              </span>
            )}
          </h2>

          <div className="flex items-center gap-4">
            {/* TIMEFRAME & CALENDAR SELECTOR */}
            {activeTab === 'dashboard' && (
              <div className="flex items-center bg-slate-900 border border-slate-800 rounded-lg p-1 gap-1 relative">
                {/* Hidden HTML Date Picker Input */}
                <input
                  type="date"
                  ref={dateInputRef}
                  onChange={handleDateChange}
                  className="absolute opacity-0 pointer-events-none w-0 h-0"
                />

                {/* Calendar Icon Button (Triggers Picker) */}
                <button
                  onClick={handleCalendarButtonClick}
                  title="Pick a specific date"
                  className={`p-1.5 rounded-md transition ${
                    timeframe === 'custom'
                      ? 'bg-cyan-500/20 text-cyan-400 border border-cyan-500/40'
                      : 'text-cyan-400 hover:bg-slate-800'
                  }`}
                >
                  <Calendar size={16} />
                </button>

                {/* "Today" (replaces "Days") */}
                <button
                  onClick={() => {
                    setTimeframe('today');
                    setSelectedDate('');
                  }}
                  className={`px-3 py-1 rounded-md text-xs font-medium transition ${
                    timeframe === 'today'
                      ? 'bg-gradient-to-r from-cyan-500 to-blue-600 text-white shadow'
                      : 'text-slate-400 hover:text-white'
                  }`}
                >
                  Today
                </button>

                <button
                  onClick={() => {
                    setTimeframe('weeks');
                    setSelectedDate('');
                  }}
                  className={`px-3 py-1 rounded-md text-xs font-medium transition ${
                    timeframe === 'weeks'
                      ? 'bg-gradient-to-r from-cyan-500 to-blue-600 text-white shadow'
                      : 'text-slate-400 hover:text-white'
                  }`}
                >
                  Weeks
                </button>

                <button
                  onClick={() => {
                    setTimeframe('months');
                    setSelectedDate('');
                  }}
                  className={`px-3 py-1 rounded-md text-xs font-medium transition ${
                    timeframe === 'months'
                      ? 'bg-gradient-to-r from-cyan-500 to-blue-600 text-white shadow'
                      : 'text-slate-400 hover:text-white'
                  }`}
                >
                  Months
                </button>

                <button
                  onClick={() => {
                    setTimeframe('years');
                    setSelectedDate('');
                  }}
                  className={`px-3 py-1 rounded-md text-xs font-medium transition ${
                    timeframe === 'years'
                      ? 'bg-gradient-to-r from-cyan-500 to-blue-600 text-white shadow'
                      : 'text-slate-400 hover:text-white'
                  }`}
                >
                  Years
                </button>
              </div>
            )}

            <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-medium bg-emerald-500/10 text-emerald-400 border border-emerald-500/20">
              <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse"></span>
              AI Agent Active
            </span>
          </div>
        </header>

        <div className="flex-1 overflow-y-auto p-6">
          {activeTab === 'dashboard' && (
            <div className="space-y-6">
              {/* DISPLAY SELECTED CUSTOM DATE BANNER IF ACTIVE */}
              {timeframe === 'custom' && selectedDate && (
                <div className="bg-cyan-500/10 border border-cyan-500/30 rounded-xl p-3 flex items-center justify-between text-xs text-cyan-300">
                  <span>
                    Viewing Analytics for Specific Date: <strong>{selectedDate}</strong>
                  </span>
                  <button
                    onClick={() => {
                      setTimeframe('today');
                      setSelectedDate('');
                    }}
                    className="underline hover:text-white"
                  >
                    Reset to Today
                  </button>
                </div>
              )}

              {/* TOP SUMMARY STATS */}
              <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
                <div className="bg-[#0A0D1D] border border-slate-800/80 p-4 rounded-xl shadow-lg">
                  <p className="text-xs font-medium text-slate-400 uppercase tracking-wider">
                    Total Chats ({timeframe === 'custom' ? selectedDate : timeframe})
                  </p>
                  <p className="text-2xl font-bold mt-2 text-white">{totalChatsCount}</p>
                </div>
                <div className="bg-[#0A0D1D] border border-slate-800/80 p-4 rounded-xl shadow-lg">
                  <p className="text-xs font-medium text-slate-400 uppercase tracking-wider">AI Resolution Rate</p>
                  <p className="text-2xl font-bold mt-2 text-emerald-400">94%</p>
                </div>
                <div className="bg-[#0A0D1D] border border-slate-800/80 p-4 rounded-xl shadow-lg">
                  <p className="text-xs font-medium text-slate-400 uppercase tracking-wider">
                    Hot Leads ({timeframe === 'custom' ? selectedDate : timeframe})
                  </p>
                  <p className="text-2xl font-bold mt-2 text-cyan-400">{hotLeadsCount}</p>
                </div>
                <div className="bg-[#0A0D1D] border border-slate-800/80 p-4 rounded-xl shadow-lg">
                  <p className="text-xs font-medium text-slate-400 uppercase tracking-wider">Escalated</p>
                  <p className="text-2xl font-bold mt-2 text-amber-400">1</p>
                </div>
              </div>

              {/* CHANNELS BREAKDOWN */}
              <div>
                <div className="flex items-center justify-between mb-3">
                  <h3 className="text-sm font-semibold text-slate-300 uppercase tracking-wider">
                    Customers by Source / Channel
                  </h3>
                  <span className="text-xs text-slate-500">Click any channel to view conversations</span>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-5 gap-4">
                  <div 
                    onClick={() => handleChannelClick('Website')}
                    className="bg-[#0A0D1D] border border-slate-800/80 hover:border-cyan-500/50 p-4 rounded-xl flex items-center justify-between cursor-pointer transition group shadow-lg"
                  >
                    <div>
                      <p className="text-xs text-slate-400 group-hover:text-cyan-300">Website Store</p>
                      <p className="text-xl font-bold text-white mt-1">{websiteCount}</p>
                    </div>
                    <div className="p-2.5 bg-cyan-500/10 text-cyan-400 rounded-lg border border-cyan-500/20 group-hover:scale-110 transition">
                      <Globe size={20} />
                    </div>
                  </div>

                  <div 
                    onClick={() => handleChannelClick('Instagram')}
                    className="bg-[#0A0D1D] border border-slate-800/80 hover:border-pink-500/50 p-4 rounded-xl flex items-center justify-between cursor-pointer transition group shadow-lg"
                  >
                    <div>
                      <p className="text-xs text-slate-400 group-hover:text-pink-300">Instagram</p>
                      <p className="text-xl font-bold text-white mt-1">{instagramCount}</p>
                    </div>
                    <div className="p-2.5 bg-pink-500/10 text-pink-400 rounded-lg border border-pink-500/20 group-hover:scale-110 transition">
                      <svg className="w-5 h-5 fill-current" viewBox="0 0 24 24">
                        <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z"/>
                      </svg>
                    </div>
                  </div>

                  <div 
                    onClick={() => handleChannelClick('WhatsApp')}
                    className="bg-[#0A0D1D] border border-slate-800/80 hover:border-emerald-500/50 p-4 rounded-xl flex items-center justify-between cursor-pointer transition group shadow-lg"
                  >
                    <div>
                      <p className="text-xs text-slate-400 group-hover:text-emerald-300">WhatsApp</p>
                      <p className="text-xl font-bold text-white mt-1">{whatsappCount}</p>
                    </div>
                    <div className="p-2.5 bg-emerald-500/10 text-emerald-400 rounded-lg border border-emerald-500/20 group-hover:scale-110 transition">
                      <MessageCircle size={20} />
                    </div>
                  </div>

                  <div 
                    onClick={() => handleChannelClick('Gmail')}
                    className="bg-[#0A0D1D] border border-slate-800/80 hover:border-red-500/50 p-4 rounded-xl flex items-center justify-between cursor-pointer transition group shadow-lg"
                  >
                    <div>
                      <p className="text-xs text-slate-400 group-hover:text-red-300">Gmail / Email</p>
                      <p className="text-xl font-bold text-white mt-1">{gmailCount}</p>
                    </div>
                    <div className="p-2.5 bg-red-500/10 text-red-400 rounded-lg border border-red-500/20 group-hover:scale-110 transition">
                      <Mail size={20} />
                    </div>
                  </div>

                  <div 
                    onClick={() => handleChannelClick('TikTok')}
                    className="bg-[#0A0D1D] border border-slate-800/80 hover:border-purple-500/50 p-4 rounded-xl flex items-center justify-between cursor-pointer transition group shadow-lg"
                  >
                    <div>
                      <p className="text-xs text-slate-400 group-hover:text-purple-300">TikTok DM</p>
                      <p className="text-xl font-bold text-white mt-1">{tiktokCount}</p>
                    </div>
                    <div className="p-2.5 bg-purple-500/10 text-purple-400 rounded-lg border border-purple-500/20 group-hover:scale-110 transition">
                      <MessageSquare size={20} />
                    </div>
                  </div>
                </div>
              </div>

              <div className="bg-[#0A0D1D] border border-slate-800/80 rounded-xl p-6 shadow-lg">
                <h3 className="font-semibold text-base mb-2 text-white">Setup & Status</h3>
                <p className="text-sm text-slate-400">All 5 channel connections are configured and ready.</p>
              </div>
            </div>
          )}

          {activeTab === 'inbox' && (
            <div className="h-[calc(100vh-8rem)] grid grid-cols-12 bg-[#0A0D1D] border border-slate-800/80 rounded-xl overflow-hidden shadow-xl">
              <div className="col-span-4 border-r border-slate-800/80 flex flex-col">
                <div className="p-4 border-b border-slate-800/80 font-semibold text-sm text-slate-300 flex items-center justify-between">
                  <span>Conversations ({filteredConversations.length})</span>
                  {selectedChannelFilter && (
                    <button 
                      onClick={() => setSelectedChannelFilter(null)}
                      className="text-xs text-cyan-400 hover:underline"
                    >
                      Show All
                    </button>
                  )}
                </div>
                <div className="flex-1 overflow-y-auto divide-y divide-slate-800/50">
                  {filteredConversations.map(conv => (
                    <div
                      key={conv.id}
                      onClick={() => setSelectedChat(conv.id)}
                      className={`p-4 cursor-pointer hover:bg-slate-800/40 transition ${
                        selectedChat === conv.id ? 'bg-slate-800/70 border-l-4 border-cyan-500' : ''
                      }`}
                    >
                      <div className="flex items-center justify-between mb-1">
                        <span className="font-medium text-sm text-slate-200">{conv.customer}</span>
                        <span className="text-xs text-slate-500">{conv.time}</span>
                      </div>
                      <p className="text-xs text-slate-400 truncate mb-2">{conv.lastMessage}</p>
                      <div className="flex items-center gap-2">
                        <span className={`text-[10px] border px-2 py-0.5 rounded font-mono ${
                          conv.channel === 'Gmail' 
                            ? 'bg-red-500/10 text-red-400 border-red-500/20' 
                            : 'bg-cyan-500/10 text-cyan-400 border-cyan-500/20'
                        }`}>
                          {conv.channel}
                        </span>
                        {conv.status === 'escalated' && (
                          <span className="text-[10px] bg-red-500/20 text-red-400 border border-red-500/30 px-2 py-0.5 rounded font-medium flex items-center gap-1">
                            <ShieldAlert size={10} /> Escalated
                          </span>
                        )}
                        {conv.status === 'ai_handled' && (
                          <span className="text-[10px] bg-emerald-500/20 text-emerald-400 border border-emerald-500/30 px-2 py-0.5 rounded font-medium">
                            AI Handled
                          </span>
                        )}
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              <div className="col-span-8 flex flex-col bg-[#060813]">
                {activeConversation ? (
                  <>
                    <div className="p-4 border-b border-slate-800/80 flex items-center justify-between bg-[#0A0D1D]/50">
                      <div>
                        <h3 className="font-semibold text-sm">{activeConversation.customer}</h3>
                        <p className="text-xs text-slate-400">Channel: <span className="text-cyan-400 font-medium">{activeConversation.channel}</span></p>
                      </div>
                      {activeConversation.status === 'escalated' && (
                        <div className="flex items-center gap-2 bg-amber-500/10 border border-amber-500/20 text-amber-400 text-xs px-3 py-1.5 rounded-lg">
                          <ShieldAlert size={14} /> AI Escalated: Customer requested info outside knowledge base.
                        </div>
                      )}
                    </div>

                    <div className="flex-1 p-4 overflow-y-auto space-y-4">
                      {activeConversation.messages.map((msg, idx) => (
                        <div
                          key={idx}
                          className={`flex flex-col ${
                            msg.sender === 'customer' ? 'items-start' : 'items-end'
                          }`}
                        >
                          <div
                            className={`max-w-md p-3 rounded-xl text-sm ${
                              msg.sender === 'customer'
                                ? 'bg-slate-800 text-slate-200'
                                : msg.sender === 'ai'
                                ? 'bg-cyan-950/80 border border-cyan-800/50 text-cyan-100'
                                : 'bg-emerald-950/80 border border-emerald-800/50 text-emerald-100'
                            }`}
                          >
                            <div className="text-[10px] opacity-60 mb-1 capitalize font-mono">
                              {msg.sender === 'human_agent' ? 'You' : msg.sender}
                            </div>
                            {msg.text === 'ESCALATE' ? (
                              <i className="text-amber-400 text-xs">[System Flagged for Human Escalation]</i>
                            ) : (
                              msg.text
                            )}
                          </div>
                        </div>
                      ))}
                    </div>

                    <div className="p-4 border-t border-slate-800/80 bg-[#0A0D1D]/50 flex gap-2">
                      <input
                        type="text"
                        placeholder="Type message..."
                        value={replyText}
                        onChange={(e) => setReplyText(e.target.value)}
                        onKeyDown={(e) => e.key === 'Enter' && handleSendMessage()}
                        className="flex-1 bg-[#060813] border border-slate-800/80 rounded-lg px-4 py-2 text-sm text-slate-200 focus:outline-none focus:border-cyan-500"
                      />
                      <button
                        onClick={handleSendMessage}
                        className="bg-gradient-to-r from-cyan-500 to-blue-600 hover:from-cyan-400 hover:to-blue-500 text-white px-4 py-2 rounded-lg flex items-center gap-2 text-sm font-medium transition shadow-lg shadow-cyan-500/20"
                      >
                        <Send size={16} /> Send
                      </button>
                    </div>
                  </>
                ) : (
                  <div className="flex-1 flex items-center justify-center text-slate-500 text-sm">
                    Select a conversation to view details
                  </div>
                )}
              </div>
            </div>
          )}

          {activeTab === 'knowledge' && (
            <div className="max-w-4xl space-y-6">
              <div className="flex items-center justify-between">
                <div>
                  <h3 className="text-lg font-semibold">Knowledge Base Items</h3>
                  <p className="text-sm text-slate-400">Read-only catalogue of uploaded products, FAQs, and policies.</p>
                </div>
                <div className="flex items-center gap-2 bg-slate-800/80 border border-slate-700 text-slate-400 text-xs px-3 py-2 rounded-lg">
                  <Lock size={14} className="text-amber-400" />
                  <span>Managed by Admin</span>
                </div>
              </div>

              <div className="bg-[#0A0D1D] border border-slate-800/80 rounded-xl overflow-hidden divide-y divide-slate-800/80 shadow-lg">
                <div className="p-4 flex items-center justify-between">
                  <div>
                    <span className="text-xs bg-cyan-500/20 text-cyan-300 border border-cyan-500/30 px-2 py-0.5 rounded font-mono">PRODUCT</span>
                    <h4 className="font-medium text-sm mt-1">Oversized Heavy Cotton Sweatpants</h4>
                    <p className="text-xs text-slate-400 mt-0.5">Price: $45 | Category: Sweatpants | Sizes: M, L, XL</p>
                  </div>
                  <span className="text-xs bg-emerald-500/10 text-emerald-400 px-2.5 py-1 rounded-full border border-emerald-500/20">Active in AI</span>
                </div>
              </div>
            </div>
          )}

          {activeTab === 'customers' && (
            <div className="bg-[#0A0D1D] border border-slate-800/80 rounded-xl overflow-hidden shadow-lg">
              <table className="w-full text-left text-sm text-slate-300">
                <thead className="bg-[#060813] border-b border-slate-800/80 text-xs text-slate-400 uppercase tracking-wider">
                  <tr>
                    <th className="p-4">Customer</th>
                    <th className="p-4">Channel</th>
                    <th className="p-4">Status</th>
                    <th className="p-4">Last Interaction</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-800/80">
                  {conversations.map((c) => (
                    <tr key={c.id}>
                      <td className="p-4 font-medium text-white">{c.customer}</td>
                      <td className="p-4 text-cyan-400 font-medium">{c.channel}</td>
                      <td className="p-4">
                        <span className={`px-2 py-0.5 rounded text-xs font-semibold ${
                          c.status === 'escalated' 
                            ? 'bg-red-500/20 text-red-400 border border-red-500/30' 
                            : 'bg-slate-800 text-slate-300'
                        }`}>
                          {c.intent}
                        </span>
                      </td>
                      <td className="p-4 text-xs text-slate-400">{c.time}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </div>
      </main>
    </div>
  );
}