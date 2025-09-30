import React, { useState, useEffect } from 'react';
import { useNavigate, useParams } from '@tanstack/react-router';
import { ArrowLeft } from 'lucide-react';
import { Button } from '../../components/ui/button';
import { RoleForm } from '../../components/rbac/RoleForm';
import type { Role } from '../../types';

export function RoleFormPage() {
  const navigate = useNavigate();
  const { roleId } = useParams({ from: '/settings/roles/$roleId' });
  const isNew = roleId === 'new';
  
  const [role, setRole] = useState<Role | undefined>(undefined);
  const [loading, setLoading] = useState(!isNew);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    // If we're creating a new role, we don't need to fetch anything
    if (isNew) return;

    // In a real application, this would be an API call
    setLoading(true);
    
    // Mock data for demonstration
    setTimeout(() => {
      if (roleId === '1') {
        setRole({
          id: '1',
          name: 'Administrator',
          description: 'Full access to all resources',
          permissions: [
            {
              id: 'admin-all',
              action: 'manage',
              subject: 'settings'
            }
          ],
          isDefault: false,
          createdAt: '2025-09-10T12:00:00Z',
          updatedAt: '2025-09-10T12:00:00Z'
        });
      } else if (roleId === '2') {
        setRole({
          id: '2',
          name: 'Editor',
          description: 'Can manage and publish content',
          permissions: [
            {
              id: 'editor-read',
              action: 'read',
              subject: 'entry'
            },
            {
              id: 'editor-update',
              action: 'update',
              subject: 'entry'
            },
            {
              id: 'editor-publish',
              action: 'publish',
              subject: 'entry'
            }
          ],
          isDefault: false,
          createdAt: '2025-09-10T12:00:00Z',
          updatedAt: '2025-09-10T12:00:00Z'
        });
      } else {
        setError('Role not found');
      }
      setLoading(false);
    }, 800);
  }, [roleId, isNew]);

  const handleSubmit = (updatedRole: Partial<Role>) => {
    // In a real application, this would be an API call to save the role
    console.log('Saving role:', updatedRole);
    
    // Mock successful save
    setTimeout(() => {
      navigate({ to: '/settings/roles' });
    }, 500);
  };

  if (loading) {
    return (
      <div className="container mx-auto p-6 flex items-center justify-center h-64">
        <div className="text-center">
          <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-blue-700 mx-auto"></div>
          <p className="mt-2">Loading role...</p>
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="container mx-auto p-6">
        <div className="bg-red-100 border border-red-400 text-red-700 px-4 py-3 rounded">
          <p>Error: {error}</p>
          <Button 
            onClick={() => navigate({ to: '/settings/roles' })}
            className="mt-2"
          >
            Back to Roles
          </Button>
        </div>
      </div>
    );
  }

  return (
    <div className="container mx-auto p-6">
      <div className="mb-6">
        <Button 
          variant="ghost" 
          onClick={() => navigate({ to: '/settings/roles' })}
          className="mb-2"
        >
          <ArrowLeft size={16} className="mr-2" />
          Back to Roles
        </Button>
        <h1 className="text-2xl font-bold">
          {isNew ? 'Create Role' : 'Edit Role'}
        </h1>
      </div>

      <div className="bg-white p-6 rounded-md shadow-sm border border-gray-200">
        <RoleForm
          initialRole={role}
          onSubmit={handleSubmit}
          onCancel={() => navigate({ to: '/settings/roles' })}
        />
      </div>
    </div>
  );
}
