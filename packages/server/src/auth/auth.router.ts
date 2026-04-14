import { Router, Request, Response } from 'express';
import type { Router as RouterType } from 'express';
import { register, login, refreshAccessToken, getProfile } from './auth.service';
import { authMiddleware, AuthenticatedRequest } from '../middleware/auth';
import type { ApiResponse, AuthTokens, User } from '@everycat/shared';

const router: RouterType = Router();

// POST /api/auth/register
router.post('/register', async (req: Request, res: Response<ApiResponse<{ user: { id: string; email: string; nickname: string }; tokens: AuthTokens }>>) => {
  try {
    const { email, password, nickname } = req.body;

    if (!email || !password || !nickname) {
      res.status(400).json({ success: false, error: 'email, password, nickname are required' });
      return;
    }
    if (password.length < 6) {
      res.status(400).json({ success: false, error: 'Password must be at least 6 characters' });
      return;
    }
    if (nickname.length < 2 || nickname.length > 12) {
      res.status(400).json({ success: false, error: 'Nickname must be 2-12 characters' });
      return;
    }

    const result = await register(email, password, nickname);
    res.status(201).json({ success: true, data: result });
  } catch (err) {
    const message = err instanceof Error ? err.message : 'Unknown error';
    if (message === 'EMAIL_EXISTS') {
      res.status(409).json({ success: false, error: 'Email already registered' });
      return;
    }
    if (message === 'NICKNAME_EXISTS') {
      res.status(409).json({ success: false, error: 'Nickname already taken' });
      return;
    }
    res.status(500).json({ success: false, error: 'Internal server error' });
  }
});

// POST /api/auth/login
router.post('/login', async (req: Request, res: Response<ApiResponse<{ user: { id: string; email: string; nickname: string }; tokens: AuthTokens }>>) => {
  try {
    const { email, password } = req.body;

    if (!email || !password) {
      res.status(400).json({ success: false, error: 'email and password are required' });
      return;
    }

    const result = await login(email, password);
    res.json({ success: true, data: result });
  } catch (err) {
    const message = err instanceof Error ? err.message : 'Unknown error';
    if (message === 'INVALID_CREDENTIALS') {
      res.status(401).json({ success: false, error: 'Invalid email or password' });
      return;
    }
    res.status(500).json({ success: false, error: 'Internal server error' });
  }
});

// POST /api/auth/refresh
router.post('/refresh', async (req: Request, res: Response<ApiResponse<{ accessToken: string }>>) => {
  try {
    const { refreshToken } = req.body;

    if (!refreshToken) {
      res.status(400).json({ success: false, error: 'refreshToken is required' });
      return;
    }

    const result = refreshAccessToken(refreshToken);
    res.json({ success: true, data: result });
  } catch (err) {
    const message = err instanceof Error ? err.message : 'Unknown error';
    if (message === 'INVALID_REFRESH_TOKEN') {
      res.status(401).json({ success: false, error: 'Invalid or expired refresh token' });
      return;
    }
    res.status(500).json({ success: false, error: 'Internal server error' });
  }
});

// GET /api/auth/me
router.get('/me', authMiddleware, async (req: Request, res: Response<ApiResponse<User>>) => {
  try {
    const { userId } = req as AuthenticatedRequest;
    const user = await getProfile(userId);
    res.json({
      success: true,
      data: {
        ...user,
        createdAt: user.createdAt.toISOString(),
        lastLoginAt: user.lastLoginAt.toISOString(),
      },
    });
  } catch (err) {
    const message = err instanceof Error ? err.message : 'Unknown error';
    if (message === 'USER_NOT_FOUND') {
      res.status(404).json({ success: false, error: 'User not found' });
      return;
    }
    res.status(500).json({ success: false, error: 'Internal server error' });
  }
});

export default router;
