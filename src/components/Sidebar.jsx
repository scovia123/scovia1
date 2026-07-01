import { NavLink } from 'react-router-dom';
import { Home, BookOpen, User, LogOut } from 'lucide-react';

export default function Sidebar({ onLogout }) {
  const navItems = [
    { path: '/', name: 'Dashboard', icon: Home },
    { path: '/courses', name: 'My Courses', icon: BookOpen },
    { path: '/profile', name: 'Profile', icon: User },
  ];

  return (
    <aside className="w-64 bg-neutral-950/90 backdrop-blur-sm text-neutral-400 min-h-screen p-6 flex flex-col fixed left-0 top-0 border-r border-neutral-800">
      <div>
        <div className="mb-10 px-2">
          <h1 className="text-lg font-semibold tracking-widest text-white uppercase">
            EduStream
          </h1>
        </div>
        
        <nav className="space-y-1">
          {navItems.map((item) => {
            const Icon = item.icon;
            return (
              <NavLink
                key={item.path}
                to={item.path}
                className={({ isActive }) =>
                  `flex items-center gap-3 px-3 py-2.5 rounded-md transition-all duration-200 border-l-2 ${
                    isActive 
                      ? 'bg-neutral-800/50 text-white border-white' 
                      : 'border-transparent hover:text-white hover:bg-neutral-900'
                  }`
                }
              >
                <Icon size={18} />
                <span className="font-medium text-sm">{item.name}</span>
              </NavLink>
            );
          })}
        </nav>
      </div>

      <button
        onClick={onLogout}
        className="flex items-center gap-3 px-3 py-2.5 text-neutral-500 hover:text-red-400 hover:bg-red-950/20 rounded-md transition-colors w-full mt-auto"
      >
        <LogOut size={18} />
        <span className="font-medium text-sm">Sign Out</span>
      </button>
    </aside>
  );
}