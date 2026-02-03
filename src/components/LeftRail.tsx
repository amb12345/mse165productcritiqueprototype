import { Link, useLocation } from 'react-router-dom';
import { currentUser } from '../mockData';

export default function LeftRail() {
  const location = useLocation();

  const isActive = (path: string) => location.pathname === path;

  return (
    <div className="space-y-2">
      <div className="bg-white rounded-lg border border-gray-200 overflow-hidden">
        <div className="h-14 bg-gradient-to-r from-blue-500 to-blue-600" />
        <div className="px-4 pb-4 -mt-8">
          <div className="w-16 h-16 rounded-full bg-gray-300 border-2 border-white flex items-center justify-center text-3xl mb-2">
            {currentUser.avatar}
          </div>
          <h2 className="font-semibold text-sm mb-1">{currentUser.name}</h2>
          <p className="text-xs text-gray-600 mb-1">{currentUser.headline}</p>
        </div>
      </div>

      <nav className="bg-white rounded-lg border border-gray-200 p-3" aria-label="Side navigation">
        <ul className="space-y-1">
          <NavItem 
            to="/jobs" 
            icon="⚙️" 
            label="Preferences" 
            active={isActive('/jobs')}
          />
          <NavItem 
            to="/jobs" 
            icon="🔖" 
            label="My jobs" 
            active={false}
          />
          <NavItem 
            to="/my-applications" 
            icon="📋" 
            label="My applications" 
            active={isActive('/my-applications')}
          />
          <li className="pt-2 pb-1">
            <div className="text-xs font-semibold text-gray-700 px-3 py-1">
              Post-Apply Copilot
            </div>
          </li>
          <NavItem 
            to="/dashboards" 
            icon="📊" 
            label="Accountability dashboards" 
            active={isActive('/dashboards')}
          />
          <NavItem 
            to="/mentorship" 
            icon="🎓" 
            label="Mentorship" 
            active={isActive('/mentorship')}
          />
          <NavItem 
            to="/interview" 
            icon="🎤" 
            label="Interview" 
            active={isActive('/interview')}
          />
          <NavItem 
            to="/learning" 
            icon="📚" 
            label="Learning" 
            active={isActive('/learning')}
          />
        </ul>
        
        <div className="mt-4 pt-3 border-t border-gray-200">
          <button className="w-full flex items-center gap-2 px-3 py-2 text-sm text-linkedin-blue hover:bg-gray-50 rounded transition-colors">
            <span>✏️</span>
            <span>Post a free job</span>
          </button>
        </div>
      </nav>
    </div>
  );
}

interface NavItemProps {
  to: string;
  icon: string;
  label: string;
  active: boolean;
}

function NavItem({ to, icon, label, active }: NavItemProps) {
  return (
    <li>
      <Link
        to={to}
        className={`flex items-center gap-3 px-3 py-2 text-sm rounded transition-colors ${
          active 
            ? 'bg-gray-100 text-black font-medium' 
            : 'text-gray-700 hover:bg-gray-50'
        }`}
        aria-current={active ? 'page' : undefined}
      >
        <span className="text-base">{icon}</span>
        <span>{label}</span>
      </Link>
    </li>
  );
}
