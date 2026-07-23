import { Link, NavLink } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { FiHome, FiCoffee, FiPhone, FiMenu } from 'react-icons/fi';

const Layout = ({ children }) => {
  const { user, logout } = useAuth();

  return (
    <div className="min-h-screen bg-slate-50 text-slate-800">
      <header className="sticky top-0 z-50 border-b border-slate-200/70 bg-white/80 backdrop-blur-xl">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-4 sm:px-6 lg:px-8">
          <Link to="/" className="flex items-center gap-3 text-lg font-semibold text-slate-900">
            <div className="rounded-2xl bg-gradient-to-br from-blue-600 to-sky-400 p-2 text-white shadow-lg">
              <FiCoffee size={20} />
            </div>
            Patel Palace
          </Link>
          <nav className="hidden items-center gap-6 text-sm font-medium md:flex">
            <NavLink to="/" className={({ isActive }) => isActive ? 'text-blue-600' : 'text-slate-600'}>Home</NavLink>
            <NavLink to="/rooms" className={({ isActive }) => isActive ? 'text-blue-600' : 'text-slate-600'}>Rooms</NavLink>
            <NavLink to="/dashboard" className={({ isActive }) => isActive ? 'text-blue-600' : 'text-slate-600'}>Dashboard</NavLink>
          </nav>
          <div className="flex items-center gap-3">
            {user ? (
              <button onClick={logout} className="rounded-full border border-slate-200 px-4 py-2 text-sm font-medium text-slate-700">Logout</button>
            ) : (
              <Link to="/login" className="rounded-full bg-slate-900 px-4 py-2 text-sm font-medium text-white">Login</Link>
            )}
            <button className="rounded-full border border-slate-200 p-2 md:hidden"><FiMenu /></button>
          </div>
        </div>
      </header>
      <main>{children}</main>
      <footer className="border-t border-slate-200/80 bg-white/90 px-4 py-8 text-sm text-slate-600">
        <div className="mx-auto flex max-w-7xl flex-col gap-4 md:flex-row md:items-center md:justify-between">
          <p>© 2026 Patel Palace. Luxury hospitality reimagined.</p>
          <div className="flex items-center gap-4">
            <a href="mailto:hello@patelpalace.com" className="flex items-center gap-2"><FiPhone /> Contact</a>
            <a href="/rooms" className="flex items-center gap-2"><FiHome /> Rooms</a>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default Layout;
