import { useEffect, useState } from "react";
import { getEmployees } from "../services/employeeService";
import { useNavigate } from "react-router-dom";
import { searchEmployees, deleteEmployee } from "../services/employeeService";

function Employees() {
  const [employees, setEmployees] = useState([]);
  const navigate = useNavigate();
  const [search, setSearch] = useState("");
  const user = JSON.parse(localStorage.getItem("user") || "{}");

  useEffect(() => {
    fetchEmployees();
  }, [search]);

  const fetchEmployees = async () => {
    try {
      const data =
        search.trim() === ""
          ? await getEmployees()
          : await searchEmployees(search);

      setEmployees(data.employees);
    } catch (error) {
      console.log(error);
    }
  };
  const handleDelete = async (id: string) => {
    const confirmDelete = window.confirm(
      "Are you sure you want to delete this employee?",
    );

    if (!confirmDelete) return;

    try {
      await deleteEmployee(id);

      alert("Employee deleted successfully");

      fetchEmployees();
    } catch (error) {
      console.log(error);
    }
  };

  return (
    <div className="p-6">
      <div className="flex justify-between items-center mb-6">
        <h1 className="text-3xl font-bold">Employees</h1>

        {user.role !== "Employee" && (
          <button
            onClick={() => navigate("/employees/add")}
            className="bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700"
          >
            Add Employee
          </button>
        )}
      </div>
      <div className="mb-4">
        <input
          type="text"
          placeholder="Search employees..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          className="w-full border rounded p-2"
        />
      </div>
      <div className="overflow-x-auto bg-white shadow rounded-lg">
        <table className="min-w-full">
          <thead className="bg-gray-100">
            <tr>
              <th className="px-4 py-3 text-left">Employee ID</th>
              <th className="px-4 py-3 text-left">Name</th>
              <th className="px-4 py-3 text-left">Email</th>
              <th className="px-4 py-3 text-left">Department</th>
              <th className="px-4 py-3 text-left">Role</th>
              <th className="px-4 py-3 text-center">Actions</th>
            </tr>
          </thead>

          <tbody>
            {employees.map((employee: any) => (
              <tr key={employee._id} className="border-t">
                <td className="px-4 py-3">{employee.employeeId}</td>

                <td className="px-4 py-3">
                  {employee.firstName} {employee.lastName}
                </td>

                <td className="px-4 py-3">{employee.email}</td>

                <td className="px-4 py-3">{employee.department}</td>

                <td className="px-4 py-3">{employee.role}</td>

                <td className="px-4 py-3 text-center">
                  {(user.role === "Super Admin" ||
                    user.role === "HR Manager" ||
                    (user.role === "Employee" &&
                      user.email === employee.email)) && (
                    <button
                      onClick={() =>
                        navigate(`/employees/edit/${employee._id}`)
                      }
                      className="bg-yellow-500 text-white px-3 py-1 rounded mr-2"
                    >
                      Edit
                    </button>
                  )}

                  {user.role === "Super Admin" && (
                    <button
                      onClick={() => handleDelete(employee._id)}
                      className="bg-red-600 text-white px-3 py-1 rounded"
                    >
                      Delete
                    </button>
                  )}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}

export default Employees;
