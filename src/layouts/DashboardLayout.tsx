import { Outlet } from 'react-router-dom';
import Sidebar from '@/components/Sidebar';

export default function DashboardLayout() {
  return (
    <div className="flex min-h-screen bg-slate-50 dark:bg-slate-950">
      <Sidebar />
      <Outlet />
    </div>
  );
}
