import express from 'express';
import { requireAuth, requireRole } from '../middleware/auth.js';
import {
  createTheatre,
  getAllTheatres,
  updateTheatreStatus,
  updateTheatre,
  deleteTheatre,
  createTheatreAdmin,
  getAllUsers,
  createPlan
} from '../controllers/superadmin.controller.js';

const router = express.Router();

// All routes in this router require SUPER_ADMIN role
router.use(requireAuth);
router.use(requireRole(['SUPER_ADMIN']));

// Theatre Management
router.post('/theatres', createTheatre);
router.get('/theatres', getAllTheatres);
router.patch('/theatres/:id/status', updateTheatreStatus);
router.put('/theatres/:id', updateTheatre);
router.delete('/theatres/:id', deleteTheatre);

// User Management
router.post('/users/theatre-admin', createTheatreAdmin);
router.get('/users', getAllUsers);

// SaaS Plan Management
router.post('/plans', createPlan);

export default router;
