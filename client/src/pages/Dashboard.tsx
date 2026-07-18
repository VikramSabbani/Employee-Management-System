import { useEffect, useState } from "react";
import { getDashboardStats } from "../services/dashboardService";

function Dashboard() {
  const [stats, setStats] = useState<any>({});

  useEffect(() => {
    fetchStats();
  }, []);

  const fetchStats = async () => {
    try {
      const data = await getDashboardStats();
      setStats(data.stats);
    } catch (error) {
      console.log(error);
    }
  };

  return (
    <div>
      <h1 className="text-3xl font-bold mb-6">Dashboard</h1>

      <div className="grid grid-cols-4 gap-6">
        <div className="bg-blue-500 text-white p-6 rounded-lg">
          <h2 className="text-xl">Total Employees</h2>
          <p className="text-3xl font-bold">{stats.totalEmployees}</p>
        </div>

        <div className="bg-green-500 text-white p-6 rounded-lg">
          <h2 className="text-xl">Active</h2>
          <p className="text-3xl font-bold">{stats.activeEmployees}</p>
        </div>

        <div className="bg-red-500 text-white p-6 rounded-lg">
          <h2 className="text-xl">Inactive</h2>
          <p className="text-3xl font-bold">{stats.inactiveEmployees}</p>
        </div>

        <div className="bg-purple-500 text-white p-6 rounded-lg">
          <h2 className="text-xl">Departments</h2>
          <p className="text-3xl font-bold">{stats.totaldepartments}</p>
        </div>
      </div>
    </div>
  );
}

export default Dashboard;
