import mongoose from "mongoose";

const employeeSchema = new mongoose.Schema({
    id: {
        type: mongoose.Schema.Types.ObjectId,
        ref: "User",
        required: true
    },
    name: {
        type: String,
        required: true,
    },
    email: {
        type: String,
        required: true,
        match: [/^\w+([\.-]?\w+)*@\w+([\.-]?\w+)*(\.\w{2,3})+$/, 'Please enter a valid email']
    },
    mobileNo: {
        type: String,
        required: true,
        match: [/^[6-9]\d{9}$/, 'Please enter a valid Indian mobile number (10 digits starting with 6-9)']
    },
    joinDate: {
        type: Date,
        required: true,
        default: Date.now
    },
    profilePic: {
        type: String,
        required: false,
    },
    salary: {
        type: Number,
        required: true,
    }
});

const Employee = mongoose.model("Employee", employeeSchema);
export default Employee;