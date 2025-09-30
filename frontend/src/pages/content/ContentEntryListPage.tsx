import React, { useState, useEffect } from 'react';
import { useNavigate, useParams } from '@tanstack/react-router';
import { ArrowLeft, Plus, Search, Filter, MoreHorizontal } from 'lucide-react';
import { Button } from '../../components/ui/button';
import { Input } from '../../components/ui/input';
import type { ContentType } from '../types/content-types';
import type { ContentEntry } from '../types/content-entries';

export function ContentEntryListPage() {
  const navigate = useNavigate();
  const { contentTypeId } = useParams({ from: '/content/$contentTypeId' });
  
  const [contentType, setContentType] = useState<ContentType | null>(null);
  const [entries, setEntries] = useState<ContentEntry[]>([]);
  const [loading, setLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState('');
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    // In a real application, this would be an API call to fetch the content type
    // For now, we'll simulate loading a content type and its entries
    setLoading(true);
    
    setTimeout(() => {
      // Mock content type
      const mockContentType: ContentType = {
        id: contentTypeId,
        name: 'Blog Post',
        api_identifier: 'blog_post',
        description: 'Blog post content type',
        is_single: false,
        fields: [
          {
            id: '1',
            name: 'title',
            type: 'text',
            label: 'Title',
            api_key: 'title',
            required: true,
            unique: true,
            order: 0
          },
          {
            id: '2',
            name: 'content',
            type: 'rich_text',
            label: 'Content',
            api_key: 'content',
            required: true,
            unique: false,
            order: 1
          },
          {
            id: '3',
            name: 'author',
            type: 'text',
            label: 'Author',
            api_key: 'author',
            required: false,
            unique: false,
            order: 2
          },
          {
            id: '4',
            name: 'published_date',
            type: 'date',
            label: 'Published Date',
            api_key: 'published_date',
            required: false,
            unique: false,
            order: 3
          }
        ]
      };

      setContentType(mockContentType);
      
      // Mock entries
      const mockEntries: ContentEntry[] = [
        {
          id: '1',
          contentType: contentTypeId,
          data: {
            title: 'Getting Started with Frappe CMS',
            content: 'This is the first post about Frappe CMS...',
            author: 'John Doe',
            published_date: '2025-09-15'
          },
          status: 'published',
          createdBy: 'admin',
          createdAt: '2025-09-15T10:00:00Z',
          updatedBy: 'admin',
          updatedAt: '2025-09-15T11:30:00Z',
          publishedAt: '2025-09-15T12:00:00Z',
          locale: 'en'
        },
        {
          id: '2',
          contentType: contentTypeId,
          data: {
            title: 'Advanced Features of Frappe CMS',
            content: 'Learn about the advanced features...',
            author: 'Jane Smith',
            published_date: '2025-09-16'
          },
          status: 'draft',
          createdBy: 'admin',
          createdAt: '2025-09-16T09:00:00Z',
          updatedBy: 'admin',
          updatedAt: '2025-09-16T09:45:00Z',
          locale: 'en'
        }
      ];

      setEntries(mockEntries);
      setLoading(false);
    }, 800);
  }, [contentTypeId]);

  // Filter entries based on search term
  const filteredEntries = entries.filter(entry => {
    const searchFields = contentType?.fields
      .filter(field => ['text', 'rich_text', 'long_text'].includes(field.type))
      .map(field => field.api_key) || [];
    
    // Search in each text field
    return searchFields.some(fieldKey => {
      const value = entry.data[fieldKey];
      return value && typeof value === 'string' && 
        value.toLowerCase().includes(searchTerm.toLowerCase());
    });
  });

  // Format date for display
  const formatDate = (dateString: string) => {
    const date = new Date(dateString);
    return date.toLocaleDateString();
  };

  if (loading) {
    return (
      <div className="container mx-auto p-6 flex items-center justify-center h-64">
        <div className="text-center">
          <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-blue-700 mx-auto"></div>
          <p className="mt-2">Loading content entries...</p>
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
            onClick={() => navigate({ to: '/content' })}
            className="mt-2"
          >
            Back to Content Manager
          </Button>
        </div>
      </div>
    );
  }

  if (!contentType) {
    return (
      <div className="container mx-auto p-6">
        <div className="bg-yellow-100 border border-yellow-400 text-yellow-700 px-4 py-3 rounded">
          <p>Content type not found</p>
          <Button 
            onClick={() => navigate({ to: '/content' })}
            className="mt-2"
          >
            Back to Content Manager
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
          onClick={() => navigate({ to: '/content' })}
          className="mb-2"
        >
          <ArrowLeft size={16} className="mr-2" />
          Back to Content Types
        </Button>
        <div className="flex justify-between items-center">
          <h1 className="text-2xl font-bold">{contentType.name}</h1>
          <Button onClick={() => navigate({ to: `/content/${contentTypeId}/new` })}>
            <Plus size={16} className="mr-2" />
            Create New Entry
          </Button>
        </div>
        <p className="text-gray-500">{contentType.description}</p>
      </div>

      <div className="bg-white rounded-md shadow-sm border border-gray-200 mb-6">
        <div className="p-4 border-b flex justify-between items-center">
          <div className="relative w-64">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" size={18} />
            <Input
              className="pl-10"
              placeholder="Search entries..."
              value={searchTerm}
              onChange={e => setSearchTerm(e.target.value)}
            />
          </div>
          <div>
            <Button variant="outline" className="mr-2">
              <Filter size={16} className="mr-2" />
              Filters
            </Button>
          </div>
        </div>

        {filteredEntries.length === 0 ? (
          <div className="p-6 text-center">
            {entries.length === 0 ? (
              <div className="py-8">
                <p className="text-gray-500 mb-4">No entries found. Create your first entry now.</p>
                <Button onClick={() => navigate({ to: `/content/${contentTypeId}/new` })}>
                  <Plus size={16} className="mr-2" />
                  Create New Entry
                </Button>
              </div>
            ) : (
              <p className="text-gray-500 py-4">No entries match your search criteria.</p>
            )}
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="min-w-full divide-y divide-gray-200">
              <thead className="bg-gray-50">
                <tr>
                  {contentType.fields.slice(0, 4).map((field) => (
                    <th 
                      key={field.id}
                      className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider"
                    >
                      {field.label}
                    </th>
                  ))}
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Status
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Updated
                  </th>
                  <th className="px-6 py-3 relative">
                    <span className="sr-only">Actions</span>
                  </th>
                </tr>
              </thead>
              <tbody className="bg-white divide-y divide-gray-200">
                {filteredEntries.map((entry) => (
                  <tr 
                    key={entry.id} 
                    className="hover:bg-gray-50 cursor-pointer"
                    onClick={() => navigate({ to: `/content/${contentTypeId}/${entry.id}` })}
                  >
                    {contentType.fields.slice(0, 4).map((field) => (
                      <td key={field.id} className="px-6 py-4 whitespace-nowrap text-sm">
                        {field.type === 'rich_text' || field.type === 'long_text'
                          ? `${entry.data[field.api_key]?.substring(0, 50) || ''}${entry.data[field.api_key]?.length > 50 ? '...' : ''}`
                          : String(entry.data[field.api_key] || '')}
                      </td>
                    ))}
                    <td className="px-6 py-4 whitespace-nowrap text-sm">
                      <span className={`px-2 inline-flex text-xs leading-5 font-semibold rounded-full ${
                        entry.status === 'published' ? 'bg-green-100 text-green-800' : 
                        entry.status === 'draft' ? 'bg-yellow-100 text-yellow-800' : 
                        'bg-gray-100 text-gray-800'
                      }`}>
                        {entry.status.charAt(0).toUpperCase() + entry.status.slice(1)}
                      </span>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                      {entry.updatedAt ? formatDate(entry.updatedAt) : formatDate(entry.createdAt)}
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-right text-sm font-medium">
                      <button 
                        className="text-gray-500 hover:text-gray-700"
                        onClick={(e) => {
                          e.stopPropagation();
                          // Show action menu
                        }}
                      >
                        <MoreHorizontal size={16} />
                      </button>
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
