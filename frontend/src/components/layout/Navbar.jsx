import { Link } from 'react-router-dom'
import { FiHome, FiCalendar, FiActivity, FiUser, FiUsers, FiInfo, FiMail, FiSearch, FiLogIn, FiUserPlus, FiLogOut } from 'react-icons/fi'
import { useAuth } from '../../context/AuthContext'

export default function Navbar() {
  const { user, logout } = useAuth()

  const navLinks = [
    { to: '/', label: 'Home', icon: FiHome, show: true },
    { to: '/events', label: 'Events', icon: FiCalendar, show: true },
    { to: '/search', label: 'Search', icon: FiSearch, show: true },
    { to: '/dashboard', label: 'Dashboard', icon: FiActivity, show: !!user },
    { to: '/my-registrations', label: 'My Registrations', icon: FiUser, show: !!user && user.role === 'user' },
    { to: '/admin/users', label: 'Users', icon: FiUsers, show: !!user && user.role === 'admin' },
    { to: '/about', label: 'About', icon: FiInfo, show: true },
    { to: '/contact', label: 'Contact', icon: FiMail, show: true },
  ]

  return (
    <nav className="sticky top-0 z-50 bg-white/85 backdrop-blur-md border-b border-gray-200">
      <div className="max-w-7xl mx-auto px-6 flex items-center justify-between h-16">
        <Link to="/" className="flex items-center gap-3 font-bold text-lg">
          <span className="flex items-center justify-center w-8 h-8 bg-indigo-600 text-white rounded-md text-sm font-extrabold">EH</span>
          <span className="bg-gradient-to-r from-indigo-600 to-sky-500 bg-clip-text text-transparent">EventHub</span>
        </Link>

        <ul className="hidden md:flex gap-8">
          {navLinks.filter(link => link.show).map((link) => (
            <li key={link.to}>
              <Link to={link.to} className="text-sm font-medium text-gray-500 hover:text-indigo-600 transition-colors flex items-center gap-1">
                <link.icon className="text-xs" /> {link.label}
              </Link>
            </li>
          ))}
        </ul>

        <div className="flex items-center gap-3">
          {user ? (
            <>
              <span className="text-sm font-semibold text-gray-700 hidden sm:inline flex items-center gap-1">
                <FiUser className="text-xs" /> {user.name}
              </span>
              <span className="text-xs text-gray-400 hidden sm:inline">({user.role})</span>
              <button onClick={logout} className="inline-flex items-center gap-2 px-4 py-2 rounded-lg border border-indigo-600 text-indigo-600 text-sm font-semibold hover:bg-indigo-50 transition-colors">
                <FiLogOut className="text-xs" /> Sign Out
              </button>
            </>
          ) : (
            <>
              <Link to="/login" className="inline-flex items-center gap-2 px-4 py-2 rounded-lg border border-indigo-600 text-indigo-600 text-sm font-semibold hover:bg-indigo-50 transition-colors">
                <FiLogIn className="text-xs" /> Sign In
              </Link>
              <Link to="/register" className="inline-flex items-center gap-2 px-4 py-2 rounded-lg bg-indigo-600 text-white text-sm font-semibold hover:bg-indigo-700 transition-colors">
                <FiUserPlus className="text-xs" /> Get Started
              </Link>
            </>
          )}
        </div>
      </div>
    </nav>
  )
}