export type UserRole = 'AUTHOR' | 'READER' | 'ADMIN';

export interface User {
  id: string;
  email: string;
  name: string;
  role: UserRole;
  createdAt: Date;
  updatedAt: Date;
}

export interface RegisterDto {
  name: string;
  email: string;
  password: string;
  role: Extract<UserRole, 'AUTHOR' | 'READER'>; // only these two can self-register
}

export interface LoginDto {
  email: string;
  password: string;
}

export interface AuthResponse {
  token: string;
  user: Omit<User, 'createdAt' | 'updatedAt'>;
}