import { Link, useNavigate } from "react-router-dom";

function Sidebar() {
  const navigate = useNavigate();
  const user = JSON.parse(localStorage.getItem("user") || "{}");
  const handleLogout = () => {
    localStorage.removeItem("token");
    navigate("/");
  };

  return (
    <div className="w-64 min-h-screen bg-gray-800 text-white p-5">
      <h2 className="text-2xl font-bold mb-8">EMS</h2>

      <nav className="flex flex-col gap-4">
        <Link to="/dashboard" className="hover:text-blue-400">
          Dashboard
        </Link>

        <Link to="/employees" className="hover:text-blue-400">
          Employees
        </Link>

        {(user.role === "Super Admin" || user.role === "HR Manager") && (
          <Link to="/employees/add" className="hover:text-blue-400">
            Add Employee
          </Link>
        )}

        <Link to="/organization" className="hover:text-blue-400">
          Organization Tree
        </Link>

        <button onClick={handleLogout} className="text-left hover:text-red-400">
          Logout
        </button>
      </nav>
    </div>
  );
}

export default Sidebar;
