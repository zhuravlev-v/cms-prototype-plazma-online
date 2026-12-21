export interface User {
  id: number;
  name: string;
  email: string;
  inn: string;
  kpp: string;
  address?: string;
}

export interface StoredUser extends User {
  passwordHash: string;
  passwordSalt: string;
}

export interface Session {
  userId: number;
  expiresAt: number;
}
