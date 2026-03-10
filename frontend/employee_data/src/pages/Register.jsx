import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import API from "../services/api";
import "../user.css";

function Register() {

const [formData, setFormData] = useState({
name: "",
email: "",
password: ""
});

const [message, setMessage] = useState("");
const [messageType, setMessageType] = useState("");
const [errors, setErrors] = useState({});
const navigate = useNavigate();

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

  // Password validation
  if (!formData.password) {
    newErrors.password = "Password is required";
  } else if (formData.password.length < 6) {
    newErrors.password = "Password must be at least 6 characters";
  } else if (!/(?=.*[a-z])(?=.*[A-Z])(?=.*\d)/.test(formData.password)) {
    newErrors.password = "Password must contain at least one uppercase letter, one lowercase letter, and one number";
  }

  setErrors(newErrors);
  return Object.keys(newErrors).length === 0;
}; // "success" or "error"

const handleChange = (e) => {
setFormData({
...formData,
[e.target.name]: e.target.value
});

// Clear error for this field when user starts typing
if (errors[e.target.name]) {
  setErrors({
    ...errors,
    [e.target.name]: ""
  });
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

try {

await API.post("/users/register", formData);

setMessage("User Registered Successfully! Redirecting to login...");
setMessageType("success");

setFormData({
name: "",
email: "",
password: ""
});

setErrors({});

// Redirect to login page after successful registration
setTimeout(() => {
  navigate("/");
}, 1500);

} catch (error) {

setMessage(error.response?.data?.message || "Registration Failed");
setMessageType("error");

}

};

return (

<div className="register-container">

<div className="register-box">

<h2>Register</h2>

{message && <p className={`message ${messageType}-message`}>{message}</p>}

<form onSubmit={handleSubmit}>

<input
type="text"
name="name"
placeholder="Enter Name"
value={formData.name}
onChange={handleChange}
className={errors.name ? "error" : ""}
/>
{errors.name && <p className="field-error">{errors.name}</p>}

<input
type="email"
name="email"
placeholder="Enter Email"
value={formData.email}
onChange={handleChange}
className={errors.email ? "error" : ""}
/>
{errors.email && <p className="field-error">{errors.email}</p>}

<input
type="password"
name="password"
placeholder="Enter Password"
value={formData.password}
onChange={handleChange}
className={errors.password ? "error" : ""}
/>
{errors.password && <p className="field-error">{errors.password}</p>}

<button type="submit">Register</button>

</form>

<p>Already have an account? <Link to="/">Login</Link></p>

</div>

</div>

);

}

export default Register;