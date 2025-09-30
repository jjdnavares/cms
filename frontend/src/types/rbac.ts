// Define types for Role-Based Access Control

export interface Role {
  id: string;
  name: string;
  description?: string;
  permissions: Permission[];
  isDefault?: boolean;
  createdAt: string;
  updatedAt: string;
}

export interface Permission {
  id: string;
  action: string;        // 'create', 'read', 'update', 'delete', 'publish'
  subject: string;       // 'content-type', 'entry', 'media', 'user', 'role', 'api'
  conditions?: Record<string, any>; // Additional conditions (e.g., { 'content_type': 'article' })
  properties?: string[]; // Specific fields/properties the permission applies to
}

export interface User {
  id: string;
  username: string;
  email: string;
  roles: Role[];
  isActive: boolean;
  createdAt: string;
  updatedAt: string;
}

// Pre-defined actions and subjects for consistent permission creation
export const PermissionActions = {
  CREATE: 'create',
  READ: 'read',
  UPDATE: 'update',
  DELETE: 'delete',
  PUBLISH: 'publish',
  MANAGE: 'manage',
  CONFIGURE: 'configure'
} as const;

export const PermissionSubjects = {
  CONTENT_TYPE: 'content-type',
  ENTRY: 'entry',
  MEDIA: 'media',
  USER: 'user',
  ROLE: 'role',
  API: 'api',
  SETTINGS: 'settings'
} as const;

export type PermissionAction = typeof PermissionActions[keyof typeof PermissionActions];
export type PermissionSubject = typeof PermissionSubjects[keyof typeof PermissionSubjects];
