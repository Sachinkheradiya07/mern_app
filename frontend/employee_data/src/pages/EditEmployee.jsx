import { useState, useEffect } from "react";
import { useNavigate, useParams } from "react-router-dom";
import API from "../services/api";
import "./EmployeeForm.css";

function EditEmployee() {
  const { id } = useParams();
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    mobileNo: "",
    joinDate: "",
    salary: ""
  });

  const [profilePic, setProfilePic] = useState(null);
  const [currentProfilePic, setCurrentProfilePic] = useState("");
  const [message, setMessage] = useState("");
  const [messageType, setMessageType] = useState("");
  const [errors, setErrors] = useState({});
  const [loading, setLoading] = useState(false);
  const [fetchLoading, setFetchLoading] = useState(true);
  const navigate = useNavigate();

  useEffect(() => {
    fetchEmployee();
  }, [id]);

  const fetchEmployee = async () => {
    try {
      const res = await API.get(`/employees/${id}`);
      const employee = res.data;

      // Format date for input field (YYYY-MM-DD)
      const joinDate = new Date(employee.joinDate).toISOString().split('T')[0];

      setFormData({
        name: employee.name,
        email: employee.email,
        mobileNo: employee.mobileNo,
        joinDate: joinDate,
        salary: employee.salary
      });

      setCurrentProfilePic(employee.profilePic);
      setFetchLoading(false);
    } catch (error) {
      console.error("Error fetching employee:", error);
      setMessage("Failed to load employee data");
      setMessageType("error");
      setFetchLoading(false);
    }
  };

  const validateForm = () => {
    const newErrors = {};

    // Name validation
    if (!formData.name.trim()) {
      newErrors.name = "Name is required";
    } else if (formData.name.trim().length < 2) {
      newErrors.name = "Name must be at least 2 characters";
    }

    // Email validation
    if (!formData.email.trim()) {
      newErrors.email = "Email is required";
    } else if (!/\S+@\S+\.\S+/.test(formData.email)) {
      newErrors.email = "Please enter a valid email address";
    }

    // Mobile validation
    if (!formData.mobileNo.trim()) {
      newErrors.mobileNo = "Mobile number is required";
    } else if (!/^\d{10}$/.test(formData.mobileNo.replace(/\D/g, ''))) {
      newErrors.mobileNo = "Please enter a valid 10-digit mobile number";
    }

    // Join date validation
    if (!formData.joinDate) {
      newErrors.joinDate = "Join date is required";
    }

    // Salary validation
    if (!formData.salary || formData.salary <= 0) {
      newErrors.salary = "Please enter a valid salary";
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData({
      ...formData,
      [name]: value
    });

    // Clear error for this field when user starts typing
    if (errors[name]) {
      setErrors({
        ...errors,
        [name]: ""
      });
    }
  };

  const handleFileChange = (e) => {
    const file = e.target.files[0];
    if (file) {
      // Validate file type
      if (!file.type.startsWith('image/')) {
        setErrors({ ...errors, profilePic: "Please select a valid image file" });
        return;
      }
      // Validate file size (5MB max)
      if (file.size > 5 * 1024 * 1024) {
        setErrors({ ...errors, profilePic: "File size must be less than 5MB" });
        return;
      }
      setProfilePic(file);
      setErrors({ ...errors, profilePic: "" });
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    // Clear previous messages
    setMessage("");
    setMessageType("");

    if (!validateForm()) {
      return;
    }

    setLoading(true);

    try {
      const formDataToSend = new FormData();
      formDataToSend.append('name', formData.name);
      formDataToSend.append('email', formData.email);
      formDataToSend.append('mobileNo', formData.mobileNo);
      formDataToSend.append('joinDate', formData.joinDate);
      formDataToSend.append('salary', formData.salary);

      if (profilePic) {
        formDataToSend.append('profilePic', profilePic);
      }

      await API.put(`/employees/${id}`, formDataToSend, {
        headers: {
          'Content-Type': 'multipart/form-data'
        }
      });

      setMessage("Employee updated successfully!");
      setMessageType("success");

      // Redirect to employee list after success
      setTimeout(() => {
        navigate("/employees");
      }, 1500);

    } catch (error) {
      console.error("Error updating employee:", error);
      setMessage(error.response?.data?.message || "Failed to update employee");
      setMessageType("error");
    } finally {
      setLoading(false);
    }
  };

  const handleCancel = () => {
    navigate("/employees");
  };

  if (fetchLoading) {
    return (
      <div className="employee-form-container">
        <div className="loading">
          <div className="spinner"></div>
          <p>Loading employee data...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="employee-form-container">
      <div className="employee-form-header">
        <h1>Edit Employee</h1>
        <button className="cancel-btn" onClick={handleCancel}>
          Cancel
        </button>
      </div>

      {message && <p className={`message ${messageType}-message`}>{message}</p>}

      <form onSubmit={handleSubmit} className="employee-form">
        <div className="form-group">
          <label htmlFor="name">Full Name *</label>
          <input
            type="text"
            id="name"
            name="name"
            value={formData.name}
            onChange={handleChange}
            className={errors.name ? "error" : ""}
            placeholder="Enter employee full name"
          />
          {errors.name && <span className="field-error">{errors.name}</span>}
        </div>

        <div className="form-group">
          <label htmlFor="email">Email Address *</label>
          <input
            type="email"
            id="email"
            name="email"
            value={formData.email}
            onChange={handleChange}
            className={errors.email ? "error" : ""}
            placeholder="Enter email address"
          />
          {errors.email && <span className="field-error">{errors.email}</span>}
        </div>

        <div className="form-group">
          <label htmlFor="mobileNo">Mobile Number *</label>
          <input
            type="tel"
            id="mobileNo"
            name="mobileNo"
            value={formData.mobileNo}
            onChange={handleChange}
            className={errors.mobileNo ? "error" : ""}
            placeholder="Enter 10-digit mobile number"
          />
          {errors.mobileNo && <span className="field-error">{errors.mobileNo}</span>}
        </div>

        <div className="form-group">
          <label htmlFor="joinDate">Join Date *</label>
          <input
            type="date"
            id="joinDate"
            name="joinDate"
            value={formData.joinDate}
            onChange={handleChange}
            className={errors.joinDate ? "error" : ""}
          />
          {errors.joinDate && <span className="field-error">{errors.joinDate}</span>}
        </div>

        <div className="form-group">
          <label htmlFor="salary">Salary (₹) *</label>
          <input
            type="number"
            id="salary"
            name="salary"
            value={formData.salary}
            onChange={handleChange}
            className={errors.salary ? "error" : ""}
            placeholder="Enter salary amount"
            min="0"
            step="0.01"
          />
          {errors.salary && <span className="field-error">{errors.salary}</span>}
        </div>

        <div className="form-group">
          <label htmlFor="profilePic">Profile Picture</label>
          {currentProfilePic && (
            <div className="current-image">
              <img
                src={`http://localhost:8080${currentProfilePic}`}
                alt="Current profile"
                style={{ width: '100px', height: '100px', objectFit: 'cover', borderRadius: '50%' }}
              />
              <p>Current profile picture</p>
            </div>
          )}
          <input
            type="file"
            id="profilePic"
            accept="image/*"
            onChange={handleFileChange}
            className={errors.profilePic ? "error" : ""}
          />
          {errors.profilePic && <span className="field-error">{errors.profilePic}</span>}
          <small className="file-hint">Leave empty to keep current image. Supported formats: JPG, PNG, GIF. Max size: 5MB</small>
        </div>

        <div className="form-actions">
          <button type="button" className="cancel-btn" onClick={handleCancel}>
            Cancel
          </button>
          <button type="submit" className="submit-btn" disabled={loading}>
            {loading ? "Updating Employee..." : "Update Employee"}
          </button>
        </div>
      </form>
    </div>
  );
}

export default EditEmployee;