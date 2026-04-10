import express from 'express';
import cors from 'cors';
import { PrismaClient } from '@prisma/client';

const prisma = new PrismaClient();
const app = express();
const PORT = process.env.PORT || 3000;

app.use(cors());
app.use(express.json());

// Students endpoints
app.get('/api/students', async (req, res) => {
  try {
    const students = await prisma.student.findMany({
      include: { enrollments: { include: { course: true } } }
    });
    res.json(students);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

app.post('/api/students', async (req, res) => {
  try {
    const { studentId, firstName, lastName, email, phone, major, year } = req.body;
    const student = await prisma.student.create({
      data: { studentId, firstName, lastName, email, phone, major, year: parseInt(year) || 1 }
    });
    res.status(201).json(student);
  } catch (error) {
    res.status(400).json({ error: error.message });
  }
});

app.get('/api/students/:id', async (req, res) => {
  try {
    const student = await prisma.student.findUnique({
      where: { id: req.params.id },
      include: { enrollments: { include: { course: true } } }
    });
    if (!student) return res.status(404).json({ error: 'Student not found' });
    res.json(student);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

app.put('/api/students/:id', async (req, res) => {
  try {
    const { firstName, lastName, email, phone, major, year, gpa } = req.body;
    const student = await prisma.student.update({
      where: { id: req.params.id },
      data: { firstName, lastName, email, phone, major, year: parseInt(year), gpa: parseFloat(gpa) }
    });
    res.json(student);
  } catch (error) {
    res.status(400).json({ error: error.message });
  }
});

app.delete('/api/students/:id', async (req, res) => {
  try {
    await prisma.student.delete({ where: { id: req.params.id } });
    res.status(204).send();
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// Professors endpoints
app.get('/api/professors', async (req, res) => {
  try {
    const professors = await prisma.professor.findMany({
      include: { courses: true }
    });
    res.json(professors);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

app.post('/api/professors', async (req, res) => {
  try {
    const { professorId, firstName, lastName, email, department, title } = req.body;
    const professor = await prisma.professor.create({
      data: { professorId, firstName, lastName, email, department, title }
    });
    res.status(201).json(professor);
  } catch (error) {
    res.status(400).json({ error: error.message });
  }
});

// Courses endpoints
app.get('/api/courses', async (req, res) => {
  try {
    const courses = await prisma.course.findMany({
      include: { professor: true, enrollments: { include: { student: true } } }
    });
    res.json(courses);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

app.post('/api/courses', async (req, res) => {
  try {
    const { courseCode, name, description, credits, semester, year, professorId } = req.body;
    const course = await prisma.course.create({
      data: { 
        courseCode, 
        name, 
        description, 
        credits: parseInt(credits) || 3, 
        semester, 
        year: parseInt(year),
        professorId 
      }
    });
    res.status(201).json(course);
  } catch (error) {
    res.status(400).json({ error: error.message });
  }
});

// Enrollment endpoint
app.post('/api/enrollments', async (req, res) => {
  try {
    const { studentId, courseId } = req.body;
    const enrollment = await prisma.enrollment.create({
      data: { studentId, courseId }
    });
    res.status(201).json(enrollment);
  } catch (error) {
    res.status(400).json({ error: error.message });
  }
});

app.listen(PORT, () => {
  console.log(`🎓 University Management API running on http://localhost:${PORT}`);
});

process.on('SIGINT', async () => {
  await prisma.$disconnect();
  process.exit(0);
});
