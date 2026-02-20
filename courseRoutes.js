const express = require("express");
const { body, validationResult } = require("express-validator");

const router = express.Router();

// In-memory course list
let courses = [];
let idCounter = 1;

/* ================================
   GET All Courses
================================ */
router.get("/", (req, res) => {
  res.json(courses);
});

/* ================================
   POST Create Course (with validation)
================================ */
router.post(
  "/",
  [
    body("name").notEmpty().withMessage("Course name is required"),
    body("duration").notEmpty().withMessage("Course duration is required")
  ],
  (req, res) => {
    const errors = validationResult(req);

    if (!errors.isEmpty()) {
      return res.status(400).json({ error: errors.array()[0].msg });
    }

    const { name, duration } = req.body;

    const newCourse = {
      id: idCounter++,
      name,
      duration
    };

    courses.push(newCourse);
    res.status(201).json(newCourse);
  }
);

/* ================================
   PUT Update Course
================================ */
router.put("/:id", (req, res) => {
  const id = parseInt(req.params.id);

  const course = courses.find(c => c.id === id);

  if (!course) {
    return res.status(404).json({ error: "Course not found" });
  }

  course.name = req.body.name || course.name;
  course.duration = req.body.duration || course.duration;

  res.json(course);
});

/* ================================
   DELETE Course
================================ */
router.delete("/:id", (req, res) => {
  const id = parseInt(req.params.id);

  const index = courses.findIndex(c => c.id === id);

  if (index === -1) {
    return res.status(404).json({ error: "Course not found" });
  }

  courses.splice(index, 1);

  res.json({ message: "Course deleted successfully" });
});

module.exports = router;
