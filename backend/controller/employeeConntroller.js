import Employee from "../model/employeeModel.js";

const parseDate = (dateStr) => {
  if (!dateStr) return null;
  const [day, month, year] = dateStr.split('/');
  return new Date(`${year}-${month}-${day}`);
};

export const createEmployee = async (req, res) => {
  try {
    const { name, email, mobileNo, joinDate, salary } = req.body;
    const userId = req.user._id;
    const profilePic = req.file ? `/uploads/${req.file.filename}` : null;
    
    if (!name || !email || !mobileNo || !joinDate || !salary) {
      return res.status(400).json({ message: "Please fill all the fields" });
    }
     const employeeExists = await Employee.findOne({ email });
    if (employeeExists) {
      return res.status(400).json({ message: "employee already exists" });
    }
    
    const parsedJoinDate = parseDate(joinDate);
    if (!parsedJoinDate || isNaN(parsedJoinDate)) {
      return res.status(400).json({ message: "Invalid date format. Use dd/mm/yyyy" });
    }
    
    const employee = await Employee.create({
      id: userId,
      name,
      email,
      mobileNo,
      joinDate: parsedJoinDate,
      profilePic,
      salary
    });
    
    res.status(201).json(employee);
  } catch (error) {
    console.error("Error creating employee:", error);
    res.status(500).json({ message: error.message || "Server error" });
  }
};

export const getEmployees = async (req, res) => {
  try {
    const userId = req.user._id;
    const employees = await Employee.find({ id: userId });
    res.status(200).json(employees);
  } catch (error) {
    console.error("Error fetching employees:", error);
    res.status(500).json({ message: error.message || "Server error" });
  }
};

export const getEmployee = async (req, res) => {
  try {
    const { id } = req.params;
    const userId = req.user._id;
    
    const employee = await Employee.findOne({ _id: id, id: userId });
    if (!employee) {
      return res.status(404).json({ message: "Employee not found" });
    }
    
    res.status(200).json(employee);
  } catch (error) {
    console.error("Error fetching employee:", error);
    res.status(500).json({ message: error.message || "Server error" });
  }
};

export const updateEmployee = async (req, res) => {
  try {
    const { id } = req.params;
    const { name, email, mobileNo, joinDate, profilePic, salary } = req.body;
    const userId = req.user._id;
    
    if (email) {
      const employeeExists = await Employee.findOne({ email, _id: { $ne: id } });
      if (employeeExists) {
        return res.status(400).json({ message: "Email already exists for another employee" });
      }
    }
    
    const updateData = { name, email, mobileNo, profilePic, salary };
    if (joinDate) {
      const parsedJoinDate = parseDate(joinDate);
      if (!parsedJoinDate || isNaN(parsedJoinDate)) {
        return res.status(400).json({ message: "Invalid date format. Use dd/mm/yyyy" });
      }
      updateData.joinDate = parsedJoinDate;
    }
    
    const employee = await Employee.findOneAndUpdate(
      { _id: id, id: userId },
      updateData,
      { new: true }
    );
    
    if (!employee) {
      return res.status(404).json({ message: "Employee not found" });
    }
    
    res.status(200).json(employee);
  } catch (error) {
    console.error("Error updating employee:", error);
    res.status(500).json({ message: error.message || "Server error" });
  }
};

export const deleteEmployee = async (req, res) => {
  try {
    const { id } = req.params;
    const userId = req.user._id;
    
    const employee = await Employee.findOneAndDelete({ _id: id, id: userId });
    
    if (!employee) {
      return res.status(404).json({ message: "Employee not found" });
    }
    
    res.status(200).json({ message: "Employee deleted successfully" });
  } catch (error) {
    console.error("Error deleting employee:", error);
    res.status(500).json({ message: error.message || "Server error" });
  }
};