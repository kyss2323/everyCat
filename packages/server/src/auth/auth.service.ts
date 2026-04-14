import bcrypt from 'bcryptjs';
import jwt from 'jsonwebtoken';
import prisma from '../lib/prisma';
import type { AuthTokens, AuthUser } from '@everycat/shared';

const JWT_SECRET = process.env.JWT_SECRET || 'dev-secret-change-in-production';
const JWT_REFRESH_SECRET = process.env.JWT_REFRESH_SECRET || 'dev-refresh-secret-change-in-production';
const ACCESS_TOKEN_EXPIRES = '15m';
const REFRESH_TOKEN_EXPIRES = '7d';

function generateTokens(user: AuthUser): AuthTokens {
  const accessToken = jwt.sign(
    { id: user.id, email: user.email },
    JWT_SECRET,
    { expiresIn: ACCESS_TOKEN_EXPIRES },
  );
  const refreshToken = jwt.sign(
    { id: user.id },
    JWT_REFRESH_SECRET,
    { expiresIn: REFRESH_TOKEN_EXPIRES },
  );
  return { accessToken, refreshToken };
}

export async function register(email: string, password: string, nickname: string) {
  const existing = await prisma.user.findFirst({
    where: { OR: [{ email }, { nickname }] },
  });
  if (existing) {
    if (existing.email === email) throw new Error('EMAIL_EXISTS');
    throw new Error('NICKNAME_EXISTS');
  }

  const hashedPassword = await bcrypt.hash(password, 12);

  const user = await prisma.user.create({
    data: { email, password: hashedPassword, nickname },
  });

  // 기본 방 생성
  await prisma.room.create({ data: { userId: user.id } });

  const authUser: AuthUser = { id: user.id, email: user.email, nickname: user.nickname };
  return { user: authUser, tokens: generateTokens(authUser) };
}

export async function login(email: string, password: string) {
  const user = await prisma.user.findUnique({ where: { email } });
  if (!user || !user.password) throw new Error('INVALID_CREDENTIALS');

  const valid = await bcrypt.compare(password, user.password);
  if (!valid) throw new Error('INVALID_CREDENTIALS');

  // 마지막 로그인 시간 업데이트
  await prisma.user.update({
    where: { id: user.id },
    data: { lastLoginAt: new Date() },
  });

  const authUser: AuthUser = { id: user.id, email: user.email, nickname: user.nickname };
  return { user: authUser, tokens: generateTokens(authUser) };
}

export function refreshAccessToken(refreshToken: string) {
  try {
    const payload = jwt.verify(refreshToken, JWT_REFRESH_SECRET) as { id: string };
    const accessToken = jwt.sign(
      { id: payload.id },
      JWT_SECRET,
      { expiresIn: ACCESS_TOKEN_EXPIRES },
    );
    return { accessToken };
  } catch {
    throw new Error('INVALID_REFRESH_TOKEN');
  }
}

export function verifyAccessToken(token: string): { id: string; email: string } {
  return jwt.verify(token, JWT_SECRET) as { id: string; email: string };
}

export async function getProfile(userId: string) {
  const user = await prisma.user.findUnique({
    where: { id: userId },
    select: {
      id: true,
      email: true,
      nickname: true,
      avatar: true,
      coins: true,
      level: true,
      createdAt: true,
      lastLoginAt: true,
    },
  });
  if (!user) throw new Error('USER_NOT_FOUND');
  return user;
}
