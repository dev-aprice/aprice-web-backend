import { Router } from 'express'
import { requireAuth } from '../auth/middlewares/requireAuth'
import {
  createEmployee,
  deleteEmployee,
  getAllEmployees,
  getEmployeeByID,
  updateEmployee,
} from './controller'

const router = Router()

router.get('/get-employee', getAllEmployees)
router.get('/get-employee/:employeeId', getEmployeeByID)
router.patch('/update-employee/:employeeId', requireAuth, updateEmployee)
router.post('/create-employee', requireAuth, createEmployee)
router.delete('/delete-employee/:employeeId', requireAuth, deleteEmployee)

export default router
