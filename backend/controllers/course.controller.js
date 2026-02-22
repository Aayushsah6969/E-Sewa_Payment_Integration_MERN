const Course = require("../models/course.model");

// Insert a new course
const insertCourse = async (req, res) => {
  try {
    const { name, price, imageUrl } = req.body;

    // Validate required fields
    if (!name || !price || !imageUrl) {
      return res.status(400).json({
        success: false,
        message: "Please provide name, price, and imageUrl",
      });
    }

    const course = await Course.create({
      name,
      price,
      purchased: 0,
      imageUrl,
    });

    res.status(201).json({
      success: true,
      message: "Course created successfully",
      data: course,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: "Error creating course",
      error: error.message,
    });
  }
};

// Fetch all courses
const getAllCourses = async (req, res) => {
  try {
    const courses = await Course.find({});

    res.status(200).json({
      success: true,
      count: courses.length,
      data: courses,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: "Error fetching courses",
      error: error.message,
    });
  }
};

module.exports = {
  insertCourse,
  getAllCourses,
};
