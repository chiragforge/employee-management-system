import { useEffect } from "react";
import axios from "axios";
import { Link } from "react-router-dom";
import DeleteEmployee from "../crud/employee/DeleteEmployee";

function Employee({ employeeData, setEmployeeData }) {
  useEffect(() => {
    axios
      .get("http://localhost:5000/api/employees")
      .then((response) => {
        setEmployeeData(response.data);
      })
      .catch((error) => {
        console.log(error);
      });
  }, [setEmployeeData]);

  return (
    <main>
      <h1>Employees</h1>

      <Link to="/employees/add">Add employee</Link>

      <table>
        <thead>
          <tr>
            <th>Code</th>
            <th>Name</th>
            <th>Email</th>
            <th>Department</th>
            <th>Date of birth</th>
            <th>Shift</th>
            <th>Status</th>
            <th>City</th>
            <th>State</th>
            <th>Actions</th>
          </tr>
        </thead>

        <tbody>
          {employeeData.map((employee) => (
            <tr key={employee._id}>
              <td>{employee.employeeCode}</td>
              <td>
                {employee.firstName} {employee.lastName}
              </td>
              <td>{employee.email}</td>
              <td>{employee.department}</td>
              <td>{employee.dateOfBirth?.split("T")[0]}</td>
              <td>{employee.shift}</td>
              <td>{employee.employmentStatus || 'active'}</td>
              <td>{employee.city}</td>
              <td>{employee.state}</td>
              <td>
                <Link to={`/employees/edit/${employee._id}`} state={employee}>
                  Edit
                </Link>

                <DeleteEmployee
                  employeeId={employee._id}
                  setEmployeeData={setEmployeeData}
                />
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </main>
  );
}

export default Employee;
