import React, { useState, useEffect } from 'react';
import { useNavigate, useParams } from '@tanstack/react-router';
import { ArrowLeft } from 'lucide-react';
import { Button } from '../../components/ui/button';
import { ContentEntryForm } from '../../components/content-manager/ContentEntryForm';
import type { ContentType } from '../types/content-types';
import type { ContentEntry, ContentEntryFormData } from '../types/content-entries';

export function ContentEntryFormPage() {
  const navigate = useNavigate();
  const { contentTypeId, entryId } = useParams({ from: '/content/$contentTypeId/$entryId' });
  const isNew = entryId === 'new';
  
  const [contentType, setContentType] = useState<ContentType | null>(null);
  const [entry, setEntry] = useState<ContentEntry | undefined>(undefined);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    // In a real application, this would be an API call to fetch the content type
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

      // If we're editing an existing entry, fetch it
      if (!isNew) {
        // Mock entry data
        const mockEntry: ContentEntry = {
          id: entryId,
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
        };
        
        setEntry(mockEntry);
      }
      
      setLoading(false);
    }, 800);
  }, [contentTypeId, entryId, isNew]);

  const handleSubmit = (formData: ContentEntryFormData) => {
    // In a real application, this would be an API call to save the entry
    console.log('Saving entry:', formData);
    
    // Extract status from the formData
    const status = formData._status;
    delete formData._status;
    
    // Mock successful save
    setTimeout(() => {
      navigate({ to: `/content/${contentTypeId}` });
    }, 500);
  };

  if (loading) {
    return (
      <div className="container mx-auto p-6 flex items-center justify-center h-64">
        <div className="text-center">
          <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-blue-700 mx-auto"></div>
          <p className="mt-2">Loading...</p>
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
            onClick={() => navigate({ to: `/content/${contentTypeId}` })}
            className="mt-2"
          >
            Back to Entries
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
          onClick={() => navigate({ to: `/content/${contentTypeId}` })}
          className="mb-2"
        >
          <ArrowLeft size={16} className="mr-2" />
          Back to Entries
        </Button>
        <h1 className="text-2xl font-bold">
          {isNew ? `Create ${contentType.name}` : `Edit ${contentType.name}`}
        </h1>
        <p className="text-gray-500">{contentType.description}</p>
      </div>

      <ContentEntryForm
        contentType={contentType}
        initialData={entry}
        onSubmit={handleSubmit}
        onCancel={() => navigate({ to: `/content/${contentTypeId}` })}
      />
    </div>
  );
}
