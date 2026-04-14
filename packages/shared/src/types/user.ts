export interface User {
  id: string;
  email: string;
  nickname: string;
  avatar?: string | null;
  coins: number;
  level: number;
  createdAt: string;
  lastLoginAt: string;
}
