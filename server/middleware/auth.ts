import type { Request, Response, NextFunction } from 'express'

export function authMiddleware(req: Request, res: Response, next: NextFunction) {
    const authHeader = req.headers.authorization

    if (!authHeader) {
        return res.status(401).json({
            success: false,
            data: null,
            error: 'Authorization header required',
        })
    }

    // In production, verify JWT here
    // For demo, accept any token
    next()
}

export function optionalAuth(req: Request, _res: Response, next: NextFunction) {
    // Attach user if token exists, but don't require it
    next()
}