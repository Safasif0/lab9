const express = require("express");
const Course = require("../models/Course");

const router = express.Router();

/* CREATE a course */
router.post("/", async (req, res) => {
  try {
    const course = new Course(req.body);
    const savedCourse = await course.save();
    res.status(201).json(savedCourse);
  } catch (error) {
    res.status(400).json({ error: error.message });
  }
});

/* READ all courses */
router.get("/", async (req, res) => {
  const courses = await Course.find();
  res.json(courses);
});

/* READ one course by ID */
router.get("/:id", async (req, res) => {
  try {
    const course = await Course.findById(req.params.id);
    res.json(course);
  } catch {
    res.status(404).json({ message: "Course not found" });
  }
});

/* UPDATE course */
router.put("/:id", async (req, res) => {
  try {
    const updatedCourse = await Course.findByIdAndUpdate(
      req.params.id,
      req.body,
      { new: true }
    );
    res.json(updatedCourse);
  } catch {
    res.status(400).json({ message: "Update failed" });
  }
});

/* DELETE course */
router.delete("/:id", async (req, res) => {
  try {
    await Course.findByIdAndDelete(req.params.id);
    res.json({ message: "Course deleted" });
  } catch {
    res.status(404).json({ message: "Delete failed" });
  }
});

module.exports = router;
