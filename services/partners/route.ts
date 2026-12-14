import { Router } from 'express'
import { requireAuth } from '../auth/middlewares/requireAuth'
import {
  createPartner,
  deletePartner,
  getAllPartners,
  updatePartner,
} from './controller'

const router = Router()

router.get('/get-partners', getAllPartners)
router.post('/create-partner', requireAuth, createPartner)
router.delete('/delete-partner/:partnerId', requireAuth, deletePartner)
router.patch('/update-partner/:partnerId', requireAuth, updatePartner)

export default router
