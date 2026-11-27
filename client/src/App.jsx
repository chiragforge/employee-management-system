import { useState } from 'react';
import { Navigate, Route, Routes } from 'react-router-dom';
import './App.css';
import Header from './components/Header';
import Employee from './components/Employee';
import AddEmployee from './crud/employee/AddEmployee';
import EditEmployee from './crud/employee/EditEmployee';

function App() {
  const [employeeData, setEmployeeData] = useState([]);

  return (
    <>
    <Header />
    <Routes>
      <Route path="/" element={<Navigate to="/employees" replace />} />

      <Route
        path="/employees"
        element={
          <Employee
          employeeData={employeeData}
          setEmployeeData={setEmployeeData}
          />
        }
        />

      <Route path="/employees/add" element={<AddEmployee />} />
      <Route path="/employees/edit/:id" element={<EditEmployee />} />
    </Routes>
    </>
  );
}

export default App;