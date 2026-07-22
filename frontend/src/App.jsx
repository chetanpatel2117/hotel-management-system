import { useEffect, useState } from 'react'
import './App.css'

const navItems = ['Dashboard', 'Rooms', 'Bookings', 'Reports']

function App() {
  const [activeView, setActiveView] = useState('Dashboard')
  const [rooms, setRooms] = useState([])
  const [bookings, setBookings] = useState([])
  const [isLoggedIn, setIsLoggedIn] = useState(false)
  const [authMode, setAuthMode] = useState('login')
  const [form, setForm] = useState({ name: '', email: '', password: '', role: 'receptionist' })

  useEffect(() => {
    const token = localStorage.getItem('token')
    if (token) {
      setIsLoggedIn(true)
    }

    const loadData = async () => {
      try {
        const [roomsRes, bookingsRes] = await Promise.all([
          fetch('http://localhost:5000/api/rooms'),
          fetch('http://localhost:5000/api/bookings')
        ])
        if (roomsRes.ok) setRooms(await roomsRes.json())
        if (bookingsRes.ok) setBookings(await bookingsRes.json())
      } catch (error) {
        console.error(error)
      }
    }

    loadData()
  }, [])

  const handleAuth = async (event) => {
    event.preventDefault()
    const endpoint = authMode === 'login' ? 'http://localhost:5000/api/auth/login' : 'http://localhost:5000/api/auth/register'
    const payload = authMode === 'login' ? { email: form.email, password: form.password } : form

    try {
      const response = await fetch(endpoint, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload)
      })

      const data = await response.json()
      if (!response.ok) throw new Error(data.message || 'Authentication failed')

      localStorage.setItem('token', data.token)
      setIsLoggedIn(true)
      setActiveView('Dashboard')
    } catch (error) {
      alert(error.message)
    }
  }

  const renderDashboard = () => (
    <div>
      <div className="topbar">
        <div>
          <h1>HotelHub Dashboard</h1>
          <p className="muted">Central control for rooms, bookings, and operations.</p>
        </div>
        <button onClick={() => { localStorage.removeItem('token'); setIsLoggedIn(false) }}>Logout</button>
      </div>

      <div className="grid">
        <div className="card"><h3>Total Rooms</h3><div className="value">{rooms.length}</div></div>
        <div className="card"><h3>Available Rooms</h3><div className="value">{rooms.filter((room) => room.status === 'Available').length}</div></div>
        <div className="card"><h3>Bookings</h3><div className="value">{bookings.length}</div></div>
        <div className="card"><h3>Occupancy</h3><div className="value">{rooms.length ? Math.round((rooms.filter((room) => room.status === 'Occupied').length / rooms.length) * 100) : 0}%</div></div>
      </div>

      <div className="card" style={{ marginTop: 16 }}>
        <h3>Recent Bookings</h3>
        <table className="table">
          <thead>
            <tr>
              <th>Guest</th>
              <th>Room</th>
              <th>Status</th>
              <th>Check In</th>
            </tr>
          </thead>
          <tbody>
            {bookings.slice(0, 5).map((booking) => (
              <tr key={booking._id}>
                <td>{booking.guestName}</td>
                <td>{booking.roomId?.roomNumber || '—'}</td>
                <td>{booking.status}</td>
                <td>{new Date(booking.checkIn).toLocaleDateString()}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  )

  const renderRooms = () => (
    <div>
      <div className="topbar">
        <div>
          <h1>Room Management</h1>
          <p className="muted">Track room types, pricing, and availability.</p>
        </div>
        <button onClick={() => setActiveView('Dashboard')}>Back</button>
      </div>
      <div className="card">
        <h3>Rooms</h3>
        <table className="table">
          <thead>
            <tr>
              <th>Room</th>
              <th>Type</th>
              <th>Price</th>
              <th>Status</th>
            </tr>
          </thead>
          <tbody>
            {rooms.map((room) => (
              <tr key={room._id}>
                <td>{room.roomNumber}</td>
                <td>{room.type}</td>
                <td>${room.price}</td>
                <td>{room.status}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  )

  const renderBookings = () => (
    <div>
      <div className="topbar">
        <div>
          <h1>Booking Management</h1>
          <p className="muted">Manage guest reservations and lifecycle status.</p>
        </div>
        <button onClick={() => setActiveView('Dashboard')}>Back</button>
      </div>
      <div className="card">
        <table className="table">
          <thead>
            <tr>
              <th>Guest</th>
              <th>Email</th>
              <th>Status</th>
              <th>Total</th>
            </tr>
          </thead>
          <tbody>
            {bookings.map((booking) => (
              <tr key={booking._id}>
                <td>{booking.guestName}</td>
                <td>{booking.guestEmail}</td>
                <td>{booking.status}</td>
                <td>${booking.totalAmount || 0}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  )

  const renderReports = () => (
    <div>
      <div className="topbar">
        <div>
          <h1>Reports</h1>
          <p className="muted">Daily insights for revenue, occupancy, and bookings.</p>
        </div>
        <button onClick={() => setActiveView('Dashboard')}>Back</button>
      </div>
      <div className="grid">
        <div className="card"><h3>Revenue</h3><div className="value">$24,500</div></div>
        <div className="card"><h3>Occupancy</h3><div className="value">78%</div></div>
        <div className="card"><h3>Pending Payments</h3><div className="value">6</div></div>
      </div>
    </div>
  )

  if (!isLoggedIn) {
    return (
      <div className="app-shell">
        <div className="auth-card">
          <h2>{authMode === 'login' ? 'Welcome Back' : 'Create Account'}</h2>
          <p className="muted">Access the HotelHub management dashboard.</p>
          <form onSubmit={handleAuth} className="form-grid" style={{ gridTemplateColumns: '1fr' }}>
            {authMode === 'register' && (
              <label>
                Full Name
                <input value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} required />
              </label>
            )}
            <label>
              Email
              <input type="email" value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })} required />
            </label>
            <label>
              Password
              <input type="password" value={form.password} onChange={(e) => setForm({ ...form, password: e.target.value })} required />
            </label>
            {authMode === 'register' && (
              <label>
                Role
                <select value={form.role} onChange={(e) => setForm({ ...form, role: e.target.value })}>
                  <option value="receptionist">Receptionist</option>
                  <option value="manager">Manager</option>
                  <option value="admin">Admin</option>
                  <option value="housekeeping">Housekeeping</option>
                </select>
              </label>
            )}
            <button type="submit">{authMode === 'login' ? 'Login' : 'Register'}</button>
          </form>
          <p style={{ marginTop: 12 }}>
            <button className="secondary" type="button" onClick={() => setAuthMode(authMode === 'login' ? 'register' : 'login')}>
              {authMode === 'login' ? 'Create account' : 'Back to login'}
            </button>
          </p>
        </div>
      </div>
    )
  }

  return (
    <div className="app-shell">
      <aside className="sidebar">
        <div className="brand">HotelHub</div>
        <h2>Hotel Manager</h2>
        <p className="muted">Operations Portal</p>
        <div className="nav-list">
          {navItems.map((item) => (
            <div key={item} className={`nav-item ${activeView === item ? 'active' : ''}`} onClick={() => setActiveView(item)}>
              {item}
            </div>
          ))}
        </div>
      </aside>
      <main className="main">
        {activeView === 'Dashboard' && renderDashboard()}
        {activeView === 'Rooms' && renderRooms()}
        {activeView === 'Bookings' && renderBookings()}
        {activeView === 'Reports' && renderReports()}
      </main>
    </div>
  )
}

export default App
