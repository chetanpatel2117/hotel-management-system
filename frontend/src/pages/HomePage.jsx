import { motion } from 'framer-motion';
import { FiArrowRight, FiCoffee, FiCalendar, FiShield, FiStar, FiUsers } from 'react-icons/fi';

const stats = [
  { title: 'Luxury Suites', value: '48', icon: FiCoffee },
  { title: 'Guest Rating', value: '4.9/5', icon: FiStar },
  { title: '24/7 Concierge', value: 'Always', icon: FiShield },
  { title: 'Happy Guests', value: '12k+', icon: FiUsers }
];

const featuredRooms = [
  { title: 'Ocean View Suite', price: '$320/night', desc: 'Panoramic views and private lounge.', badge: 'Featured' },
  { title: 'Royal Executive', price: '$245/night', desc: 'Executive comfort with premium amenities.', badge: 'Popular' },
  { title: 'Family Villa', price: '$410/night', desc: 'Spacious lounge and signature dining.', badge: 'New' }
];

const HomePage = () => {
  return (
    <div className="pb-20">
      <section className="relative overflow-hidden bg-gradient-to-br from-slate-950 via-slate-900 to-blue-950 px-4 py-20 text-white sm:px-6 lg:px-8">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_left,_rgba(56,189,248,0.25),_transparent_30%)]" />
        <div className="relative mx-auto grid max-w-7xl items-center gap-10 lg:grid-cols-2">
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.5 }}>
            <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/10 px-4 py-2 text-sm backdrop-blur-md">
              <FiStar /> Premium luxury hospitality
            </div>
            <h1 className="text-4xl font-semibold leading-tight sm:text-5xl lg:text-6xl">Elevated stays for modern travelers.</h1>
            <p className="mt-6 max-w-xl text-lg text-slate-300">Experience elegant suites, seamless service, and a hotel management platform crafted for comfort and efficiency.</p>
            <div className="mt-8 flex flex-wrap gap-4">
              <a href="/rooms" className="rounded-full bg-white px-6 py-3 font-semibold text-slate-900">Explore Rooms</a>
              <a href="/login" className="rounded-full border border-white/20 bg-white/10 px-6 py-3 font-semibold text-white">Book a Stay</a>
            </div>
          </motion.div>
          <motion.div initial={{ opacity: 0, x: 30 }} animate={{ opacity: 1, x: 0 }} transition={{ duration: 0.6 }} className="rounded-[28px] border border-white/10 bg-white/10 p-6 shadow-2xl backdrop-blur-xl">
            <div className="rounded-[24px] bg-gradient-to-br from-slate-900 to-slate-800 p-6 text-white">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-slate-400">Arrival Date</p>
                  <p className="mt-1 text-xl font-semibold">July 27, 2026</p>
                </div>
                <div className="rounded-2xl bg-blue-600/20 p-3"><FiCalendar /></div>
              </div>
              <div className="mt-6 grid gap-4 sm:grid-cols-2">
                <div className="rounded-2xl bg-white/10 p-4">
                  <p className="text-sm text-slate-400">Guests</p>
                  <p className="mt-2 text-2xl font-semibold">2 Adults</p>
                </div>
                <div className="rounded-2xl bg-white/10 p-4">
                  <p className="text-sm text-slate-400">Suite Type</p>
                  <p className="mt-2 text-2xl font-semibold">Executive</p>
                </div>
              </div>
              <button className="mt-6 flex items-center gap-2 rounded-full bg-blue-600 px-5 py-3 font-semibold text-white">Check Availability <FiArrowRight /></button>
            </div>
          </motion.div>
        </div>
      </section>

      <section className="mx-auto -mt-10 max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid gap-4 md:grid-cols-4">
          {stats.map((item) => (
            <div key={item.title} className="rounded-[20px] border border-slate-200 bg-white/80 p-5 shadow-sm backdrop-blur">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-slate-500">{item.title}</p>
                  <p className="mt-2 text-2xl font-semibold text-slate-900">{item.value}</p>
                </div>
                <div className="rounded-2xl bg-blue-50 p-3 text-blue-600"><item.icon size={20} /></div>
              </div>
            </div>
          ))}
        </div>
      </section>

      <section className="mx-auto mt-16 max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mb-8 flex items-end justify-between">
          <div>
            <p className="text-sm font-semibold uppercase tracking-[0.3em] text-blue-600">Featured Rooms</p>
            <h2 className="mt-2 text-3xl font-semibold text-slate-900">Signature stays crafted for comfort</h2>
          </div>
          <a href="/rooms" className="text-sm font-semibold text-blue-600">View all rooms</a>
        </div>
        <div className="grid gap-6 lg:grid-cols-3">
          {featuredRooms.map((room) => (
            <motion.article key={room.title} whileHover={{ y: -6 }} className="overflow-hidden rounded-[24px] border border-slate-200 bg-white shadow-lg">
              <div className="h-44 bg-gradient-to-br from-slate-800 to-blue-600" />
              <div className="p-6">
                <div className="flex items-center justify-between">
                  <span className="rounded-full bg-blue-50 px-3 py-1 text-xs font-semibold uppercase tracking-[0.2em] text-blue-600">{room.badge}</span>
                  <span className="text-sm font-semibold text-slate-500">{room.price}</span>
                </div>
                <h3 className="mt-4 text-xl font-semibold text-slate-900">{room.title}</h3>
                <p className="mt-2 text-sm text-slate-600">{room.desc}</p>
                <button className="mt-6 rounded-full bg-slate-900 px-4 py-2 text-sm font-semibold text-white">Reserve Now</button>
              </div>
            </motion.article>
          ))}
        </div>
      </section>
    </div>
  );
};

export default HomePage;
