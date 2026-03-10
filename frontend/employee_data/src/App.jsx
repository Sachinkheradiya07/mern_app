import { BrowserRouter, Routes, Route } from "react-router-dom";
import Login from "./pages/Login";
import Register from "./pages/Register";
import EmployeeList from "./pages/EmployeeList";
import AddEmployee from "./pages/AddEmployee";
import EditEmployee from "./pages/EditEmployee";

function App() {

return (

<BrowserRouter>

<Routes>

<Route path="/" element={<Login />} />

<Route path="/register" element={<Register />} />

<Route path="/employees" element={<EmployeeList />} />

<Route path="/add-employee" element={<AddEmployee />} />

<Route path="/edit-employee/:id" element={<EditEmployee />} />

</Routes>

</BrowserRouter>

);

}

export default App;