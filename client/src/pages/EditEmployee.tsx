import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import {
  getEmployeeById,
  updateEmployee,
  getEmployees,
  assignManager,
} from "../services/employeeService";

function AddEmployee() {
  const navigate = useNavigate();
  const { id } = useParams();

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
    fetchEmployee();
    fetchEmployees();
  }, []);

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>,
  ) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const user = JSON.parse(localStorage.getItem("user") || "{}");

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    try {
      await updateEmployee(id!, formData);

      if (user.role === "Super Admin") {
        await assignManager(id!, managerId);
      }

      alert("Employee Updated Successfully");

      navigate("/employees");
    } catch (error) {
      console.log(error);
    }
  };

  const fetchEmployee = async () => {
    try {
      const data = await getEmployeeById(id!);

      setFormData({
        employeeId: data.employee.employeeId,
        firstName: data.employee.firstName,
        lastName: data.employee.lastName,
        email: data.employee.email,
        phone: data.employee.phone || "",
        department: data.employee.department,
        designation: data.employee.designation,
        role: data.employee.role,
      });

      setManagerId(data.employee.manager || "");
    } catch (error) {
      console.log(error);
    }
  };

  const fetchEmployees = async () => {
    try {
      const data = await getEmployees();

      setEmployees(data.employees);
    } catch (error) {
      console.log(error);
    }
  };

  return (
    <div className="max-w-3xl mx-auto bg-white p-6 rounded shadow">
      <h1 className="text-2xl font-bold mb-6">Edit Employee</h1>

      <form onSubmit={handleSubmit} className="grid grid-cols-2 gap-4">
        <input
          name="employeeId"
          value={formData.employeeId}
          placeholder="Employee ID"
          onChange={handleChange}
          className="border p-2 rounded"
        />

        <input
          name="firstName"
          value={formData.firstName}
          placeholder="First Name"
          onChange={handleChange}
          className="border p-2 rounded"
        />

        <input
          name="lastName"
          value={formData.lastName}
          placeholder="Last Name"
          onChange={handleChange}
          className="border p-2 rounded"
        />

        <input
          name="email"
          value={formData.email}
          placeholder="Email"
          onChange={handleChange}
          className="border p-2 rounded"
        />

        <input
          name="phone"
          value={formData.phone}
          placeholder="Phone"
          onChange={handleChange}
          className="border p-2 rounded"
        />

        <input
          name="department"
          value={formData.department}
          placeholder="Department"
          onChange={handleChange}
          className="border p-2 rounded"
        />

        <input
          name="designation"
          value={formData.designation}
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
            <option value="">Select Reporting Manager</option>

            {employees
              .filter((emp: any) => emp._id !== id)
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
          Update Employee
        </button>
      </form>
    </div>
  );
}

export default AddEmployee;
