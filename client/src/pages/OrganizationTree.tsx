import { useEffect, useState } from "react";
import { getOrganizationTree } from "../services/employeeService";

function OrganizationTree() {
  const [tree, setTree] = useState<any[]>([]);

  useEffect(() => {
    fetchTree();
  }, []);

  const fetchTree = async () => {
    try {
      const data = await getOrganizationTree();
      setTree(data.tree);
    } catch (error) {
      console.log(error);
    }
  };

  const renderTree = (employees: any[], level = 0) => {
    return employees.map((employee) => (
      <div key={employee._id}>
        <div
          className="bg-white shadow rounded p-3 mb-2"
          style={{ marginLeft: `${level * 30}px` }}
        >
          <h3 className="font-semibold">
            {employee.firstName} {employee.lastName}
          </h3>

          <p>{employee.designation}</p>

          <p>{employee.department}</p>
        </div>

        {employee.children &&
          employee.children.length > 0 &&
          renderTree(employee.children, level + 1)}
      </div>
    ));
  };

  return (
    <div className="p-6">
      <h1 className="text-3xl font-bold mb-6">Organization Tree</h1>

      {renderTree(tree)}
    </div>
  );
}

export default OrganizationTree;
