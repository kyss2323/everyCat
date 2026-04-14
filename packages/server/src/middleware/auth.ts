import { Request, Response, NextFunction } from 'express';
import { verifyAccessToken } from '../auth/auth.service';
import type { ApiResponse } from '@everycat/shared';

export interface AuthenticatedRequest extends Request {
  userId: string;
  userEmail: string;
}

export function authMiddleware(req: Request, res: Response<ApiResponse>, next: NextFunction) {
  const header = req.headers.authorization;
  if (!header?.startsWith('Bearer ')) {
    res.status(401).json({ success: false, error: 'Missing or invalid authorization header' });
    return;
  }

  try {
    const token = header.slice(7);
    const payload = verifyAccessToken(token);
    (req as AuthenticatedRequest).userId = payload.id;
    (req as AuthenticatedRequest).userEmail = payload.email;
    next();
  } catch {
    res.status(401).json({ success: false, error: 'Invalid or expired token' });
  }
}
