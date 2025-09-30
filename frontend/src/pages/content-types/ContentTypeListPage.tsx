import { useState } from 'react';
import { Link } from '@tanstack/react-router';
import { Plus, Search } from 'lucide-react';
import { Button } from '../../components/ui/button';
import { Input } from '../../components/ui/input';
import { Card, CardContent, CardHeader, CardTitle } from '../../components/ui/card';
import type { ContentType } from '../types/content-types';
// Content route definitions

export function ContentTypeListPage() {
  const [searchTerm, setSearchTerm] = useState('');
  // This would eventually come from an API call
  const [contentTypes, setContentTypes] = useState<ContentType[]>([]);

  const filteredContentTypes = contentTypes.filter(contentType =>
    contentType.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
    contentType.api_identifier.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div className="container mx-auto p-6">
      <div className="flex justify-between items-center mb-6">
        <h1 className="text-2xl font-bold">Content Types</h1>
        <Link to="/content-types/$contentTypeId" params={{ contentTypeId: 'new' }}>
          <Button>
            <Plus size={16} className="mr-2" />
            Create Content Type
          </Button>
        </Link>
      </div>

      <div className="mb-6 relative">
        <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" size={18} />
        <Input
          className="pl-10"
          placeholder="Search content types..."
          value={searchTerm}
          onChange={e => setSearchTerm(e.target.value)}
        />
      </div>

      {filteredContentTypes.length === 0 ? (
        <div className="bg-white p-8 rounded-md shadow-sm border border-gray-200 text-center">
          {contentTypes.length === 0 ? (
            <div className="space-y-3">
              <h2 className="text-lg font-semibold">No content types found</h2>
              <p className="text-gray-500">Get started by creating your first content type.</p>
              <Link to="/content-types/$contentTypeId" params={{ contentTypeId: 'new' }}>
                <Button className="mt-2">
                  <Plus size={16} className="mr-2" />
                  Create Content Type
                </Button>
              </Link>
            </div>
          ) : (
            <p className="text-gray-500">No content types match your search criteria.</p>
          )}
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredContentTypes.map(contentType => (
            <Link
              key={contentType.id}
              to="/content-types/$contentTypeId" params={{ contentTypeId: contentType.id }}
              className="hover:no-underline"
            >
              <Card className="h-full hover:shadow-md transition-shadow cursor-pointer">
                <CardHeader className="pb-2">
                  <CardTitle>{contentType.name}</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="text-sm text-gray-500 mb-2">API: {contentType.api_identifier}</div>
                  <div className="text-sm text-gray-600">{contentType.description}</div>
                  <div className="mt-4 flex items-center text-sm text-gray-500">
                    <span className="font-medium">{contentType.fields.length}</span>
                    <span className="ml-1">fields</span>
                    {contentType.is_single && (
                      <span className="ml-3 px-2 py-1 bg-blue-100 text-blue-700 text-xs rounded-full">
                        Single Type
                      </span>
                    )}
                  </div>
                </CardContent>
              </Card>
            </Link>
          ))}
        </div>
      )}
    </div>
  );
}
