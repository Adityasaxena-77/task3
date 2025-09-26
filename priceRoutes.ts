import express from 'express';
import { getPricesHandler } from '../controllers/priceController';
const router = express.Router();
router.get('/', getPricesHandler);
export default router;
