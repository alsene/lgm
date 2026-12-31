import type { Role } from '../lib/permissions';

export interface UserRole {
  id: string;
  user_id: string;
  role: Role;
}

