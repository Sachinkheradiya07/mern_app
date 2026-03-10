import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import API from "../services/api";
import "./EmployeeList.css";

function EmployeeList() {
  const [employees, setEmployees] = useState([]);
  const [loading, setLoading] = useState(true);
  const [message, setMessage] = useState("");
  const [messageType, setMessageType] = useState("");
  const navigate = useNavigate();

  useEffect(() => {
    const token = localStorage.getItem("token");
    if (!token) {
      navigate("/");
      return;
    }

    fetchEmployees();
  }, []); // Remove navigate from dependencies to prevent unnecessary re-runs

  const fetchEmployees = async () => {
    try {
      const res = await API.get("/employees");
      setEmployees(res.data);
      setLoading(false);
    } catch (error) {
      console.error("Error fetching employees:", error);
      setMessage("Failed to load employees");
      setMessageType("error");
      setLoading(false);

      if (error.response?.status === 401) {
        localStorage.removeItem("token");
        navigate("/");
      }
    }
  };

  const handleLogout = () => {
    localStorage.removeItem("token");
    navigate("/");
  };

  const handleDelete = async (id) => {
    if (!window.confirm("Are you sure you want to delete this employee?")) {
      return;
    }

    try {
      await API.delete(`/employees/${id}`);
      setMessage("Employee deleted successfully");
      setMessageType("success");
      fetchEmployees(); 
    } catch (error) {
      setMessage("Failed to delete employee");
      setMessageType("error");
    }
  };

  if (loading) {
    return (
      <div className="employee-list-container">
        <div className="loading">
          <div className="spinner"></div>
          <p>Loading employees...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="employee-list-container">
      <div className="employee-list-header">
        <h1>Employee Management System</h1>
        <div className="header-actions">
          <button className="add-btn" onClick={() => navigate("/add-employee")}>
            Add Employee
          </button>
          <button className="logout-btn" onClick={handleLogout}>
            Logout
          </button>
        </div>
      </div>

      {message && <p className={`message ${messageType}-message`}>{message}</p>}

      <div className="employee-grid">
        {employees.length === 0 ? (
          <div className="no-employees">
            <p>No employees found. <a href="#" onClick={() => navigate("/add-employee")}>Add your first employee</a></p>
          </div>
        ) : (
          employees.map((employee) => (
            <div key={employee._id} className="employee-card">
              <div className="employee-avatar">
                {employee.profilePic ? (
                  <img src={`http://localhost:8080${employee.profilePic}`} alt={employee.name} />
                ) : (
                  <div className="avatar-placeholder">
                    {employee.name.charAt(0).toUpperCase()}
                  </div>
                )}
              </div>
              <div className="employee-info">
                <h3>{employee.name}</h3>
                <p><strong>Email:</strong> {employee.email}</p>
                <p><strong>Mobile:</strong> {employee.mobileNo}</p>
                <p><strong>Join Date:</strong> {new Date(employee.joinDate).toLocaleDateString()}</p>
                <p><strong>Salary:</strong> ₹{employee.salary}</p>
              </div>
              <div className="employee-actions">
                <button className="edit-btn" onClick={() => navigate(`/edit-employee/${employee._id}`)}>
                  Edit
                </button>
                <button className="delete-btn" onClick={() => handleDelete(employee._id)}>
                  Delete
                </button>
              </div>
            </div>
          ))
        )}
      </div>
    </div>
  );
}

export default EmployeeList;