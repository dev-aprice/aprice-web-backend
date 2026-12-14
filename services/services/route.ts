import { Router } from 'express'
import { requireAuth } from '../auth/middlewares/requireAuth'
import {
  createService,
  deleteServices,
  getAllServices,
  getServiceBySlug,
  updateService,
} from './controller'

const router = Router()

router.get('/get-services', getAllServices)
router.get('/get-services/:slug', getServiceBySlug)
router.post('/create', requireAuth, createService)
router.put('/update', requireAuth, updateService)
router.delete('/delete-services/:slug', requireAuth, deleteServices)

export default router
