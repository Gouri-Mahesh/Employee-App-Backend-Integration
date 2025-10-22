// Import necessary libraries
const express = require('express');
const mongoose = require('mongoose');
const bodyParser = require('body-parser');

// Initialize Express app
const app = express();

// Middleware to parse JSON request bodies
app.use(bodyParser.json());

// MongoDB Atlas connection URI (replace <password> with your actual password and <dbname> with your database name)
const dbURI = 'mongodb+srv://<username>:<password>@cluster0.mongodb.net/<dbname>?retryWrites=true&w=majority';

// Connect to MongoDB
mongoose.connect(dbURI, { useNewUrlParser: true, useUnifiedTopology: true })
    .then(() => console.log('MongoDB connected'))
    .catch(err => console.error('MongoDB connection error:', err));

// Define the employee schema
const employeeSchema = new mongoose.Schema({
    name: { type: String, required: true },
    position: { type: String, required: true },
    department: { type: String, required: true },
    salary: { type: Number, required: true }
});

// Create the Employee model
const Employee = mongoose.model('Employee', employeeSchema);

// Endpoint 1: Get all employees
app.get('/employees', async (req, res) => {
    try {
        const employees = await Employee.find();
        res.status(200).json(employees);
    } catch (err) {
        res.status(500).json({ message: 'Error retrieving employees' });
    }
});

// Endpoint 2: Get a single employee by ID
app.get('/employees/:id', async (req, res) => {
    const { id } = req.params;
    try {
        const employee = await Employee.findById(id);
        if (!employee) {
            return res.status(404).json({ message: 'Employee not found' });
        }
        res.status(200).json(employee);
    } catch (err) {
        res.status(500).json({ message: 'Error retrieving employee' });
    }
});

// Endpoint 3: Add a new employee
app.post('/employees', async (req, res) => {
    const { name, position, department, salary } = req.body;
    try {
        const newEmployee = new Employee({ name, position, department, salary });
        await newEmployee.save();
        res.status(201).json({ message: 'Employee added successfully', employee: newEmployee });
    } catch (err) {
        res.status(500).json({ message: 'Error adding employee' });
    }
});

// Endpoint 4: Update an employee's information
app.put('/employees/:id', async (req, res) => {
    const { id } = req.params;
    const { name, position, department, salary } = req.body;
    try {
        const updatedEmployee = await Employee.findByIdAndUpdate(id, { name, position, department, salary }, { new: true });
        if (!updatedEmployee) {
            return res.status(404).json({ message: 'Employee not found' });
        }
        res.status(200).json({ message: 'Employee updated successfully', employee: updatedEmployee });
    } catch (err) {
        res.status(500).json({ message: 'Error updating employee' });
    }
});

// Endpoint 5: Delete an employee
app.delete('/employees/:id', async (req, res) => {
    const { id } = req.params;
    try {
        const deletedEmployee = await Employee.findByIdAndDelete(id);
        if (!deletedEmployee) {
            return res.status(404).json({ message: 'Employee not found' });
        }
        res.status(200).json({ message: 'Employee deleted successfully' });
    } catch (err) {
        res.status(500).json({ message: 'Error deleting employee' });
    }
});

// Set the port number
const PORT = process.env.PORT || 5000;
app.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`);
});
