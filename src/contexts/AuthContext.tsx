import { createContext, useContext, useState, ReactNode } from 'react';
import type { User, AuthContextType, UserRole, ROLE_PERMISSIONS, Permission } from '@/types/auth.types';
import { ROLE_PERMISSIONS as PERMISSIONS } from '@/types/auth.types';

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export const AuthProvider = ({ children }: { children: ReactNode }) => {
  const [user, setUser] = useState<User | null>(null);

  const login = async (email: string, password: string) => {
    // Simulate API call - replace with actual authentication
    let role: UserRole = 'volunteer';
    
    // Determine role from email
    if (email.includes('mp')) role = 'mp';
    else if (email.includes('manager')) role = 'office_manager';
    else if (email.includes('coordinator')) role = 'party_coordinator';
    else if (email.includes('auditor')) role = 'auditor';
    else if (email.includes('secretary') && !email.includes('joint')) role = 'secretary';
    else if (email.includes('joint')) role = 'joint_secretary';
    else if (email.includes('treasurer')) role = 'treasurer';
    else if (email.includes('ward')) role = 'ward_incharge';
    else if (email.includes('booth')) role = 'booth_agent';
    else if (email.includes('youth')) role = 'youth_wing_leader';
    else if (email.includes('women')) role = 'women_wing_leader';
    else if (email.includes('social')) role = 'social_media_head';
    else if (email.includes('staff')) role = 'staff_member';
    
    const mockUser: User = {
      id: '1',
      name: email.split('@')[0].replace('.', ' ').replace(/\b\w/g, l => l.toUpperCase()),
      email,
      role,
      department: role === 'staff_member' ? 'Complaints' : undefined,
      partyMemberId: role !== 'mp' && role !== 'office_manager' && role !== 'auditor' ? 'PM' + Math.floor(Math.random() * 1000) : undefined,
    };
    setUser(mockUser);
  };

  const logout = () => {
    setUser(null);
  };

  const hasPermission = (requiredRoles: UserRole[]): boolean => {
    if (!user) return false;
    return requiredRoles.includes(user.role);
  };

  const canCreate = (resource: string): boolean => {
    if (!user) return false;
    const permissions = PERMISSIONS[user.role];
    const resourcePerms = permissions[resource as keyof typeof permissions] as Permission[] | undefined;
    return resourcePerms?.includes('create') || false;
  };

  const canEdit = (resource: string, ownerId?: string): boolean => {
    if (!user) return false;
    const permissions = PERMISSIONS[user.role];
    const resourcePerms = permissions[resource as keyof typeof permissions] as Permission[] | undefined;
    
    // Can edit if has update permission
    if (resourcePerms?.includes('update')) {
      return true;
    }
    
    // Can edit own content if has read permission
    if (ownerId && ownerId === user.id && resourcePerms?.includes('read')) {
      return true;
    }
    
    return false;
  };

  const canDelete = (resource: string, ownerId?: string): boolean => {
    if (!user) return false;
    const permissions = PERMISSIONS[user.role];
    const resourcePerms = permissions[resource as keyof typeof permissions] as Permission[] | undefined;
    
    // Can delete if has delete permission
    if (resourcePerms?.includes('delete')) {
      return true;
    }
    
    // Can delete own content if role allows
    if (ownerId && ownerId === user.id && ['mp', 'secretary', 'party_coordinator'].includes(user.role)) {
      return true;
    }
    
    return false;
  };

  const canView = (resource: string): boolean => {
    if (!user) return false;
    const permissions = PERMISSIONS[user.role];
    const resourcePerms = permissions[resource as keyof typeof permissions] as Permission[] | undefined;
    return resourcePerms?.includes('read') || false;
  };

  return (
    <AuthContext.Provider
      value={{
        user,
        login,
        logout,
        isAuthenticated: !!user,
        hasPermission,
        canCreate,
        canEdit,
        canDelete,
        canView,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error('useAuth must be used within AuthProvider');
  }
  return context;
};
