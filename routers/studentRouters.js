const express = require('express');
const router = express.Router();

// STUDENT DATA 
let students = [
    { id: 1, name: "Murugan", dept: "CSE", age: 20 },
    { id: 2, name: "Bala", dept: "ECE", age: 22 },
    { id: 3, name: "Charan", dept: "IT", age: 21 },
    { id: 4, name: "Fizal", dept: "EEE", age: 24 },
    { id: 5, name: "Ezhil", dept: "MECH", age: 23 },
    { id: 6, name: "Farhan", dept: "CIVIL", age: 22 },
    { id: 7, name: "Gokul", dept: "CSE", age: 21 },
    { id: 8, name: "Hari", dept: "IT", age: 24 },
    { id: 9, name: "Imran", dept: "ECE", age: 23 },
    { id: 10, name: "Jeeva", dept: "EEE", age: 22 }
];



router.get('/', (req, res) => {
    res.json(students);
});



router.get('/:id', (req, res) => {
    const id = parseInt(req.params.id);
    const student = students.find(s => s.id === id);

    if (!student) {
        return res.status(404).json({ message: "Student not found" });
    }

    res.json(student);
});


// CREATE 
router.post('/', (req, res) => {
    const { name, dept, age } = req.body;

    if (!name || !dept || !age) {
        return res.status(400).json({ message: "All fields are required" });
    }

    const newStudent = {
        id: students.length + 1,
        name,
        dept,
        age
    };

    students.push(newStudent);

    res.status(201).json({
        message: "Student added successfully",
        student: newStudent
    });
});


// UPDATE 
router.put('/:id', (req, res) => {
    const id = parseInt(req.params.id);
    const { name, dept, age } = req.body;

    const student = students.find(s => s.id === id);

    if (!student) {
        return res.status(404).json({ message: "Student not found" });
    }

    if (name) student.name = name;
    if (dept) student.dept = dept;
    if (age) student.age = age;

    res.json({
        message: "Student updated successfully",
        student
    });
});


// DELETE 
router.delete('/:id', (req, res) => {
    const id = parseInt(req.params.id);

    const index = students.findIndex(s => s.id === id);

    if (index === -1) {
        return res.status(404).json({ message: "Student not found" });
    }

    const deletedStudent = students.splice(index, 1);

    res.json({
        message: "Student deleted successfully",
        student: deletedStudent[0]
    });
});


// EXPORT
module.exports = router;
