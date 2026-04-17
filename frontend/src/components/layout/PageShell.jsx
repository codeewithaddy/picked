import { Outlet } from 'react-router-dom';
import Navbar from './Navbar';

export default function PageShell() {
  return (
    <div className="min-h-screen bg-bg-root text-text-primary flex flex-col pt-16">
      <Navbar />
      <main className="flex-1 flex flex-col items-center w-full">
        <Outlet />
      </main>
    </div>
  );
}
