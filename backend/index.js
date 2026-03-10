import express from 'express';
import dotenv from 'dotenv';
import mongoose from 'mongoose'; 
import cors from 'cors';
import userRoutes from './route/userRoute.js';
import employeeRoutes from './route/employeeRoute.js';
dotenv.config();   
const app = express();
const PORT = process.env.PORT || 8080;

app.use(cors());

const dbUrl = 'mongodb://127.0.0.1:27017/mern_database';
main()
    .then(() => {
    console.log('Connected to MongoDB');
}).catch((err) => {
    console.error('Error connecting to MongoDB:', err);
});
app.use(express.json());
app.use('/api/users', userRoutes);
app.use('/api/employees', employeeRoutes);

async function main() {
    await mongoose.connect(dbUrl, {
    });
}
app.listen(PORT, () => {
    console.log(`Server is running on port ${PORT}`);
});