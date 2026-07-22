import { useEffect, useState } from 'react'
import './App.css'

const sidebarGroups = [
  {
    title: 'FRONT DESK',
    items: ['Overview', 'Reservations', 'Walk-in Booking', 'Guest Check-In', 'Guest Check-Out', 'Room Transfer', 'Extend Stay', 'Cancel Booking', 'Booking History']
  },
  {
    title: 'ROOM MANAGEMENT',
    items: ['All Rooms', 'Add Room', 'Floors', 'Room Types', 'Room Categories', 'Amenities', 'Room Gallery', 'Room Status', 'Seasonal Pricing']
  },
  {
    title: 'GUEST MANAGEMENT',
    items: ['Guests', 'Add Guest', 'Guest Documents', 'VIP Guests', 'Loyalty Program', 'Stay History', 'Blacklisted Guests']
  },
  {
    title: 'HOUSEKEEPING',
    items: ['Cleaning Schedule', 'Daily Tasks', 'Staff Assignment', 'Linen Management', 'Laundry', 'Cleaning Supplies']
  },
  {
    title: 'RESTAURANT',
    items: ['Menu', 'Orders', 'Room Service', 'Kitchen Dashboard', 'Bar', 'Bakery']
  },
  {
    title: 'SERVICES',
    items: ['Taxi Booking', 'Swimming Pool', 'Spa', 'Gym', 'Parking', 'Event Hall', 'Airport Pickup']
  },
  {
    title: 'PAYMENTS',
    items: ['Billing', 'Payments', 'Invoice', 'Refunds', 'Coupons', 'Taxes']
  },
  {
    title: 'INVENTORY',
    items: ['Stock', 'Purchase Orders', 'Suppliers', 'Low Stock', 'Stock Out', 'Stock In']
  },
  {
    title: 'EMPLOYEE',
    items: ['Employees', 'Attendance', 'Shift Management', 'Payroll', 'Training', 'Performance']
  },
  {
    title: 'MAINTENANCE',
    items: ['Repair Requests', 'Electrical', 'Plumbing', 'AC Service', 'TV Repair', 'Internet']
  },
  {
    title: 'REPORTS',
    items: ['Dashboard Report', 'Revenue Report', 'Booking Report', 'Guest Report', 'Occupancy Report', 'Payment Report', 'Inventory Report', 'Staff Report', 'Feedback Report']
  },
  {
    title: 'CRM',
    items: ['Email Campaign', 'SMS', 'WhatsApp', 'Promotions', 'Reviews']
  },
  {
    title: 'ANALYTICS',
    items: ['Revenue Analytics', 'Occupancy Analytics', 'Guest Analytics', 'Sales Analytics', 'Cancellation Analysis']
  },
  {
    title: 'SETTINGS',
    items: ['Hotel Profile', 'User Management', 'Roles & Permissions', 'Language', 'Currency', 'Payment Gateway', 'Invoice Template', 'Notifications', 'Backup', 'Audit Logs']
  },
  {
    title: 'ACCOUNT',
    items: ['My Profile', 'Change Password', 'Logout']
  }
]

function App() {
  const [activeView, setActiveView] = useState('Overview')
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
      setActiveView('Overview')
    } catch (error) {
      alert(error.message)
    }
  }

  const renderDashboard = () => (
    <div>
      <div className="topbar">
        <div className="hero-panel">
          <div>
            <div className="hero-badge">Live operations • 24/7 hospitality control</div>
            <h1>HotelHub Dashboard</h1>
            <p className="muted">Professional operations hub for rooms, guests, bookings, and services.</p>
            <div className="chip-row">
              <span className="metric-pill">Occupancy 72%</span>
              <span className="metric-pill">Check-ins 5 today</span>
              <span className="metric-pill">Revenue +12% vs last week</span>
            </div>
          </div>
          <div className="hero-actions">
            <button onClick={() => setActiveView('All Rooms')}>Manage Rooms</button>
            <button className="secondary" onClick={() => setActiveView('All Bookings')}>View Bookings</button>
            <button className="secondary" onClick={() => { localStorage.removeItem('token'); setIsLoggedIn(false) }}>Logout</button>
          </div>
        </div>
      </div>

      <div className="grid">
        <div className="card"><h3>Occupancy Rate</h3><div className="value">{rooms.length ? Math.round((rooms.filter((room) => room.status === 'Occupied').length / rooms.length) * 100) : 0}%</div></div>
        <div className="card"><h3>Revenue Today</h3><div className="value">$4,280</div></div>
        <div className="card"><h3>Revenue This Week</h3><div className="value">$18,450</div></div>
        <div className="card"><h3>Revenue This Month</h3><div className="value">$32,600</div></div>
        <div className="card"><h3>ADR</h3><div className="value">$145</div></div>
        <div className="card"><h3>RevPAR</h3><div className="value">$98</div></div>
        <div className="card"><h3>Available Rooms</h3><div className="value">{rooms.filter((room) => room.status === 'Available').length}</div></div>
        <div className="card"><h3>Dirty Rooms</h3><div className="value">2</div></div>
        <div className="card"><h3>Cleaning in Progress</h3><div className="value">3</div></div>
        <div className="card"><h3>Upcoming Check-ins</h3><div className="value">5</div></div>
        <div className="card"><h3>Upcoming Check-outs</h3><div className="value">4</div></div>
        <div className="card"><h3>Pending Payments</h3><div className="value">6</div></div>
        <div className="card"><h3>Staff on Duty</h3><div className="value">11</div></div>
        <div className="card"><h3>Low Inventory Alerts</h3><div className="value">3</div></div>
      </div>

      <div className="section-grid">
        <div className="card">
          <h3>Quick Actions</h3>
          <div className="chip-row">
            <span className="chip">+ Add Room</span>
            <span className="chip">+ New Booking</span>
            <span className="chip">Check-In Guest</span>
            <span className="chip">Check-Out Guest</span>
            <span className="chip">Generate Invoice</span>
            <span className="chip">Add Employee</span>
            <span className="chip">Create Report</span>
            <span className="chip">Open Calendar</span>
          </div>
        </div>
        <div className="card">
          <h3>Notifications</h3>
          <ul className="list">
            <li>New booking received for Deluxe Suite</li>
            <li>Guest check-in due today at 3:00 PM</li>
            <li>Payment pending for reservation #1042</li>
            <li>Room maintenance request submitted</li>
            <li>Low inventory alert for toiletries</li>
          </ul>
        </div>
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
        <button onClick={() => setActiveView('Overview')}>Back</button>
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
        <button onClick={() => setActiveView('Overview')}>Back</button>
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
        <div className="brand">🏨 HotelHub</div>
        <h2>Hotel Management System</h2>
        <p className="muted">Operations Portal</p>
        <div className="nav-list">
          {sidebarGroups.map((group) => (
            <div key={group.title} className="nav-group">
              <div className="group-title">{group.title}</div>
              {group.items.map((item) => (
                <div key={item} className={`nav-item ${activeView === item ? 'active' : ''}`} onClick={() => setActiveView(item)}>
                  {item}
                </div>
              ))}
            </div>
          ))}
        </div>
      </aside>
      <main className="main">
        {activeView === 'Overview' && renderDashboard()}
        {activeView === 'All Rooms' && renderRooms()}
        {activeView === 'All Bookings' && renderBookings()}
        {activeView === 'Revenue Report' && renderReports()}
      </main>
    </div>
  )
}

export default App
