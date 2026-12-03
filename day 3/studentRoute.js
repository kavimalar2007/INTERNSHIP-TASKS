import express from 'express';

const router = express.Router();

let students = [
    { id: 1, name: "Kavi", email: "kavi@gmail.com" },
    { id: 2, name: "kas", email: "kas@gmail.com" },
    { id: 3, name: "janani", email: "janani@gmail.com" }
];

// GET - Display all students
router.get('/', (req, res) => {
    res.json(students);
});

// GET - Display student by ID
router.get('/:id', (req, res) => {
    const id = Number(req.params.id);

    const student = students.find(s => s.id === id);

    if (!student) {
        return res.status(404).json({ message: "Student not found" });
    }

    res.json(student);
});

// POST - Add a new student
router.post('/', (req, res) => {
    const { name, email } = req.body || {};

    if (!name || !email) {
        return res.status(400).json({ message: "Please provide name and email" });
    }

    const newStudent = {
        id: students.length > 0
            ? Math.max(...students.map(s => s.id)) + 1
            : 1,
        name,
        email
    };

    students.push(newStudent);

    res.status(201).json({
        message: "Student added successfully",
        student: newStudent
    });
});

// PUT - Update student
router.put('/:id', (req, res) => {
    const id = Number(req.params.id);

    const student = students.find(s => s.id === id);

    if (!student) {
        return res.status(404).json({ message: "Student not found" });
    }

    const { name, email } = req.body || {};

    if (name !== undefined) student.name = name;
    if (email !== undefined) student.email = email;

    res.json({
        message: "Student updated successfully",
        student
    });
});

// DELETE - Delete student
router.delete('/:id', (req, res) => {
    const id = Number(req.params.id);

    const student = students.find(s => s.id === id);

    if (!student) {
        return res.status(404).json({ message: "Student not found" });
    }

    students = students.filter(s => s.id !== id);

    res.json({
        message: "Student deleted successfully"
    });
});

export default router;