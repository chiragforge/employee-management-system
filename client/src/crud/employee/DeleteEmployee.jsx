import axios from 'axios';

function DeleteEmployee({ employeeId, setEmployeeData }) {
  async function handleDelete() {
    const shouldDelete = window.confirm('Delete this employee?');

    if (!shouldDelete) {
      return;
    }

    try {
      await axios.delete(
        `http://localhost:5000/api/employees/${employeeId}`
      );

      setEmployeeData((currentEmployees) =>
        currentEmployees.filter((employee) => employee._id !== employeeId)
      );
    } catch (error) {
      console.log(error);
    }
  }

  return <button onClick={handleDelete}>Delete</button>;
}

export default DeleteEmployee;