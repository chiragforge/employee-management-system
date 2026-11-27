import { useState } from "react";
import axios from "axios";
import { Link, useNavigate } from "react-router-dom";

function AddEmployee() {
  const [formData, setFormData] = useState({
    firstName: "",
    lastName: "",
    email: "",
    department: "",
    dateOfBirth: "",
    shift: "day",
    employmentStatus: "active",
    city: "",
    state: "",
  });

  const navigate = useNavigate();

  function handleChange(event) {
    const { name, value } = event.target;

    setFormData({
      ...formData,
      [name]: value,
    });
  }

  async function handleSubmit(event) {
    event.preventDefault();

    try {
      await axios.post("http://localhost:5000/api/employees", formData);
      navigate("/employees");
    } catch (error) {
      console.log(error);
    }
  }

  return (
    <main>
      <h1>Add employee</h1>

      <form onSubmit={handleSubmit}>
        <label>
          First name
          <input
            name="firstName"
            value={formData.firstName}
            onChange={handleChange}
            required
          />
        </label>

        <label>
          Last name
          <input
            name="lastName"
            value={formData.lastName}
            onChange={handleChange}
            required
          />
        </label>

        <label>
          Email
          <input
            type="email"
            name="email"
            value={formData.email}
            onChange={handleChange}
            required
          />
        </label>

        <label>
          Department
          <input
            name="department"
            value={formData.department}
            onChange={handleChange}
            required
          />
        </label>

        <label>
          Date of birth
          <input
            type="date"
            name="dateOfBirth"
            value={formData.dateOfBirth}
            onChange={handleChange}
            required
          />
        </label>

        <label>
          Shift
          <select name="shift" value={formData.shift} onChange={handleChange}>
            <option value="day">Day</option>
            <option value="evening">Evening</option>
            <option value="night">Night</option>
            <option value="flexible">Flexible</option>
          </select>
        </label>

        <label>
          Employment status
          <select
            name="employmentStatus"
            value={formData.employmentStatus}
            onChange={handleChange}
          >
            <option value="active">Active</option>
            <option value="on_leave">On leave</option>
            <option value="inactive">Inactive</option>
            <option value="terminated">Terminated</option>
          </select>
        </label>

        <label>
          City
          <input name="city" value={formData.city} onChange={handleChange} />
        </label>

        <label>
          State
          <input name="state" value={formData.state} onChange={handleChange} />
        </label>

        <button type="submit">Save employee</button>
        <Link to="/employees">Cancel</Link>
      </form>
    </main>
  );
}

export default AddEmployee;
