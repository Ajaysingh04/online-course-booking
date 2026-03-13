import express from 'express';
import * as BatchController from '../controller/batch.controller.js';

const router = express.Router();

router.post("/save", BatchController.save);
router.get("/fetch", BatchController.fetch);
router.get("/fetchrecord", BatchController.fetchrecord);
router.post("/update", BatchController.updateBatch);

export default router;