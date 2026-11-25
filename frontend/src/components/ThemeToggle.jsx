import { useTheme } from '../context/ThemeContext'

export default function ThemeToggle({ variant = 'compact', className = '' }) {
  const { theme, toggleTheme, isDark } = useTheme()

  if (variant === 'full') {
    return (
      <button
        type="button"
        onClick={toggleTheme}
        aria-label={isDark ? 'Switch to Light Mode' : 'Switch to Dark Mode'}
        className={`w-full group flex items-center justify-between p-2.5 rounded border border-outline-variant/30 bg-surface-container/60 hover:bg-surface-container hover:border-primary/40 transition-all cursor-pointer select-none text-left ${className}`}
      >
        <div className="flex items-center gap-2.5">
          <div className="w-8 h-8 rounded flex items-center justify-center bg-primary/10 text-primary border border-primary/20 group-hover:scale-105 transition-transform">
            <span className="material-symbols-outlined text-lg">
              {isDark ? 'dark_mode' : 'light_mode'}
            </span>
          </div>
          <div className="flex flex-col">
            <span className="font-label-caps text-[11px] font-bold text-on-surface tracking-wider uppercase">
              {isDark ? 'Dark Mode' : 'Light Mode'}
            </span>
            <span className="font-label-caps text-[9px] text-on-surface-variant">
              {isDark ? 'Tactical Night Vision' : 'Standard Daylight'}
            </span>
          </div>
        </div>

        {/* Tactical Switch Track */}
        <div className="relative w-11 h-6 rounded-full bg-surface-container-highest border border-outline-variant/40 p-0.5 transition-colors group-hover:border-primary/50">
          <div
            className={`w-4.5 h-4.5 rounded-full bg-primary flex items-center justify-center text-on-primary shadow-sm transition-transform duration-200 ${
              isDark ? 'translate-x-5' : 'translate-x-0'
            }`}
          >
            <span className="material-symbols-outlined text-[12px] font-black">
              {isDark ? 'dark_mode' : 'light_mode'}
            </span>
          </div>
        </div>
      </button>
    )
  }

  // Compact variant (icon button)
  return (
    <button
      type="button"
      onClick={toggleTheme}
      aria-label={isDark ? 'Switch to Light Mode' : 'Switch to Dark Mode'}
      title={isDark ? 'Switch to Light Mode' : 'Switch to Dark Mode'}
      className={`p-2 rounded-md bg-surface-container/70 border border-outline-variant/40 hover:border-primary/50 hover:bg-surface-container text-on-surface hover:text-primary active:scale-95 transition-all flex items-center justify-center cursor-pointer shadow-sm relative group ${className}`}
    >
      <span className="material-symbols-outlined text-xl transition-transform duration-300 group-hover:rotate-12 text-primary">
        {isDark ? 'dark_mode' : 'light_mode'}
      </span>
      <span className="sr-only">{isDark ? 'Light Mode' : 'Dark Mode'}</span>
    </button>
  )
}
