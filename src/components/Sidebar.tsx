import { NavLink } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Home, GitBranch, GitCommit, Settings, Folder } from 'lucide-react';
import { cn } from '@/lib/utils';

const navItems = [
  { to: '/dashboard', icon: Home, label: 'Dashboard' },
  { to: '/dashboard', icon: Folder, label: 'Repositories' },
  { to: '/dashboard', icon: GitBranch, label: 'Branches' },
  { to: '/dashboard', icon: GitCommit, label: 'Commits' },
  { to: '/settings', icon: Settings, label: 'Settings' }
];

export default function Sidebar() {
  return (
    <motion.aside
      initial={{ x: -20, opacity: 0 }}
      animate={{ x: 0, opacity: 1 }}
      transition={{ duration: 0.4 }}
      className="w-64 bg-white dark:bg-slate-900 border-r border-slate-200 dark:border-slate-800 h-screen sticky top-0 flex flex-col"
    >
      <div className="p-6 border-b border-slate-200 dark:border-slate-800">
        <div className="flex items-center gap-2">
          <GitBranch className="w-8 h-8 text-slate-900 dark:text-slate-100" />
          <span className="text-2xl font-bold text-slate-900 dark:text-slate-100">GitLite</span>
        </div>
      </div>

      <nav className="flex-1 p-4">
        <ul className="space-y-2">
          {navItems.map((item) => (
            <li key={item.label}>
              <NavLink
                to={item.to}
                className={({ isActive }) =>
                  cn(
                    'flex items-center gap-3 px-4 py-3 rounded-lg transition-all duration-200',
                    'hover:bg-slate-100 dark:hover:bg-slate-800',
                    isActive
                      ? 'bg-slate-100 dark:bg-slate-800 text-slate-900 dark:text-slate-100 font-medium'
                      : 'text-slate-600 dark:text-slate-400'
                  )
                }
              >
                <item.icon className="w-5 h-5" />
                <span>{item.label}</span>
              </NavLink>
            </li>
          ))}
        </ul>
      </nav>

      <div className="p-4 border-t border-slate-200 dark:border-slate-800">
        <div className="flex items-center gap-3 px-4 py-3">
          <img
            src="https://api.dicebear.com/7.x/avataaars/svg?seed=Alex"
            alt="User avatar"
            className="w-10 h-10 rounded-full border-2 border-slate-200 dark:border-slate-700"
          />
          <div className="flex-1 min-w-0">
            <p className="text-sm font-medium text-slate-900 dark:text-slate-100 truncate">
              Alex Developer
            </p>
            <p className="text-xs text-slate-500 dark:text-slate-500 truncate">@alexdev</p>
          </div>
        </div>
      </div>
    </motion.aside>
  );
}
