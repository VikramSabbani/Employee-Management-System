import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import {
  createEmployee,
  getEmployees,
  assignManager,
} from "../services/employeeService";

function AddEmployee() {
  const navigate = useNavigate();
  const user = JSON.parse(localStorage.getItem("user") || "{}");
  const [formData, setFormData] = useState({
    employeeId: "",
    firstName: "",
    lastName: "",
    email: "",
    phone: "",
    department: "",
    designation: "",
    role: "Employee",
  });
  const [employees, setEmployees] = useState<any[]>([]);
  const [managerId, setManagerId] = useState("");

  useEffect(() => {
    fetchEmployees();
  }, []);

  const fetchEmployees = async () => {
    try {
      const data = await getEmployees();

      setEmployees(data.employees);
    } catch (error) {
      console.log(error);
    }
  };

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>,
  ) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    try {
      const data = await createEmployee(formData);

      if (user.role === "Super Admin" && managerId) {
        await assignManager(data.employee._id, managerId);
      }

      alert("Employee Created Successfully");

      navigate("/employees");
    } catch (error) {
      console.log(error);
    }
  };

  return (
    <div className="max-w-3xl mx-auto bg-white p-6 rounded shadow">
      <h1 className="text-2xl font-bold mb-6">Add Employee</h1>

      <form onSubmit={handleSubmit} className="grid grid-cols-2 gap-4">
        <input
          name="employeeId"
          placeholder="Employee ID"
          onChange={handleChange}
          className="border p-2 rounded"
        />

        <input
          name="firstName"
          placeholder="First Name"
          onChange={handleChange}
          className="border p-2 rounded"
        />

        <input
          name="lastName"
          placeholder="Last Name"
          onChange={handleChange}
          className="border p-2 rounded"
        />

        <input
          name="email"
          placeholder="Email"
          onChange={handleChange}
          className="border p-2 rounded"
        />

        <input
          name="phone"
          placeholder="Phone"
          onChange={handleChange}
          className="border p-2 rounded"
        />

        <input
          name="department"
          placeholder="Department"
          onChange={handleChange}
          className="border p-2 rounded"
        />

        <input
          name="designation"
          placeholder="Designation"
          onChange={handleChange}
          className="border p-2 rounded"
        />

        <select
          name="role"
          value={formData.role}
          onChange={handleChange}
          className="border p-2 rounded"
        >
          <option>Employee</option>
          <option>HR Manager</option>

          {user.role === "Super Admin" && <option>Super Admin</option>}
        </select>

        {user.role === "Super Admin" && (
          <select
            value={managerId}
            onChange={(e) => setManagerId(e.target.value)}
            className="border p-2 rounded"
          >
            <option value="">None</option>

            {employees
              .filter(
                (emp: any) =>
                  emp.role === "Super Admin" || emp.role === "HR Manager",
              )
              .map((emp: any) => (
                <option key={emp._id} value={emp._id}>
                  {emp.firstName} {emp.lastName}
                </option>
              ))}
          </select>
        )}

        <button
          type="submit"
          className="col-span-2 bg-blue-600 text-white py-2 rounded"
        >
          Add Employee
        </button>
      </form>
    </div>
  );
}

export default AddEmployee;
