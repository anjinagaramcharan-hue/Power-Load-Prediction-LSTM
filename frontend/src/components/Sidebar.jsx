import { Link, useLocation } from 'react-router-dom';
import { LayoutDashboard, UploadCloud, BrainCircuit, Activity, FileText, LogOut } from 'lucide-react';
import { motion } from 'framer-motion';

export default function Sidebar() {
  const location = useLocation();

  const navItems = [
    { name: 'Dashboard', path: '/dashboard', icon: LayoutDashboard },
    { name: 'Upload Dataset', path: '/upload', icon: UploadCloud },
    { name: 'Train Model', path: '/training', icon: BrainCircuit },
    { name: 'Predictions', path: '/prediction', icon: Activity },
    { name: 'Reports', path: '/reports', icon: FileText },
  ];

  return (
    <nav className="w-64 glass neon-border border-r h-screen flex flex-col pt-8 pb-4 relative z-10 transition-all">
      <div className="px-6 mb-10 flex items-center space-x-3">
        <BrainCircuit className="text-neonBlue w-8 h-8" />
        <span className="text-xl font-bold text-white tracking-widest hidden md:block">
          Grid<span className="text-neonGreen">AI</span>
        </span>
      </div>

      <div className="flex-1 px-4 space-y-2">
        {navItems.map((item) => {
          const isActive = location.pathname.startsWith(item.path);
          const Icon = item.icon;
          return (
            <Link
              key={item.name}
              to={item.path}
              className={`flex items-center px-4 py-3 rounded-xl transition-all duration-300 relative group
                ${isActive ? 'text-neonBlue bg-dark-700/50' : 'text-gray-400 hover:text-white hover:bg-dark-800'}
              `}
            >
              {isActive && (
                <motion.div
                  layoutId="activeTab"
                  className="absolute left-0 w-1 h-full bg-neonBlue rounded-r-md neon-glow"
                />
              )}
              <Icon className={`w-5 h-5 mr-3 ${isActive ? 'text-neonBlue drop-shadow-[0_0_8px_rgba(0,243,255,0.8)]' : 'group-hover:text-neonGreen'}`} />
              <span className="font-medium text-sm tracking-wide">{item.name}</span>
            </Link>
          );
        })}
      </div>

      <div className="px-4 mt-auto">
        <Link to="/login" className="flex items-center px-4 py-3 text-gray-400 hover:text-red-400 transition-colors group rounded-xl hover:bg-dark-800">
          <LogOut className="w-5 h-5 mr-3 group-hover:drop-shadow-[0_0_8px_rgba(248,113,113,0.8)]" />
          <span className="font-medium text-sm tracking-wide">Logout</span>
        </Link>
      </div>
    </nav>
  );
}
