export interface User {
  id: string;
  email: string;
  nickname: string;
  avatar?: string;
  coins: number;
  level: number;
  createdAt: string;
  lastLoginAt: string;
}
