import type { User } from '../domain/auth.types.js';

export interface AuthenticatedRequest {
  cookies?: { session?: string };
  user: User;
}
