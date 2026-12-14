import { Router } from 'express'
import { requireAuth } from '../auth/middlewares/requireAuth'
import { createCategory, getAllCategories } from './controller'

const router = Router()

router.post('/create-category', requireAuth, createCategory)
router.get('/get-all-categories', getAllCategories)

export default router
