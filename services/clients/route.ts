import { Router } from 'express'
import { requireAuth } from '../auth/middlewares/requireAuth'
import {
  createClient,
  deleteClient,
  getAllClients,
  updateClient,
} from './controller'

const router = Router()

router.get('/get-all-clients', getAllClients)
router.post('/create-client', requireAuth, createClient)
router.delete('/delete-client/:id', requireAuth, deleteClient)
router.put('/update-client/:id', requireAuth, updateClient)

export default router
