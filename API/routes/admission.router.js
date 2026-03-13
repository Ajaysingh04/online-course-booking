import express from 'express';
import * as AdmissionController from '../controller/admission.controller.js'; 

const router = express.Router();

router.post("/save",AdmissionController.save);

router.get("/fetch",AdmissionController.fetch);

export default router;