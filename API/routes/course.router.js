import express from 'express';
import * as CourseController from '../controller/course.controller.js'; 

const router = express.Router();

router.post("/save",CourseController.save);

router.get("/fetch",CourseController.fetch);

router.patch("/update",CourseController.updateCourse);

export default router;