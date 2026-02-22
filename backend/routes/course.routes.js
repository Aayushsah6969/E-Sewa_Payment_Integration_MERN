const express = require("express");
const { insertCourse, getAllCourses } = require("../controllers/course.controller");

const router = express.Router();

// POST /api/courses - Insert a new course
router.post("/", insertCourse);

// GET /api/courses - Get all courses
router.get("/", getAllCourses);

module.exports = router;
