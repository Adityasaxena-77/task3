import express from 'express';
import { createAlert, listAlerts, deleteAlert } from '../controllers/alertController';
const router = express.Router();

router.post('/', createAlert);
router.get('/', listAlerts);
router.delete('/:id', deleteAlert);

export default router;
