import React, { useState, useEffect } from 'react';
import { useNavigate } from '@tanstack/react-router';
import { Plus, Search, Edit, Trash2 } from 'lucide-react';
import { Button } from '../../components/ui/button';
import { Input } from '../../components/ui/input';
import type { Role } from '../../types';

export function RolesListPage() {
  const navigate = useNavigate();
  const [roles, setRoles] = useState<Role[]>([]);
  const [searchTerm, setSearchTerm] = useState('');
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  // Fetch roles
  useEffect(() => {
    // In a real application, this would be an API call
    setLoading(true);
    
    // Mock data
    setTimeout(() => {
      const mockRoles: Role[] = [
        {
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
        },
        {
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
        },
        {
          id: '3',
          name: 'Author',
          description: 'Can create and edit own content',
          permissions: [
            {
              id: 'author-create',
              action: 'create',
              subject: 'entry'
            },
            {
              id: 'author-read',
              action: 'read',
              subject: 'entry'
            },
            {
              id: 'author-update',
              action: 'update',
              subject: 'entry',
              conditions: {
                creator: 'self'
              }
            }
          ],
          isDefault: false,
          createdAt: '2025-09-10T12:00:00Z',
          updatedAt: '2025-09-10T12:00:00Z'
        },
        {
          id: '4',
          name: 'Public',
          description: 'Default role for authenticated users',
          permissions: [
            {
              id: 'public-read',
              action: 'read',
              subject: 'entry',
              conditions: {
                status: 'published'
              }
            }
          ],
          isDefault: true,
          createdAt: '2025-09-10T12:00:00Z',
          updatedAt: '2025-09-10T12:00:00Z'
        }
      ];
      
      setRoles(mockRoles);
      setLoading(false);
    }, 800);
  }, []);

  // Filter roles based on search term
  const filteredRoles = roles.filter(role => 
    role.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
    (role.description && role.description.toLowerCase().includes(searchTerm.toLowerCase()))
  );

  // Format date for display
  const formatDate = (dateString: string) => {
    const date = new Date(dateString);
    return date.toLocaleDateString();
  };

  // Handle role deletion
  const handleDeleteRole = (roleId: string, roleName: string) => {
    if (window.confirm(`Are you sure you want to delete the role "${roleName}"?`)) {
      // In a real application, this would be an API call
      setRoles(prev => prev.filter(role => role.id !== roleId));
    }
  };

  if (loading) {
    return (
      <div className="container mx-auto p-6 flex items-center justify-center h-64">
        <div className="text-center">
          <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-blue-700 mx-auto"></div>
          <p className="mt-2">Loading roles...</p>
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="container mx-auto p-6">
        <div className="bg-red-100 border border-red-400 text-red-700 px-4 py-3 rounded">
          <p>Error: {error}</p>
        </div>
      </div>
    );
  }

  return (
    <div className="container mx-auto p-6">
      <div className="flex justify-between items-center mb-6">
        <h1 className="text-2xl font-bold">Roles & Permissions</h1>
        <Button onClick={() => navigate({ to: '/settings/roles/new' })}>
          <Plus size={16} className="mr-2" />
          Create Role
        </Button>
      </div>

      <div className="bg-white rounded-md shadow-sm border border-gray-200 mb-6">
        <div className="p-4 border-b">
          <div className="relative w-64">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" size={18} />
            <Input
              className="pl-10"
              placeholder="Search roles..."
              value={searchTerm}
              onChange={e => setSearchTerm(e.target.value)}
            />
          </div>
        </div>

        {filteredRoles.length === 0 ? (
          <div className="p-6 text-center">
            <p className="text-gray-500">No roles found.</p>
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="min-w-full divide-y divide-gray-200">
              <thead className="bg-gray-50">
                <tr>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Role Name
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Description
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Permissions
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Updated
                  </th>
                  <th className="px-6 py-3 text-right text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Actions
                  </th>
                </tr>
              </thead>
              <tbody className="bg-white divide-y divide-gray-200">
                {filteredRoles.map(role => (
                  <tr key={role.id} className="hover:bg-gray-50">
                    <td className="px-6 py-4 whitespace-nowrap text-sm font-medium">
                      {role.name}
                      {role.isDefault && (
                        <span className="ml-2 px-2 py-0.5 bg-blue-100 text-blue-800 rounded-full text-xs">
                          Default
                        </span>
                      )}
                    </td>
                    <td className="px-6 py-4 text-sm text-gray-500">
                      {role.description || '—'}
                    </td>
                    <td className="px-6 py-4 text-sm text-gray-500">
                      {role.permissions.length} permissions
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                      {formatDate(role.updatedAt)}
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-right text-sm font-medium">
                      <Button 
                        variant="ghost" 
                        size="sm"
                        onClick={() => navigate({ to: `/settings/roles/${role.id}` })}
                        className="mr-2"
                      >
                        <Edit size={16} />
                      </Button>
                      <Button 
                        variant="ghost" 
                        size="sm"
                        onClick={() => handleDeleteRole(role.id, role.name)}
                        className="text-red-500"
                        disabled={role.isDefault} // Cannot delete default roles
                      >
                        <Trash2 size={16} />
                      </Button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </div>
  );
}
