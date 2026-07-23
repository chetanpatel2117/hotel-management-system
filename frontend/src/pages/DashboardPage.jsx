import { useEffect, useState } from 'react';
import axios from 'axios';
import { FiActivity, FiCoffee, FiCreditCard, FiUsers } from 'react-icons/fi';
import { ResponsiveContainer, AreaChart, Area, CartesianGrid, XAxis, YAxis, Tooltip, PieChart, Pie, Cell } from 'recharts';

const cards = [
  { title: 'Total Rooms', value: '48', icon: FiCoffee },
  { title: 'Occupied', value: '22', icon: FiActivity },
  { title: 'Guests', value: '184', icon: FiUsers },
  { title: 'Revenue', value: '$48k', icon: FiCreditCard }
];

const chartData = [
  { name: 'Jan', revenue: 18 },
  { name: 'Feb', revenue: 24 },
  { name: 'Mar', revenue: 22 },
  { name: 'Apr', revenue: 29 },
  { name: 'May', revenue: 35 },
  { name: 'Jun', revenue: 42 }
];

const pieData = [
  { name: 'Occupied', value: 22 },
  { name: 'Available', value: 18 },
  { name: 'Reserved', value: 8 }
];

const COLORS = ['#2563EB', '#38BDF8', '#0F172A'];

const DashboardPage = () => {
  const [summary, setSummary] = useState(null);
  useEffect(() => {
    axios.get('http://localhost:5000/api/dashboard/summary', { headers: { Authorization: `Bearer ${localStorage.getItem('token')}` } }).then(({ data }) => setSummary(data));
  }, []);

  return (
    <div className="min-h-screen bg-slate-50 p-4 sm:p-6 lg:p-8">
      <div className="mx-auto max-w-7xl">
        <div className="mb-8 rounded-[28px] border border-slate-200 bg-gradient-to-br from-slate-950 via-slate-900 to-blue-950 p-8 text-white shadow-2xl">
          <div className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
            <div>
              <p className="text-sm uppercase tracking-[0.3em] text-slate-300">Hotel Operations</p>
              <h1 className="mt-3 text-3xl font-semibold sm:text-4xl">Luxury dashboard overview</h1>
              <p className="mt-3 max-w-2xl text-slate-300">Monitor bookings, room health, and revenue in one premium control center.</p>
            </div>
            <div className="rounded-2xl border border-white/10 bg-white/10 px-4 py-3 backdrop-blur">
              <p className="text-sm text-slate-300">Monthly revenue</p>
              <p className="mt-1 text-2xl font-semibold">${summary?.monthlyRevenue || 0}</p>
            </div>
          </div>
        </div>

        <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-4">
          {cards.map((card) => (
            <div key={card.title} className="rounded-[24px] border border-slate-200 bg-white p-5 shadow-sm">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-slate-500">{card.title}</p>
                  <p className="mt-2 text-2xl font-semibold text-slate-900">{summary ? (card.title === 'Total Rooms' ? summary.totalRooms : card.title === 'Occupied' ? summary.occupiedRooms : card.title === 'Guests' ? summary.guests : summary.monthlyRevenue) : card.value}</p>
                </div>
                <div className="rounded-2xl bg-blue-50 p-3 text-blue-600"><card.icon size={20} /></div>
              </div>
            </div>
          ))}
        </div>

        <div className="mt-8 grid gap-6 xl:grid-cols-[1.4fr_0.8fr]">
          <div className="rounded-[24px] border border-slate-200 bg-white p-6 shadow-sm">
            <div className="mb-6 flex items-center justify-between">
              <div>
                <p className="text-sm text-slate-500">Revenue trend</p>
                <h2 className="text-xl font-semibold text-slate-900">Monthly performance</h2>
              </div>
              <div className="rounded-full bg-emerald-50 px-3 py-1 text-sm font-medium text-emerald-600">+24%</div>
            </div>
            <div className="h-72">
              <ResponsiveContainer width="100%" height="100%">
                <AreaChart data={chartData}>
                  <defs>
                    <linearGradient id="colorRevenue" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="5%" stopColor="#2563EB" stopOpacity={0.4} />
                      <stop offset="95%" stopColor="#2563EB" stopOpacity={0.03} />
                    </linearGradient>
                  </defs>
                  <CartesianGrid stroke="#e2e8f0" strokeDasharray="3 3" />
                  <XAxis dataKey="name" />
                  <YAxis />
                  <Tooltip />
                  <Area type="monotone" dataKey="revenue" stroke="#2563EB" fillOpacity={1} fill="url(#colorRevenue)" />
                </AreaChart>
              </ResponsiveContainer>
            </div>
          </div>
          <div className="rounded-[24px] border border-slate-200 bg-white p-6 shadow-sm">
            <div className="mb-6">
              <p className="text-sm text-slate-500">Occupancy</p>
              <h2 className="text-xl font-semibold text-slate-900">Room distribution</h2>
            </div>
            <div className="h-72">
              <ResponsiveContainer width="100%" height="100%">
                <PieChart>
                  <Pie data={pieData} dataKey="value" nameKey="name" innerRadius={70} outerRadius={100} paddingAngle={3}>
                    {pieData.map((entry, index) => (<Cell key={`cell-${entry.name}`} fill={COLORS[index % COLORS.length]} />))}
                  </Pie>
                  <Tooltip />
                </PieChart>
              </ResponsiveContainer>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default DashboardPage;
