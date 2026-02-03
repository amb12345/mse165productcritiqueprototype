import { Outlet } from 'react-router-dom';
import TopNav from './TopNav';
import LeftRail from './LeftRail';

export default function Layout() {
  return (
    <div className="min-h-screen bg-gray-100">
      <TopNav />
      <div className="max-w-[1280px] mx-auto px-4 pt-[60px]">
        <div className="flex gap-6 py-6">
          <aside className="w-[240px] flex-shrink-0 hidden lg:block">
            <LeftRail />
          </aside>
          <main className="flex-1 min-w-0">
            <Outlet />
          </main>
        </div>
      </div>
    </div>
  );
}
