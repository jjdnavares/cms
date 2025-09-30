import React, { useState, useEffect } from 'react';
import { Search, Copy, Settings } from 'lucide-react';
import { Input } from '../../components/ui/input';
import { Button } from '../../components/ui/button';
import { ApiEndpointCard } from '../../components/api/ApiEndpointCard';
import type { ApiEndpoint, ApiSettings } from '../../types';

export function ApiDocumentationPage() {
  const [endpoints, setEndpoints] = useState<ApiEndpoint[]>([]);
  const [apiSettings, setApiSettings] = useState<ApiSettings>({
    prefix: '/api/cms',
    apiTokenSalt: 'abcdef123456',
    requiresAuthentication: true,
    defaultRateLimit: 100
  });
  const [loading, setLoading] = useState(true);
  const [filterValue, setFilterValue] = useState('');
  const [selectedCategory, setSelectedCategory] = useState<string | null>(null);

  // Fetch API endpoints
  useEffect(() => {
    // In a real application, this would be an API call
    setLoading(true);
    
    // Mock data
    setTimeout(() => {
      const mockEndpoints: ApiEndpoint[] = [
        {
          id: '1',
          method: 'GET',
          path: '/api/cms/content-types',
          description: 'List all content types',
          requiresAuthentication: true
        },
        {
          id: '2',
          method: 'GET',
          path: '/api/cms/content-types/{id}',
          description: 'Get a specific content type by ID',
          requiresAuthentication: true,
          parameters: [
            {
              name: 'id',
              type: 'path',
              dataType: 'string',
              required: true,
              description: 'Content type ID'
            }
          ]
        },
        {
          id: '3',
          method: 'POST',
          path: '/api/cms/content-types',
          description: 'Create a new content type',
          requiresAuthentication: true,
          parameters: [
            {
              name: 'body',
              type: 'body',
              dataType: 'object',
              required: true,
              description: 'Content type data'
            }
          ]
        },
        {
          id: '4',
          method: 'PUT',
          path: '/api/cms/content-types/{id}',
          description: 'Update a content type',
          requiresAuthentication: true,
          parameters: [
            {
              name: 'id',
              type: 'path',
              dataType: 'string',
              required: true,
              description: 'Content type ID'
            },
            {
              name: 'body',
              type: 'body',
              dataType: 'object',
              required: true,
              description: 'Updated content type data'
            }
          ]
        },
        {
          id: '5',
          method: 'DELETE',
          path: '/api/cms/content-types/{id}',
          description: 'Delete a content type',
          requiresAuthentication: true,
          parameters: [
            {
              name: 'id',
              type: 'path',
              dataType: 'string',
              required: true,
              description: 'Content type ID'
            }
          ]
        },
        {
          id: '6',
          method: 'GET',
          path: '/api/cms/{content-type}',
          description: 'List entries of a content type',
          contentType: 'dynamic',
          requiresAuthentication: false,
          parameters: [
            {
              name: 'content-type',
              type: 'path',
              dataType: 'string',
              required: true,
              description: 'The API identifier of the content type'
            },
            {
              name: 'page',
              type: 'query',
              dataType: 'number',
              required: false,
              description: 'Page number for pagination',
              defaultValue: '1'
            },
            {
              name: 'pageSize',
              type: 'query',
              dataType: 'number',
              required: false,
              description: 'Number of items per page',
              defaultValue: '25'
            },
            {
              name: 'sort',
              type: 'query',
              dataType: 'string',
              required: false,
              description: 'Sort field and direction (e.g., "createdAt:desc")'
            }
          ]
        },
        {
          id: '7',
          method: 'GET',
          path: '/api/cms/{content-type}/{id}',
          description: 'Get a specific entry by ID',
          contentType: 'dynamic',
          requiresAuthentication: false,
          parameters: [
            {
              name: 'content-type',
              type: 'path',
              dataType: 'string',
              required: true,
              description: 'The API identifier of the content type'
            },
            {
              name: 'id',
              type: 'path',
              dataType: 'string',
              required: true,
              description: 'Entry ID'
            }
          ]
        },
        {
          id: '8',
          method: 'POST',
          path: '/api/cms/{content-type}',
          description: 'Create a new entry',
          contentType: 'dynamic',
          requiresAuthentication: true,
          parameters: [
            {
              name: 'content-type',
              type: 'path',
              dataType: 'string',
              required: true,
              description: 'The API identifier of the content type'
            },
            {
              name: 'body',
              type: 'body',
              dataType: 'object',
              required: true,
              description: 'Entry data'
            }
          ]
        }
      ];
      
      setEndpoints(mockEndpoints);
      setLoading(false);
    }, 800);
  }, []);

  // Filter endpoints based on search and category
  const filteredEndpoints = endpoints.filter(endpoint => {
    const matchesSearch = endpoint.path.toLowerCase().includes(filterValue.toLowerCase()) ||
                         endpoint.description.toLowerCase().includes(filterValue.toLowerCase());
    
    const matchesCategory = !selectedCategory || 
                           (selectedCategory === 'content-types' && endpoint.path.includes('content-types')) ||
                           (selectedCategory === 'entries' && endpoint.contentType === 'dynamic');
    
    return matchesSearch && matchesCategory;
  });

  // Get unique categories
  const categories = [
    { id: 'content-types', name: 'Content Types' },
    { id: 'entries', name: 'Content Entries' }
  ];

  // Generate curl example
  const generateCurlExample = () => {
    const baseUrl = window.location.origin;
    const example = `curl "${baseUrl}${apiSettings.prefix}/blog-posts" \\
  -H "Authorization: Bearer YOUR_API_TOKEN"`;
    
    return example;
  };

  // Copy curl example to clipboard
  const copyCurlExample = () => {
    navigator.clipboard.writeText(generateCurlExample());
    // You would typically show a toast notification here
  };

  if (loading) {
    return (
      <div className="container mx-auto p-6 flex items-center justify-center h-64">
        <div className="text-center">
          <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-blue-700 mx-auto"></div>
          <p className="mt-2">Loading API documentation...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="container mx-auto p-6">
      <div className="flex justify-between items-center mb-6">
        <h1 className="text-2xl font-bold">API Documentation</h1>
        <Button>
          <Settings size={16} className="mr-2" />
          API Settings
        </Button>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mb-6">
        <div className="lg:col-span-2 bg-white p-6 rounded-md shadow-sm border border-gray-200">
          <h2 className="text-lg font-bold mb-3">Getting Started</h2>
          <p className="mb-4">
            This API allows you to access and manipulate content types and entries in the CMS. 
            The API is RESTful and returns responses in JSON format.
          </p>
          
          <h3 className="font-medium mb-2">Base URL</h3>
          <div className="bg-gray-50 p-3 rounded-md border mb-4">
            <code>{window.location.origin}{apiSettings.prefix}</code>
          </div>
          
          <h3 className="font-medium mb-2">Authentication</h3>
          <p className="mb-2">
            Most endpoints require authentication using a bearer token.
            Include the token in the Authorization header:
          </p>
          <div className="bg-gray-50 p-3 rounded-md border relative mb-4">
            <pre className="text-sm">{generateCurlExample()}</pre>
            <button 
              className="absolute top-2 right-2 text-gray-500 hover:text-gray-700"
              onClick={copyCurlExample}
            >
              <Copy size={16} />
            </button>
          </div>
          
          <h3 className="font-medium mb-2">Pagination</h3>
          <p>
            List endpoints support pagination using <code>page</code> and <code>pageSize</code> query parameters.
            Response includes pagination metadata.
          </p>
        </div>
        
        <div className="bg-white p-6 rounded-md shadow-sm border border-gray-200">
          <h2 className="text-lg font-bold mb-3">API Key</h2>
          <p className="mb-4">
            Use this API key to authenticate your requests. Keep it secure and do not expose it in public repositories.
          </p>
          
          <div className="bg-gray-50 p-3 rounded-md border relative">
            <div className="font-mono break-all">••••••••••••••••••••••</div>
            <button className="absolute top-3 right-3 text-gray-500 hover:text-gray-700">
              <Copy size={16} />
            </button>
          </div>
          
          <div className="mt-4">
            <Button className="w-full">Generate New API Key</Button>
          </div>
          
          <div className="mt-6">
            <h3 className="font-medium mb-2">Rate Limiting</h3>
            <p className="text-sm text-gray-600">
              API requests are limited to {apiSettings.defaultRateLimit} requests per minute per API key.
            </p>
          </div>
        </div>
      </div>

      <div className="bg-white p-6 rounded-md shadow-sm border border-gray-200 mb-6">
        <div className="flex flex-col md:flex-row md:justify-between md:items-center space-y-4 md:space-y-0 mb-6">
          <h2 className="text-lg font-bold">API Reference</h2>
          
          <div className="flex flex-col md:flex-row space-y-4 md:space-y-0 md:space-x-4">
            <div className="relative w-full md:w-64">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" size={18} />
              <Input
                className="pl-10"
                placeholder="Search endpoints..."
                value={filterValue}
                onChange={e => setFilterValue(e.target.value)}
              />
            </div>
            
            <div className="flex space-x-2">
              <Button
                variant={selectedCategory === null ? 'default' : 'outline'}
                onClick={() => setSelectedCategory(null)}
              >
                All
              </Button>
              {categories.map(category => (
                <Button
                  key={category.id}
                  variant={selectedCategory === category.id ? 'default' : 'outline'}
                  onClick={() => setSelectedCategory(category.id)}
                >
                  {category.name}
                </Button>
              ))}
            </div>
          </div>
        </div>
        
        <div className="space-y-1">
          {filteredEndpoints.length === 0 ? (
            <div className="text-center py-8 text-gray-500">
              No endpoints found matching your search criteria.
            </div>
          ) : (
            filteredEndpoints.map(endpoint => (
              <ApiEndpointCard key={endpoint.id} endpoint={endpoint} />
            ))
          )}
        </div>
      </div>
    </div>
  );
}
