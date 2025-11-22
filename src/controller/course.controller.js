import { Course } from "../model/course.model.js";

export const createCourse = async (req, res) => {
  try {
    const course = await Course.create(req.body);
    res.status(201).json(course);
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
};

export const getAllCourses = async (req, res) => {
  try {
    const courses = await Course.find();
    res.json(courses);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

export const getCourseById = async (req, res) => {
  try {
    const course = await Course.findById(req.params.id);

    if (!course) {
      return res.status(404).json({ message: "Not found a course" });
    }

    res.json(course);
  } catch (error) {
    res.status(400).json({ message: "Incorrect Id or dont exists" });
  }
};

export const updateCourse = async (req, res) => {
  try {
    const updated = await Course.findByIdAndUpdate(
      req.params.id,
      req.body,
      { new: true } 
    );

    if (!updated) {
      return res.status(404).json({ message: "Not found a course" });
    }

    res.json(updated);
  } catch (error) {
    res.status(400).json({ message: "Error with update information" });
  }
};

export const deleteCourse = async (req, res) => {
  try {
    const deleted = await Course.findByIdAndDelete(req.params.id);

    if (!deleted) {
      return res.status(404).json({ message: "Not found a course" });
    }

    res.json({ message: "Course deleted" });
  } catch (error) {
    res.status(400).json({ message: "Error on delete" });
  }
};
