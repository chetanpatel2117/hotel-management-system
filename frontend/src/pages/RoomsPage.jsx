import { useEffect, useState } from 'react';
import axios from 'axios';
import { FiArrowRight, FiWifi, FiCoffee, FiTv } from 'react-icons/fi';

const RoomsPage = () => {
  const [rooms, setRooms] = useState([]);

  useEffect(() => {
    axios.get('http://localhost:5000/api/rooms').then(({ data }) => setRooms(data));
  }, []);

  return (
    <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
      <div className="mb-10 text-center">
        <p className="text-sm font-semibold uppercase tracking-[0.3em] text-blue-600">Our Suites</p>
        <h1 className="mt-3 text-4xl font-semibold text-slate-900">Select the perfect stay</h1>
        <p className="mx-auto mt-4 max-w-2xl text-slate-600">Luxury rooms, serene interiors, and tailored service for every guest.</p>
      </div>
      <div className="grid gap-8 lg:grid-cols-3">
        {rooms.map((room) => (
          <article key={room._id} className="overflow-hidden rounded-[24px] border border-slate-200 bg-white shadow-lg">
            <div className="h-48 bg-gradient-to-br from-slate-800 to-blue-700" />
            <div className="p-6">
              <div className="flex items-center justify-between">
                <h3 className="text-xl font-semibold text-slate-900">{room.title}</h3>
                <span className="rounded-full bg-emerald-50 px-3 py-1 text-sm font-medium text-emerald-600">{room.status}</span>
              </div>
              <p className="mt-3 text-sm text-slate-600">{room.description || 'Luxury accommodation with premium amenities.'}</p>
              <div className="mt-4 flex items-center gap-3 text-sm text-slate-600">
                <span className="flex items-center gap-2"><FiWifi /> Wi-Fi</span>
                <span className="flex items-center gap-2"><FiCoffee /> Breakfast</span>
                <span className="flex items-center gap-2"><FiTv /> Smart TV</span>
              </div>
              <div className="mt-6 flex items-center justify-between">
                <p className="text-lg font-semibold text-slate-900">${room.price}/night</p>
                <button className="flex items-center gap-2 rounded-full bg-slate-900 px-4 py-2 text-sm font-semibold text-white">Book Now <FiArrowRight /></button>
              </div>
            </div>
          </article>
        ))}
      </div>
    </div>
  );
};

export default RoomsPage;
