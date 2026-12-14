import { Router } from 'express'
import { requireAuth } from './middlewares/requireAuth'
import { create, login } from './controller'

const router = Router()

router.post('/login', login)
router.post('/create', requireAuth, create)

export default router
