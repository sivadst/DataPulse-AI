import { Router } from 'express'

const router = Router()

// Mock users database
const users = [
    {
        id: 'user-1',
        email: 'demo@datapulse.ai',
        name: 'Demo User',
        role: 'admin',
        avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=demo',
    }
]

router.post('/login', (req, res) => {
    const { email } = req.body

    const user = users.find(u => u.email === email) || users[0]

    const token = Buffer.from(JSON.stringify({
        userId: user.id,
        email: user.email,
        exp: Date.now() + 7 * 24 * 60 * 60 * 1000,
    })).toString('base64')

    res.json({
        success: true,
        data: { token, user },
        error: null,
    })
})

router.post('/register', (req, res) => {
    const { email, name } = req.body

    const newUser = {
        id: `user-${Date.now()}`,
        email,
        name,
        role: 'editor',
        avatar: `https://api.dicebear.com/7.x/avataaars/svg?seed=${email}`,
    }

    res.json({
        success: true,
        data: { user: newUser, token: 'mock-token' },
        error: null,
    })
})

router.get('/me', (req, res) => {
    const authHeader = req.headers.authorization

    if (!authHeader) {
        return res.status(401).json({
            success: false,
            data: null,
            error: 'No token provided',
        })
    }

    res.json({
        success: true,
        data: users[0],
        error: null,
    })
})

export default router