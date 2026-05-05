import { Router } from 'express';
import {
getAppointments,
getAppointmentById,
createAppointment,
} from '../controllers/appointmentController.js';
const router = Router();
// GET /api/appointments → todas las citas
// GET /api/appointments?status=pending → citas filtradas
router.route('/')
.get(getAppointments)
.post(createAppointment);
router.get('/:id', getAppointmentById);
export default router;