export default function TopNav() {
  return (
    <header className="fixed top-0 left-0 right-0 bg-white border-b border-gray-200 z-50">
      <div className="max-w-[1280px] mx-auto px-4">
        <div className="flex items-center gap-3 h-[52px]">
          <div className="flex items-center gap-2">
            <div className="w-9 h-9 bg-linkedin-blue text-white flex items-center justify-center rounded font-bold text-xl">
              in
            </div>
          </div>
          
          <div className="flex gap-2 flex-1 max-w-[280px]">
            <input
              type="text"
              placeholder="Title, skill, or company"
              className="flex-1 px-3 py-1.5 text-sm border border-gray-300 rounded focus:outline-none focus:ring-2 focus:ring-linkedin-blue focus:border-transparent"
              aria-label="Search jobs by title, skill, or company"
            />
          </div>
          
          <div className="hidden md:block">
            <input
              type="text"
              placeholder="City, state, or zip"
              className="w-[180px] px-3 py-1.5 text-sm border border-gray-300 rounded focus:outline-none focus:ring-2 focus:ring-linkedin-blue focus:border-transparent"
              aria-label="Search by location"
            />
          </div>

          <nav className="flex gap-6 ml-auto" aria-label="Main navigation">
            <NavItem icon="🏠" label="Home" />
            <NavItem icon="👥" label="My Network" />
            <NavItem icon="💼" label="Jobs" active />
            <NavItem icon="💬" label="Messaging" />
            <NavItem icon="🔔" label="Notifications" badge={9} />
            <NavItem icon="👤" label="Me" />
          </nav>
        </div>
      </div>
    </header>
  );
}

interface NavItemProps {
  icon: string;
  label: string;
  active?: boolean;
  badge?: number;
}

function NavItem({ icon, label, active, badge }: NavItemProps) {
  return (
    <button
      className={`flex flex-col items-center gap-0.5 px-2 py-1 text-xs hover:text-black transition-colors relative ${
        active ? 'text-black' : 'text-gray-600'
      }`}
      aria-label={label}
      aria-current={active ? 'page' : undefined}
    >
      <span className="text-xl">{icon}</span>
      <span className="hidden sm:block">{label}</span>
      {badge && (
        <span className="absolute top-0 right-0 bg-red-600 text-white text-[10px] font-semibold rounded-full w-4 h-4 flex items-center justify-center">
          {badge}
        </span>
      )}
      {active && (
        <span className="absolute bottom-0 left-0 right-0 h-0.5 bg-black" />
      )}
    </button>
  );
}
