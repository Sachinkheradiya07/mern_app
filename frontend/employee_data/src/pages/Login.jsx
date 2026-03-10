import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import API from "../services/api.js";
import "../login.css";

function Login() {

const [formData, setFormData] = useState({
email: "",
password: ""
});
const [message, setMessage] = useState("");
const [messageType, setMessageType] = useState("");
const [errors, setErrors] = useState({});
const navigate = useNavigate();

const validateForm = () => {
  const newErrors = {};

  if (!formData.email.trim()) {
    newErrors.email = "Email is required";
  } else if (!/\S+@\S+\.\S+/.test(formData.email)) {
    newErrors.email = "Please enter a valid email address";
  }

  if (!formData.password) {
    newErrors.password = "Password is required";
  }

  setErrors(newErrors);
  return Object.keys(newErrors).length === 0;
};

const handleChange = (e) => {
setFormData({
...formData,
[e.target.name]: e.target.value
});

if (errors[e.target.name]) {
  setErrors({
    ...errors,
    [e.target.name]: ""
  });
}
};

const handleSubmit = async (e) => {
e.preventDefault();

setMessage("");
setMessageType("");

if (!validateForm()) {
  return;
}

try {

const res = await API.post("/users/login", formData);

localStorage.setItem("token", res.data.token);

setMessage("Login Successful!");
setMessageType("success");

setErrors({});

setTimeout(() => {
  navigate("/employees");
}, 1000);

} catch (error) {

setMessage(error.response?.data?.message || "Login Failed");
setMessageType("error");

}

};

return (

<div className="login-container">

<div className="login-box">

<h2>Login</h2>

{message && <p className={`message ${messageType}-message`}>{message}</p>}

<form onSubmit={handleSubmit}>

<input
name="email"
placeholder="Email"
value={formData.email}
onChange={handleChange}
className={errors.email ? "error" : ""}
/>
{errors.email && <p className="field-error">{errors.email}</p>}

<input
name="password"
type="password"
placeholder="Password"
value={formData.password}
onChange={handleChange}
className={errors.password ? "error" : ""}
/>
{errors.password && <p className="field-error">{errors.password}</p>}

<button type="submit">Login</button>

</form>

<p>Don't have an account? <Link to="/register">Register</Link></p>

</div>

</div>

);

}

export default Login;