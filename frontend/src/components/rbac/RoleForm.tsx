import React, { useState, useEffect } from 'react';
import type { Role, Permission } from '../../types';
import { PermissionActions, PermissionSubjects } from '../../types';
import { Button } from '../ui/button';
import { Input } from '../ui/input';
import { PermissionCheckbox } from './PermissionCheckbox';

interface RoleFormProps {
  initialRole?: Role;
  onSubmit: (role: Partial<Role>) => void;
  onCancel: () => void;
}

export function RoleForm({ initialRole, onSubmit, onCancel }: RoleFormProps) {
  const [role, setRole] = useState<Partial<Role>>({
    name: '',
    description: '',
    permissions: [],
    ...initialRole
  });

  const [errors, setErrors] = useState<Record<string, string>>({});

  // Helper function to check if a permission exists
  const hasPermission = (action: string, subject: string, contentType?: string) => {
    return role.permissions?.some(p => 
      p.action === action && 
      p.subject === subject && 
      (!contentType || (p.conditions?.content_type === contentType))
    ) || false;
  };

  // Toggle a permission
  const togglePermission = (action: string, subject: string, checked: boolean, contentType?: string) => {
    let updatedPermissions = [...(role.permissions || [])];
    
    if (checked) {
      // Add the permission if it doesn't exist
      if (!hasPermission(action, subject, contentType)) {
        const newPermission: Permission = {
          id: `${action}_${subject}${contentType ? `_${contentType}` : ''}_${Date.now()}`,
          action,
          subject,
          ...(contentType ? { conditions: { content_type: contentType } } : {})
        };
        updatedPermissions.push(newPermission);
      }
    } else {
      // Remove the permission if it exists
      updatedPermissions = updatedPermissions.filter(p => 
        !(p.action === action && 
          p.subject === subject && 
          (!contentType || (p.conditions?.content_type === contentType)))
      );
    }
    
    setRole(prev => ({
      ...prev,
      permissions: updatedPermissions
    }));
  };

  // Handle input changes
  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setRole(prev => ({
      ...prev,
      [name]: value
    }));
    
    // Clear error for this field if it exists
    if (errors[name]) {
      setErrors(prev => {
        const newErrors = { ...prev };
        delete newErrors[name];
        return newErrors;
      });
    }
  };

  // Validate form before submission
  const validateForm = (): boolean => {
    const newErrors: Record<string, string> = {};
    
    if (!role.name?.trim()) {
      newErrors.name = 'Name is required';
    }
    
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  // Handle form submission
  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!validateForm()) {
      return;
    }
    
    onSubmit(role);
  };

  // Group the permissions by subject for better UI organization
  const permissionGroups = [
    {
      title: 'Content Types',
      subject: PermissionSubjects.CONTENT_TYPE,
      actions: [PermissionActions.CREATE, PermissionActions.READ, PermissionActions.UPDATE, PermissionActions.DELETE]
    },
    {
      title: 'Content Entries',
      subject: PermissionSubjects.ENTRY,
      actions: [PermissionActions.CREATE, PermissionActions.READ, PermissionActions.UPDATE, PermissionActions.DELETE, PermissionActions.PUBLISH]
    },
    {
      title: 'Media Library',
      subject: PermissionSubjects.MEDIA,
      actions: [PermissionActions.CREATE, PermissionActions.READ, PermissionActions.UPDATE, PermissionActions.DELETE]
    },
    {
      title: 'Users',
      subject: PermissionSubjects.USER,
      actions: [PermissionActions.CREATE, PermissionActions.READ, PermissionActions.UPDATE, PermissionActions.DELETE]
    },
    {
      title: 'Roles',
      subject: PermissionSubjects.ROLE,
      actions: [PermissionActions.CREATE, PermissionActions.READ, PermissionActions.UPDATE, PermissionActions.DELETE]
    },
    {
      title: 'API',
      subject: PermissionSubjects.API,
      actions: [PermissionActions.READ, PermissionActions.CONFIGURE]
    },
    {
      title: 'Settings',
      subject: PermissionSubjects.SETTINGS,
      actions: [PermissionActions.READ, PermissionActions.CONFIGURE]
    }
  ];

  return (
    <form onSubmit={handleSubmit} className="space-y-6">
      <div className="space-y-4">
        <div>
          <label htmlFor="name" className="block text-sm font-medium mb-1">
            Role Name <span className="text-red-500">*</span>
          </label>
          <Input
            id="name"
            name="name"
            value={role.name || ''}
            onChange={handleInputChange}
            className={errors.name ? 'border-red-500' : ''}
          />
          {errors.name && <p className="text-red-500 text-sm mt-1">{errors.name}</p>}
        </div>
        
        <div>
          <label htmlFor="description" className="block text-sm font-medium mb-1">
            Description
          </label>
          <textarea
            id="description"
            name="description"
            value={role.description || ''}
            onChange={handleInputChange}
            className="w-full p-2 border rounded-md"
            rows={3}
          />
        </div>
        
        <div className="mt-6">
          <h3 className="text-lg font-medium mb-4">Permissions</h3>
          
          <div className="space-y-6">
            {permissionGroups.map(group => (
              <div key={group.subject} className="bg-gray-50 p-4 rounded-md border">
                <h4 className="font-medium mb-3">{group.title}</h4>
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                  {group.actions.map(action => (
                    <PermissionCheckbox
                      key={`${action}-${group.subject}`}
                      action={action}
                      subject={group.subject}
                      isChecked={hasPermission(action, group.subject)}
                      onChange={(checked) => togglePermission(action, group.subject, checked)}
                    />
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
      
      <div className="flex justify-end space-x-3 pt-4 border-t">
        <Button type="button" variant="outline" onClick={onCancel}>
          Cancel
        </Button>
        <Button type="submit">
          {initialRole ? 'Update Role' : 'Create Role'}
        </Button>
      </div>
    </form>
  );
}
