import express from 'express';
import { getallNotes } from '../controllers/notesController.js';
const router = express.Router();


router.get("/", getallNotes)
export default router;