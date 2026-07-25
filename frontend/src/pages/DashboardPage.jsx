import { useEffect, useMemo, useState } from 'react';
import axios from 'axios';
import {
  FiActivity,
  FiAlertCircle,
  FiArchive,
  FiBarChart2,
  FiBell,
  FiBookOpen,
  FiBriefcase,
  FiCalendar,
  FiCheckCircle,
  FiChevronDown,
  FiChevronLeft,
  FiChevronRight,
  FiClock,
  FiCoffee,
  FiCreditCard,
  FiDollarSign,
  FiDownload,
  FiFilter,
  FiGrid,
  FiHome,
  FiKey,
  FiLayers,
  FiLogOut,
  FiMenu,
  FiMessageSquare,
  FiMoon,
  FiPackage,
  FiPlus,
  FiSearch,
  FiSettings,
  FiShield,
  FiStar,
  FiSun,
  FiTool,
  FiTrendingUp,
  FiUser,
  FiUsers,
  FiZap,
} from 'react-icons/fi';
import {
  Area,
  AreaChart,
  Bar,
  BarChart,
  CartesianGrid,
  Cell,
  Pie,
  PieChart,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from 'recharts';

const sidebarSections = [
  { title: 'Dashboard', icon: FiHome, active: true, badge: null },
  { title: 'Room Management', icon: FiGrid, badge: '24', subItems: ['All Rooms', 'Add Room', 'Room Types', 'Amenities'] },
  { title: 'Reservations', icon: FiCalendar, badge: '9', subItems: ['Bookings', 'Check In', 'Check Out', 'Calendar'] },
  { title: 'Guests', icon: FiUsers, subItems: ['All Guests', 'Reviews', 'Loyalty'] },
  { title: 'Staff', icon: FiBriefcase, subItems: ['Employees', 'Attendance', 'Payroll'] },
  { title: 'Housekeeping', icon: FiTool, badge: '3' },
  { title: 'Restaurant', icon: FiCoffee, badge: '5' },
  { title: 'Inventory', icon: FiPackage },
  { title: 'Payments', icon: FiCreditCard, badge: '12' },
  { title: 'Reports', icon: FiBarChart2 },
  { title: 'Settings', icon: FiSettings },
];

const revenueSeries = [
  { name: 'Jan', revenue: 12.4 },
  { name: 'Feb', revenue: 15.2 },
  { name: 'Mar', revenue: 14.8 },
  { name: 'Apr', revenue: 18.1 },
  { name: 'May', revenue: 21.4 },
  { name: 'Jun', revenue: 24.6 },
  { name: 'Jul', revenue: 26.8 },
];

const occupancyData = [
  { name: 'Deluxe', value: 40 },
  { name: 'Suites', value: 22 },
  { name: 'Standard', value: 18 },
  { name: 'Villas', value: 20 },
];

const bookingSources = [
  { name: 'Direct', value: 34 },
  { name: 'OTA', value: 28 },
  { name: 'Corporate', value: 22 },
  { name: 'Walk-in', value: 16 },
];

const recentBookings = [
  { id: 'BK-1048', guest: 'Maya Patel', room: '204', type: 'Deluxe', checkIn: '24 Jul', checkOut: '27 Jul', amount: '₹24,500', status: 'Checked In', payment: 'Paid' },
  { id: 'BK-1047', guest: 'Arjun Shah', room: '512', type: 'Suite', checkIn: '25 Jul', checkOut: '28 Jul', amount: '₹48,900', status: 'Reserved', payment: 'Pending' },
  { id: 'BK-1046', guest: 'Sofia Chen', room: '318', type: 'Ocean View', checkIn: '26 Jul', checkOut: '30 Jul', amount: '₹67,800', status: 'Confirmed', payment: 'Paid' },
  { id: 'BK-1045', guest: 'Rohit Verma', room: '421', type: 'Family', checkIn: '27 Jul', checkOut: '29 Jul', amount: '₹31,200', status: 'Checking Out', payment: 'Partial' },
];

const roomStatus = [
  { number: '101', type: 'Deluxe', price: '₹8,500', status: 'Available' },
  { number: '214', type: 'Suite', price: '₹16,200', status: 'Occupied' },
  { number: '305', type: 'Family', price: '₹11,800', status: 'Cleaning' },
  { number: '410', type: 'Standard', price: '₹6,900', status: 'Maintenance' },
  { number: '512', type: 'Suite', price: '₹15,600', status: 'Reserved' },
  { number: '602', type: 'Ocean View', price: '₹13,400', status: 'Available' },
];

const activityTimeline = [
  { title: 'New booking received', meta: 'BK-1048 • 14 mins ago', icon: FiCalendar },
  { title: 'Guest checked in', meta: 'Suite 512 • 42 mins ago', icon: FiCheckCircle },
  { title: 'Payment received', meta: '₹24,500 • 1 hr ago', icon: FiCreditCard },
  { title: 'Room cleaned', meta: 'Room 305 • 2 hrs ago', icon: FiTool },
];

const quickActions = ['Add Room', 'Create Booking', 'Check In', 'Generate Invoice'];

const formatCurrency = (value) => new Intl.NumberFormat('en-IN', { style: 'currency', currency: 'INR', maximumFractionDigits: 0 }).format(value);

const DashboardPage = () => {
  const [summary, setSummary] = useState(null);
  const [loading, setLoading] = useState(true);
  const [isDark, setIsDark] = useState(false);
  const [sidebarCollapsed, setSidebarCollapsed] = useState(false);
  const [mobileSidebarOpen, setMobileSidebarOpen] = useState(false);

  useEffect(() => {
    const token = localStorage.getItem('token');
    axios
      .get('http://localhost:5000/api/dashboard/summary', { headers: { Authorization: `Bearer ${token}` } })
      .then(({ data }) => setSummary(data))
      .catch(() => setSummary({}))
      .finally(() => setLoading(false));
  }, []);

  const occupancyRate = useMemo(() => {
    if (!summary) return 74;
    const total = Number(summary.totalRooms || 150);
    const occupied = Number(summary.occupiedRooms || 112);
    return Math.round((occupied / total) * 100);
  }, [summary]);

  const cards = [
    { title: 'Total Rooms', value: summary?.totalRooms || 150, icon: FiGrid, trend: '+8%', accent: 'from-blue-600 to-cyan-500' },
    { title: 'Occupied Rooms', value: summary?.occupiedRooms || 112, icon: FiHome, trend: `${occupancyRate}%`, accent: 'from-slate-900 to-slate-700' },
    { title: 'Available Rooms', value: summary?.availableRooms || 38, icon: FiKey, trend: 'Live', accent: 'from-emerald-500 to-lime-500' },
    { title: 'Today Check-ins', value: summary?.todayCheckIns || 27, icon: FiCalendar, trend: '+12%', accent: 'from-amber-500 to-yellow-500' },
    { title: 'Today Check-outs', value: summary?.todayCheckOuts || 18, icon: FiLogOut, trend: '-5%', accent: 'from-violet-600 to-purple-500' },
    { title: 'Monthly Revenue', value: formatCurrency(summary?.monthlyRevenue || 1875000), icon: FiDollarSign, trend: '+18%', accent: 'from-emerald-600 to-teal-500' },
    { title: 'Pending Payments', value: summary?.pendingPayments || 12, icon: FiCreditCard, trend: '4 urgent', accent: 'from-rose-500 to-red-500' },
    { title: 'Customer Satisfaction', value: '4.8/5', icon: FiStar, trend: 'Excellent', accent: 'from-amber-600 to-yellow-500' },
  ];

  const shell = isDark ? 'bg-slate-950 text-slate-100' : 'bg-slate-50 text-slate-800';
  const cardStyle = isDark ? 'border border-white/10 bg-slate-900/80 shadow-[0_20px_60px_-20px_rgba(2,6,23,0.65)]' : 'border border-slate-200/70 bg-white/70 shadow-[0_20px_60px_-20px_rgba(15,23,42,0.18)]';
  const subtleText = isDark ? 'text-slate-400' : 'text-slate-500';
  const softText = isDark ? 'text-slate-300' : 'text-slate-600';
  const mutedBg = isDark ? 'bg-slate-800/70' : 'bg-slate-100/80';

  return (
    <div className={`min-h-screen ${shell}`}>
      <div className="flex min-h-screen">
        <aside className={`${sidebarCollapsed ? 'w-24' : 'w-72'} hidden lg:flex flex-col border-r ${isDark ? 'border-white/10 bg-slate-950/95' : 'border-slate-200/80 bg-white/80'} px-4 py-5 backdrop-blur-xl`}>
          <div className="flex items-center justify-between rounded-2xl border border-white/10 bg-gradient-to-br from-blue-600 to-slate-900 px-3 py-3 text-white shadow-lg">
            <div className="flex items-center gap-3">
              <div className="rounded-2xl bg-white/15 p-2">
                <FiCoffee size={20} />
              </div>
              {!sidebarCollapsed && (
                <div>
                  <p className="text-sm font-semibold">Patel Palace</p>
                  <p className="text-[11px] uppercase tracking-[0.3em] text-slate-300">HMS</p>
                </div>
              )}
            </div>
            <button onClick={() => setSidebarCollapsed((prev) => !prev)} className="rounded-full border border-white/10 p-2 text-white/80 transition hover:bg-white/10">
              {sidebarCollapsed ? <FiChevronRight size={16} /> : <FiChevronLeft size={16} />}
            </button>
          </div>

          <nav className="mt-6 space-y-1 overflow-y-auto">
            {sidebarSections.map((section) => (
              <div key={section.title}>
                <button className={`flex w-full items-center justify-between rounded-2xl px-3 py-3 text-sm font-medium transition ${section.active ? (isDark ? 'bg-blue-600/20 text-blue-400' : 'bg-blue-50 text-blue-700') : (isDark ? 'text-slate-300 hover:bg-white/5 hover:text-white' : 'text-slate-600 hover:bg-slate-100')}`}>
                  <span className="flex items-center gap-3">
                    <section.icon size={16} />
                    {!sidebarCollapsed && <span>{section.title}</span>}
                  </span>
                  {!sidebarCollapsed && (
                    <span className="flex items-center gap-2">
                      {section.badge ? <span className={`rounded-full px-2 py-0.5 text-[10px] font-semibold ${isDark ? 'bg-white/10 text-slate-200' : 'bg-slate-200 text-slate-700'}`}>{section.badge}</span> : null}
                      {section.subItems ? <FiChevronDown size={14} /> : null}
                    </span>
                  )}
                </button>
                {!sidebarCollapsed && section.subItems ? (
                  <div className="ml-7 mt-1 space-y-1 border-l border-slate-200/60 pl-3 pb-2 dark:border-white/10">
                    {section.subItems.map((item) => (
                      <div key={item} className={`rounded-xl px-2 py-2 text-sm ${isDark ? 'text-slate-400 hover:text-white' : 'text-slate-500 hover:text-slate-900'}`}>{item}</div>
                    ))}
                  </div>
                ) : null}
              </div>
            ))}
          </nav>

          <div className={`mt-auto rounded-[20px] border p-4 ${isDark ? 'border-white/10 bg-slate-900/80' : 'border-slate-200/80 bg-slate-50/80'}`}>
            <div className="flex items-center gap-3">
              <div className="rounded-2xl bg-gradient-to-br from-amber-500 to-yellow-500 p-2 text-white">
                <FiUser size={16} />
              </div>
              {!sidebarCollapsed && (
                <div>
                  <p className="text-sm font-semibold">Hotel Manager</p>
                  <p className={`text-xs ${subtleText}`}>Premium access</p>
                </div>
              )}
            </div>
            {!sidebarCollapsed && (
              <div className="mt-3 flex items-center gap-2 rounded-xl border border-emerald-500/20 bg-emerald-500/10 px-3 py-2 text-sm font-medium text-emerald-600">
                <FiShield size={14} />
                Secure operations
              </div>
            )}
          </div>
        </aside>

        {mobileSidebarOpen ? (
          <div className="fixed inset-0 z-40 bg-slate-950/70 lg:hidden" onClick={() => setMobileSidebarOpen(false)} />
        ) : null}

        <div className={`fixed left-0 top-0 z-50 h-full w-72 ${isDark ? 'bg-slate-950 text-white' : 'bg-white text-slate-900'} p-4 shadow-2xl lg:hidden ${mobileSidebarOpen ? 'translate-x-0' : '-translate-x-full'} transition`}>
          <div className="flex items-center justify-between rounded-2xl bg-gradient-to-br from-blue-600 to-slate-900 p-3 text-white">
            <div className="flex items-center gap-3">
              <div className="rounded-2xl bg-white/15 p-2"><FiCoffee size={18} /></div>
              <div>
                <p className="font-semibold">Patel Palace</p>
                <p className="text-[11px] uppercase tracking-[0.3em] text-slate-300">HMS</p>
              </div>
            </div>
            <button onClick={() => setMobileSidebarOpen(false)} className="rounded-full border border-white/10 p-2">
              <FiChevronLeft size={16} />
            </button>
          </div>
          <nav className="mt-4 space-y-1">
            {sidebarSections.map((section) => (
              <div key={section.title} className={`rounded-2xl px-3 py-3 text-sm ${section.active ? 'bg-blue-600/15 text-blue-500' : 'text-slate-500'}`}>
                <div className="flex items-center gap-3">
                  <section.icon size={16} />
                  <span>{section.title}</span>
                </div>
              </div>
            ))}
          </nav>
        </div>

        <div className="flex-1">
          <header className={`sticky top-0 z-30 border-b ${isDark ? 'border-white/10 bg-slate-950/80' : 'border-slate-200/80 bg-white/80'} backdrop-blur-xl`}>
            <div className="flex flex-wrap items-center justify-between gap-3 px-4 py-4 sm:px-6 lg:px-8">
              <div className="flex items-center gap-3">
                <button onClick={() => setMobileSidebarOpen(true)} className={`rounded-2xl border p-2 lg:hidden ${isDark ? 'border-white/10 bg-slate-900' : 'border-slate-200 bg-white'}`}>
                  <FiMenu size={18} />
                </button>
                <div>
                  <p className={`text-xs uppercase tracking-[0.35em] ${subtleText}`}>Executive Suite</p>
                  <h1 className="text-lg font-semibold">Hotel Operations Center</h1>
                </div>
              </div>

              <div className="flex flex-wrap items-center gap-2 sm:gap-3">
                <label className={`flex items-center gap-2 rounded-2xl border px-3 py-2 ${isDark ? 'border-white/10 bg-slate-900' : 'border-slate-200 bg-slate-50'}`}>
                  <FiSearch className={subtleText} size={16} />
                  <input className={`w-32 bg-transparent text-sm outline-none sm:w-48 ${isDark ? 'text-slate-100 placeholder:text-slate-500' : 'text-slate-700 placeholder:text-slate-400'}`} placeholder="Search" />
                </label>
                <button className={`rounded-2xl border p-2.5 ${isDark ? 'border-white/10 bg-slate-900' : 'border-slate-200 bg-white'}`}>
                  <FiBell size={16} />
                </button>
                <button className={`rounded-2xl border p-2.5 ${isDark ? 'border-white/10 bg-slate-900' : 'border-slate-200 bg-white'}`}>
                  <FiMessageSquare size={16} />
                </button>
                <button onClick={() => setIsDark((prev) => !prev)} className={`rounded-2xl border p-2.5 ${isDark ? 'border-white/10 bg-slate-900' : 'border-slate-200 bg-white'}`}>
                  {isDark ? <FiSun size={16} /> : <FiMoon size={16} />}
                </button>
                <button className="rounded-2xl bg-gradient-to-r from-blue-600 to-slate-900 px-3 py-2 text-sm font-semibold text-white shadow-lg transition hover:-translate-y-0.5">
                  <span className="flex items-center gap-2"><FiPlus size={16} /> Quick Add</span>
                </button>
              </div>
            </div>
          </header>

          <main className="px-4 py-4 sm:px-6 lg:px-8 lg:py-6">
            <section className={`rounded-[28px] border p-6 md:p-8 ${isDark ? 'border-white/10 bg-gradient-to-br from-slate-900 via-slate-900 to-blue-950' : 'border-slate-200/80 bg-gradient-to-br from-slate-950 via-slate-900 to-blue-950'} text-white shadow-[0_30px_80px_-30px_rgba(15,23,42,0.8)]`}>
              <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
                <div className="max-w-2xl">
                  <p className="text-sm uppercase tracking-[0.35em] text-slate-300">Luxury Hospitality • Premium Control Center</p>
                  <h2 className="mt-3 text-3xl font-semibold sm:text-4xl">Welcome back, Hotel Manager</h2>
                  <p className="mt-3 text-sm text-slate-300 sm:text-base">Monitor occupancy, reservations, payments, and housekeeping in one elegant workspace.</p>
                </div>
                <div className="rounded-[22px] border border-white/10 bg-white/10 p-4 backdrop-blur-lg">
                  <p className="text-sm text-slate-300">Today</p>
                  <p className="mt-1 text-xl font-semibold">{new Date().toLocaleDateString('en-IN', { weekday: 'long', day: 'numeric', month: 'short' })}</p>
                  <div className="mt-3 flex items-center gap-2 text-sm text-emerald-300">
                    <FiTrendingUp size={16} />
                    Occupancy {occupancyRate}% across premium suites
                  </div>
                </div>
              </div>
            </section>

            <section className="mt-6 grid gap-4 md:grid-cols-2 xl:grid-cols-4">
              {loading
                ? Array.from({ length: 4 }).map((_, idx) => (
                    <div key={idx} className={`animate-pulse rounded-[24px] border p-5 ${cardStyle}`}>
                      <div className={`h-3 w-24 rounded ${mutedBg}`} />
                      <div className={`mt-4 h-8 w-20 rounded ${mutedBg}`} />
                      <div className={`mt-3 h-3 w-16 rounded ${mutedBg}`} />
                    </div>
                  ))
                : cards.map((card) => (
                    <div key={card.title} className={`group rounded-[24px] border p-5 transition duration-300 hover:-translate-y-1 hover:shadow-2xl ${cardStyle}`}>
                      <div className="flex items-start justify-between">
                        <div>
                          <p className={`text-sm ${subtleText}`}>{card.title}</p>
                          <p className="mt-2 text-2xl font-semibold">{card.value}</p>
                        </div>
                        <div className={`rounded-2xl bg-gradient-to-br ${card.accent} p-3 text-white`}>
                          <card.icon size={18} />
                        </div>
                      </div>
                      <div className="mt-5 flex items-center justify-between">
                        <span className={`rounded-full px-2.5 py-1 text-xs font-semibold ${isDark ? 'bg-white/10 text-slate-200' : 'bg-slate-100 text-slate-700'}`}>{card.trend}</span>
                        <div className={`h-2 w-16 rounded-full ${isDark ? 'bg-white/10' : 'bg-slate-100'}`}>
                          <div className={`h-2 rounded-full bg-gradient-to-r ${card.accent}`} style={{ width: card.title === 'Monthly Revenue' ? '82%' : '68%' }} />
                        </div>
                      </div>
                    </div>
                  ))}
            </section>

            <section className="mt-6 grid gap-6 xl:grid-cols-[1.5fr_0.9fr]">
              <div className={`rounded-[28px] border p-6 ${cardStyle}`}>
                <div className="flex items-center justify-between">
                  <div>
                    <p className={`text-sm ${subtleText}`}>Revenue Performance</p>
                    <h3 className="text-xl font-semibold">Monthly booking trend</h3>
                  </div>
                  <div className="rounded-full bg-emerald-500/10 px-3 py-1 text-sm font-semibold text-emerald-500">+24.8% vs last month</div>
                </div>
                <div className="mt-6 h-72">
                  <ResponsiveContainer width="100%" height="100%">
                    <AreaChart data={revenueSeries}>
                      <defs>
                        <linearGradient id="colorRevenue" x1="0" y1="0" x2="0" y2="1">
                          <stop offset="0%" stopColor="#2563EB" stopOpacity={0.42} />
                          <stop offset="100%" stopColor="#2563EB" stopOpacity={0.04} />
                        </linearGradient>
                      </defs>
                      <CartesianGrid strokeDasharray="3 3" stroke={isDark ? '#334155' : '#e2e8f0'} />
                      <XAxis dataKey="name" tickLine={false} axisLine={false} tick={{ fill: isDark ? '#94a3b8' : '#64748b', fontSize: 12 }} />
                      <YAxis tickLine={false} axisLine={false} tick={{ fill: isDark ? '#94a3b8' : '#64748b', fontSize: 12 }} />
                      <Tooltip />
                      <Area type="monotone" dataKey="revenue" stroke="#2563EB" strokeWidth={3} fill="url(#colorRevenue)" />
                    </AreaChart>
                  </ResponsiveContainer>
                </div>
              </div>

              <div className={`rounded-[28px] border p-6 ${cardStyle}`}>
                <div className="flex items-center justify-between">
                  <div>
                    <p className={`text-sm ${subtleText}`}>Occupancy Mix</p>
                    <h3 className="text-xl font-semibold">Room category distribution</h3>
                  </div>
                  <div className="rounded-full bg-amber-500/10 px-3 py-1 text-sm font-semibold text-amber-500">74% active</div>
                </div>
                <div className="mt-6 h-72">
                  <ResponsiveContainer width="100%" height="100%">
                    <PieChart>
                      <Pie data={occupancyData} dataKey="value" nameKey="name" innerRadius={70} outerRadius={105} paddingAngle={3}>
                        {occupancyData.map((entry, index) => (
                          <Cell key={entry.name} fill={['#2563EB', '#0F172A', '#D4AF37', '#22C55E'][index % 4]} />
                        ))}
                      </Pie>
                      <Tooltip />
                    </PieChart>
                  </ResponsiveContainer>
                </div>
              </div>
            </section>

            <section className="mt-6 grid gap-6 xl:grid-cols-[1.35fr_0.8fr_0.85fr]">
              <div className={`rounded-[28px] border p-6 ${cardStyle}`}>
                <div className="flex items-center justify-between">
                  <div>
                    <p className={`text-sm ${subtleText}`}>Bookings</p>
                    <h3 className="text-xl font-semibold">Recent reservations</h3>
                  </div>
                  <div className="flex items-center gap-2">
                    <button className={`rounded-2xl border px-3 py-2 text-sm ${isDark ? 'border-white/10 bg-slate-900' : 'border-slate-200 bg-white'}`}>
                      <span className="flex items-center gap-2"><FiFilter size={14} /> Filter</span>
                    </button>
                    <button className={`rounded-2xl border px-3 py-2 text-sm ${isDark ? 'border-white/10 bg-slate-900' : 'border-slate-200 bg-white'}`}>
                      <span className="flex items-center gap-2"><FiDownload size={14} /> Export</span>
                    </button>
                  </div>
                </div>

                <div className="mt-5 overflow-x-auto">
                  <table className="min-w-full text-left text-sm">
                    <thead>
                      <tr className={`border-b ${isDark ? 'border-white/10' : 'border-slate-200'}`}>
                        <th className="pb-3 font-semibold">Booking ID</th>
                        <th className="pb-3 font-semibold">Guest</th>
                        <th className="pb-3 font-semibold">Room</th>
                        <th className="pb-3 font-semibold">Amount</th>
                        <th className="pb-3 font-semibold">Status</th>
                      </tr>
                    </thead>
                    <tbody>
                      {recentBookings.map((booking) => (
                        <tr key={booking.id} className={`border-b ${isDark ? 'border-white/10' : 'border-slate-200'}`}>
                          <td className="py-3 font-medium">{booking.id}</td>
                          <td className="py-3">{booking.guest}</td>
                          <td className="py-3">{booking.room}</td>
                          <td className="py-3">{booking.amount}</td>
                          <td className="py-3">
                            <span className={`rounded-full px-2.5 py-1 text-xs font-semibold ${booking.payment === 'Paid' ? 'bg-emerald-500/10 text-emerald-500' : 'bg-amber-500/10 text-amber-500'}`}>{booking.status}</span>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>

              <div className={`rounded-[28px] border p-6 ${cardStyle}`}>
                <div className="flex items-center justify-between">
                  <div>
                    <p className={`text-sm ${subtleText}`}>Room Status</p>
                    <h3 className="text-xl font-semibold">Live availability</h3>
                  </div>
                  <div className="rounded-full bg-blue-500/10 px-3 py-1 text-sm font-semibold text-blue-500">6 rooms</div>
                </div>
                <div className="mt-4 space-y-3">
                  {roomStatus.map((room) => (
                    <div key={`${room.number}-${room.status}`} className={`rounded-2xl border p-3 ${isDark ? 'border-white/10 bg-slate-800/70' : 'border-slate-200 bg-slate-50'}`}>
                      <div className="flex items-center justify-between">
                        <div>
                          <p className="font-semibold">Room {room.number}</p>
                          <p className={`text-sm ${subtleText}`}>{room.type}</p>
                        </div>
                        <span className={`rounded-full px-2.5 py-1 text-xs font-semibold ${room.status === 'Available' ? 'bg-emerald-500/10 text-emerald-500' : room.status === 'Occupied' ? 'bg-blue-500/10 text-blue-500' : room.status === 'Cleaning' ? 'bg-amber-500/10 text-amber-500' : 'bg-rose-500/10 text-rose-500'}`}>{room.status}</span>
                      </div>
                      <p className={`mt-2 text-sm ${softText}`}>{room.price}</p>
                    </div>
                  ))}
                </div>
              </div>

              <div className={`rounded-[28px] border p-6 ${cardStyle}`}>
                <div className="flex items-center justify-between">
                  <div>
                    <p className={`text-sm ${subtleText}`}>Housekeeping</p>
                    <h3 className="text-xl font-semibold">Daily operations</h3>
                  </div>
                  <div className="rounded-full bg-violet-500/10 px-3 py-1 text-sm font-semibold text-violet-500">3 pending</div>
                </div>
                <div className="mt-4 space-y-3">
                  <div className={`rounded-2xl border p-3 ${isDark ? 'border-white/10 bg-slate-800/70' : 'border-slate-200 bg-slate-50'}`}>
                    <div className="flex items-center gap-2 text-sm font-semibold"><FiTool size={14} /> Rooms to clean <span className="ml-auto text-blue-500">8</span></div>
                  </div>
                  <div className={`rounded-2xl border p-3 ${isDark ? 'border-white/10 bg-slate-800/70' : 'border-slate-200 bg-slate-50'}`}>
                    <div className="flex items-center gap-2 text-sm font-semibold"><FiCheckCircle size={14} /> Completed tasks <span className="ml-auto text-emerald-500">24</span></div>
                  </div>
                  <div className={`rounded-2xl border p-3 ${isDark ? 'border-white/10 bg-slate-800/70' : 'border-slate-200 bg-slate-50'}`}>
                    <div className="flex items-center gap-2 text-sm font-semibold"><FiAlertCircle size={14} /> Maintenance requests <span className="ml-auto text-amber-500">4</span></div>
                  </div>
                </div>
              </div>
            </section>

            <section className="mt-6 grid gap-6 xl:grid-cols-[0.95fr_1.05fr]">
              <div className={`rounded-[28px] border p-6 ${cardStyle}`}>
                <div className="flex items-center justify-between">
                  <div>
                    <p className={`text-sm ${subtleText}`}>Payment Overview</p>
                    <h3 className="text-xl font-semibold">Revenue health</h3>
                  </div>
                  <div className="rounded-full bg-emerald-500/10 px-3 py-1 text-sm font-semibold text-emerald-500">Stable</div>
                </div>
                <div className="mt-6 grid gap-3 sm:grid-cols-2">
                  <div className={`rounded-2xl border p-4 ${isDark ? 'border-white/10 bg-slate-800/70' : 'border-slate-200 bg-slate-50'}`}>
                    <p className={`text-sm ${subtleText}`}>Revenue</p>
                    <p className="mt-2 text-2xl font-semibold">₹18.7L</p>
                  </div>
                  <div className={`rounded-2xl border p-4 ${isDark ? 'border-white/10 bg-slate-800/70' : 'border-slate-200 bg-slate-50'}`}>
                    <p className={`text-sm ${subtleText}`}>Pending</p>
                    <p className="mt-2 text-2xl font-semibold">₹3.2L</p>
                  </div>
                </div>
                <div className="mt-4 h-48">
                  <ResponsiveContainer width="100%" height="100%">
                    <BarChart data={bookingSources}>
                      <CartesianGrid strokeDasharray="3 3" stroke={isDark ? '#334155' : '#e2e8f0'} />
                      <XAxis dataKey="name" tickLine={false} axisLine={false} tick={{ fill: isDark ? '#94a3b8' : '#64748b', fontSize: 12 }} />
                      <YAxis tickLine={false} axisLine={false} tick={{ fill: isDark ? '#94a3b8' : '#64748b', fontSize: 12 }} />
                      <Tooltip />
                      <Bar dataKey="value" radius={[8, 8, 0, 0]} fill="#2563EB" />
                    </BarChart>
                  </ResponsiveContainer>
                </div>
              </div>

              <div className={`rounded-[28px] border p-6 ${cardStyle}`}>
                <div className="flex items-center justify-between">
                  <div>
                    <p className={`text-sm ${subtleText}`}>Timeline</p>
                    <h3 className="text-xl font-semibold">Today’s activity</h3>
                  </div>
                  <div className="rounded-full bg-slate-200/70 px-3 py-1 text-sm font-semibold text-slate-700 dark:bg-white/10 dark:text-slate-200">Live feed</div>
                </div>
                <div className="mt-5 space-y-3">
                  {activityTimeline.map((item) => (
                    <div key={item.title} className={`flex items-start gap-3 rounded-2xl border p-3 ${isDark ? 'border-white/10 bg-slate-800/70' : 'border-slate-200 bg-slate-50'}`}>
                      <div className="rounded-2xl bg-gradient-to-br from-blue-600 to-slate-900 p-2 text-white">
                        <item.icon size={14} />
                      </div>
                      <div>
                        <p className="font-semibold">{item.title}</p>
                        <p className={`mt-1 text-sm ${subtleText}`}>{item.meta}</p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </section>

            <section className="mt-6 grid gap-6 lg:grid-cols-[1.2fr_0.8fr]">
              <div className={`rounded-[28px] border p-6 ${cardStyle}`}>
                <div className="flex items-center justify-between">
                  <div>
                    <p className={`text-sm ${subtleText}`}>Operations</p>
                    <h3 className="text-xl font-semibold">Quick actions</h3>
                  </div>
                  <div className="rounded-full bg-blue-500/10 px-3 py-1 text-sm font-semibold text-blue-500">Instant</div>
                </div>
                <div className="mt-5 grid gap-3 sm:grid-cols-2">
                  {quickActions.map((action) => (
                    <button key={action} className={`rounded-[20px] border px-4 py-3 text-left text-sm font-semibold transition hover:-translate-y-0.5 ${isDark ? 'border-white/10 bg-slate-800/70 hover:bg-slate-700/80' : 'border-slate-200 bg-white hover:bg-slate-50'}`}>
                      <span className="flex items-center gap-2">
                        <FiZap size={14} />
                        {action}
                      </span>
                    </button>
                  ))}
                </div>
              </div>

              <div className={`rounded-[28px] border p-6 ${cardStyle}`}>
                <div className="flex items-center justify-between">
                  <div>
                    <p className={`text-sm ${subtleText}`}>Calendar</p>
                    <h3 className="text-xl font-semibold">Upcoming arrivals</h3>
                  </div>
                  <div className="rounded-full bg-amber-500/10 px-3 py-1 text-sm font-semibold text-amber-500">Today</div>
                </div>
                <div className="mt-5 space-y-3">
                  <div className={`rounded-2xl border p-3 ${isDark ? 'border-white/10 bg-slate-800/70' : 'border-slate-200 bg-slate-50'}`}>
                    <div className="flex items-center justify-between">
                      <p className="font-semibold">Check-in • 2:30 PM</p>
                      <span className="text-sm text-emerald-500">3 guests</span>
                    </div>
                    <p className={`mt-1 text-sm ${subtleText}`}>Suite 512 • Premium package</p>
                  </div>
                  <div className={`rounded-2xl border p-3 ${isDark ? 'border-white/10 bg-slate-800/70' : 'border-slate-200 bg-slate-50'}`}>
                    <div className="flex items-center justify-between">
                      <p className="font-semibold">Check-out • 6:00 PM</p>
                      <span className="text-sm text-blue-500">2 rooms</span>
                    </div>
                    <p className={`mt-1 text-sm ${subtleText}`}>Deluxe 204 • Late departure</p>
                  </div>
                </div>
              </div>
            </section>

            <footer className={`mt-6 flex flex-col gap-2 rounded-[24px] border px-4 py-4 text-sm sm:flex-row sm:items-center sm:justify-between ${cardStyle}`}>
              <div>
                <p className="font-semibold">Patel Palace Hotel Management System</p>
                <p className={`mt-1 ${subtleText}`}>Version 1.0 • Premium operations dashboard</p>
              </div>
              <p className={subtleText}>© 2026 Patel Palace. All rights reserved.</p>
            </footer>
          </main>
        </div>
      </div>
    </div>
  );
};

export default DashboardPage;
