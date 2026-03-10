import express from "express";
import { createEmployee, getEmployees, getEmployee, updateEmployee, deleteEmployee } from "../controller/employeeConntroller.js";
import upload from "../utils/multer.js";
import { protect } from "../middleware/authMiddleware.js";

const router = express.Router();


router.post("/", protect, upload.single("profilePic"), createEmployee);
router.get("/", protect, getEmployees);
router.get("/:id", protect, getEmployee);
router.put("/:id", protect, upload.single("profilePic"), updateEmployee);
router.delete("/:id", protect, deleteEmployee);

export default router;