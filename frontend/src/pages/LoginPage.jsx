import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { FiLock, FiMail, FiShield, FiUser } from 'react-icons/fi';

const LoginPage = () => {
  const [activeTab, setActiveTab] = useState('customer');
  const [adminForm, setAdminForm] = useState({ email: '', password: '' });
  const [customerForm, setCustomerForm] = useState({ email: '', password: '' });
  const [message, setMessage] = useState('');
  const { login } = useAuth();
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    setMessage('');
    const role = activeTab === 'admin' ? 'admin' : 'customer';
    const form = activeTab === 'admin' ? adminForm : customerForm;

    try {
      await login(form.email, form.password, role);
      navigate(role === 'admin' ? '/dashboard' : '/');
    } catch (error) {
      setMessage(error.response?.data?.message || 'Login failed');
    }
  };

  return (
    <div className="flex min-h-[80vh] items-center justify-center px-4 py-16 sm:px-6 lg:px-8">
      <div className="w-full max-w-md rounded-[28px] border border-slate-200 bg-white p-8 shadow-xl">
        <div className="text-center">
          <p className="text-sm font-semibold uppercase tracking-[0.3em] text-blue-600">Choose your portal</p>
          <h1 className="mt-3 text-3xl font-semibold text-slate-900">Admin & Customer Login</h1>
        </div>

        <div className="mt-6 grid grid-cols-2 gap-2 rounded-2xl bg-slate-100 p-1">
          <button
            type="button"
            onClick={() => setActiveTab('customer')}
            className={`rounded-xl px-3 py-2 text-sm font-semibold ${activeTab === 'customer' ? 'bg-white text-slate-900 shadow-sm' : 'text-slate-600'}`}
          >
            <span className="flex items-center justify-center gap-2"><FiUser /> Customer</span>
          </button>
          <button
            type="button"
            onClick={() => setActiveTab('admin')}
            className={`rounded-xl px-3 py-2 text-sm font-semibold ${activeTab === 'admin' ? 'bg-slate-900 text-white shadow-sm' : 'text-slate-600'}`}
          >
            <span className="flex items-center justify-center gap-2"><FiShield /> Admin</span>
          </button>
        </div>

        <form onSubmit={handleSubmit} className="mt-6 space-y-4">
          <label className="block">
            <span className="mb-2 flex items-center gap-2 text-sm font-medium text-slate-600"><FiMail /> Email</span>
            <input
              value={activeTab === 'admin' ? adminForm.email : customerForm.email}
              onChange={(e) => activeTab === 'admin'
                ? setAdminForm({ ...adminForm, email: e.target.value })
                : setCustomerForm({ ...customerForm, email: e.target.value })}
              type="email"
              required
              className="w-full rounded-2xl border border-slate-200 bg-slate-50 px-4 py-3 outline-none ring-0"
            />
          </label>
          <label className="block">
            <span className="mb-2 flex items-center gap-2 text-sm font-medium text-slate-600"><FiLock /> Password</span>
            <input
              value={activeTab === 'admin' ? adminForm.password : customerForm.password}
              onChange={(e) => activeTab === 'admin'
                ? setAdminForm({ ...adminForm, password: e.target.value })
                : setCustomerForm({ ...customerForm, password: e.target.value })}
              type="password"
              required
              className="w-full rounded-2xl border border-slate-200 bg-slate-50 px-4 py-3 outline-none ring-0"
            />
          </label>
          {message ? <p className="rounded-2xl bg-red-50 px-3 py-2 text-sm text-red-600">{message}</p> : null}
          <button type="submit" className="w-full rounded-full bg-slate-900 px-4 py-3 font-semibold text-white">Sign In as {activeTab === 'admin' ? 'Admin' : 'Customer'}</button>
        </form>
        <p className="mt-6 text-center text-sm text-slate-600">Need an account? <a href="/register" className="font-semibold text-blue-600">Create one</a></p>
      </div>
    </div>
  );
};

export default LoginPage;
