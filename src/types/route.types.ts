import type { UserRole } from '@/types/auth.types';

export interface ProtectedRouteProps {
  allowedRoles: UserRole[];
  children: React.ReactNode;
}
