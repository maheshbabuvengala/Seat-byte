import express from 'express';
import { requireAuth, requireRole } from '../middleware/auth.js';
import { getDashboardStats } from '../controllers/theatreadmin.controller.js';

const router = express.Router();

router.use(requireAuth);
router.use(requireRole(['THEATRE_ADMIN', 'SUPER_ADMIN']));

router.get('/dashboard/stats', getDashboardStats);

export default router;
