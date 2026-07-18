import { Outlet } from "react-router-dom";
import Sidebar from "../components/Sidebar";
function AppLayout() {
  return (
    <div className="min-h-screen bg-gray-100">
      <nav className="bg-blue-600 text-white p-4">
        Employee Management System
      </nav>

      <div className="flex">
        <aside className="w-64 min-h-screen bg-white shadow-md p-4">
          <Sidebar />
        </aside>

        <main className="flex-1 p-6">
          <Outlet />
        </main>
      </div>
    </div>
  );
}

export default AppLayout;
