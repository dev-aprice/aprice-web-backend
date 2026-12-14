import { NextFunction, Request, Response } from 'express'
import jwt from 'jsonwebtoken'

/**
 * Exige un token válido (el que entrega /auth/login) en la cabecera
 * "Authorization: Bearer <token>". Protege todas las rutas que crean,
 * modifican o borran datos, para que solo el panel con sesión iniciada pueda usarlas.
 */
export const requireAuth = (req: Request, res: Response, next: NextFunction) => {
  const header = req.headers.authorization || ''
  const token = header.startsWith('Bearer ') ? header.slice(7) : ''

  if (!token) {
    return res.status(401).json({ success: false, msg: 'Debes iniciar sesión' })
  }

  try {
    jwt.verify(token, process.env.SECRETKEYTOKEN as string)
    return next()
  } catch (error) {
    return res.status(401).json({ success: false, msg: 'Sesión inválida o expirada' })
  }
}
