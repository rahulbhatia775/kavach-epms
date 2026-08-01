import { Link, useLocation } from 'react-router-dom'

const navLinks = [
  { to: '/dashboard', icon: 'space_dashboard', label: 'Command Dashboard' },
  { to: '/predictive-ai', icon: 'psychology', label: 'Predictive AI' },
  { to: '/tank-overhaul', icon: 'grid_view', label: 'Fleet Overview' },
  { to: '/dygm-office', icon: 'dashboard', label: 'Dy GM ERG Office' },
  { to: '/frontline', icon: 'engineering', label: 'Workforce' },
  { to: '/telemetry', icon: 'biotech', label: 'Testing' },
  { to: '/registration', icon: 'inventory', label: 'Inventory' },
  { to: '/dynamometer', icon: 'notifications', label: 'Notifications' },
]

export default function Sidebar({ className }) {
  const location = useLocation()
  const user = JSON.parse(localStorage.getItem('kavachUser')) || { fullName: 'OPERATOR', role: 'User' };

  const handleLogout = () => {
    localStorage.removeItem('kavachUser');
    window.location.href = '/login';
  };

  return (
    <aside className={`hidden md:flex flex-col h-full w-64 bg-surface-container-low/80 backdrop-blur-xl border-r border-outline-variant/30 shadow-2xl shadow-black/40 z-50 flex-shrink-0 ${className || ''}`}>
      <div className="p-6 border-b border-outline-variant/20">
        <div className="flex items-center gap-3 mb-2">
          <span className="material-symbols-outlined text-primary">precision_manufacturing</span>
          <h1 className="font-headline-md text-headline-md text-primary font-black tracking-tighter">EPMS Portal</h1>
        </div>
        <span className="font-headline-md text-primary font-black uppercase text-sm tracking-widest">505 Army Base Workshop</span>
        <span className="text-[10px] font-label-caps text-primary flex items-center gap-1 mt-1">
          <span className="w-1.5 h-1.5 bg-[#00ff41] rounded-full animate-pulse"></span> OP_STATUS: ACTIVE
        </span>
        <div className="mt-3 text-[11px] bg-primary/10 border border-primary/20 rounded p-1.5 text-primary uppercase font-bold flex justify-between items-center">
          <span>ROLE: {user.role}</span>
          <span className="w-1.5 h-1.5 rounded-full bg-primary"></span>
        </div>
      </div>
      <nav className="flex-1 py-4 overflow-y-auto">
        <ul className="space-y-1">
          {navLinks.map((link) => {
            const isActive = location.pathname === link.to
            return (
              <li key={link.to}>
                <Link
                  to={link.to}
                  className={isActive
                    ? 'bg-primary/20 text-primary border-l-4 border-primary px-6 py-3 flex items-center gap-3 font-bold transition-all'
                    : 'text-on-surface-variant hover:text-primary px-6 py-3 flex items-center gap-3 transition-colors hover:bg-primary/5 hover:translate-x-1 duration-200'}
                >
                  <span className="material-symbols-outlined">{link.icon}</span>
                  <span className="font-body-md text-sm">{link.label}</span>
                </Link>
              </li>
            )
          })}
          {user.role === 'Admin' && (
            <li>
              <Link
                to="/officer-letters"
                className={location.pathname === '/officer-letters'
                  ? 'bg-[#d6c692]/20 text-[#d6c692] border-l-4 border-[#d6c692] px-6 py-3 flex items-center gap-3 font-bold transition-all'
                  : 'text-on-surface-variant hover:text-[#d6c692] px-6 py-3 flex items-center gap-3 transition-colors hover:bg-[#d6c692]/5 hover:translate-x-1 duration-200'}
              >
                <span className="material-symbols-outlined">description</span>
                <span className="font-body-md text-sm">Officer Letters</span>
              </Link>
            </li>
          )}
        </ul>
      </nav>
      <div className="p-6 space-y-4 border-t border-outline-variant/20">
        <div className="text-[11px] text-on-surface-variant truncate">
          User: <span className="font-bold text-primary">{user.fullName}</span>
        </div>
        <button
          onClick={handleLogout}
          className="w-full py-2 bg-error/20 border border-error/40 hover:bg-error/30 text-error font-label-caps text-xs tracking-widest rounded transition-all flex items-center justify-center gap-2"
        >
          <span className="material-symbols-outlined text-sm">logout</span>
          LOGOUT
        </button>
      </div>
    </aside>
  )
}
