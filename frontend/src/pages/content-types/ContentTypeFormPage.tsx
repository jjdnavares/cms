import React, { useState, useEffect } from 'react';
import { useNavigate, useParams } from '@tanstack/react-router';
import { ArrowLeft } from 'lucide-react';
import { Button } from '../../components/ui/button';
import { ContentTypeForm } from '../../components/content-type-builder/ContentTypeForm';
import type { ContentType } from '../types/content-types';

export function ContentTypeFormPage() {
  const navigate = useNavigate();
  const { contentTypeId } = useParams({ from: '/content-types/$contentTypeId' });
  const isNew = contentTypeId === 'new';
  
  const [contentType, setContentType] = useState<ContentType | undefined>(undefined);
  const [loading, setLoading] = useState(!isNew);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    // If we're creating a new content type, we don't need to fetch anything
    if (isNew) return;

    // In a real application, this would be an API call
    // For now, we'll simulate loading a content type
    setLoading(true);
    
    // This is a placeholder - in a real app, you'd fetch the content type from API
    setTimeout(() => {
      // Mock content type for now
      // In production, you'd get this from an API call
      setContentType({
        id: contentTypeId,
        name: 'Example Content Type',
        api_identifier: 'example_content_type',
        description: 'This is an example content type',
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
            required: false,
            unique: false,
            order: 1
          }
        ]
      });
      setLoading(false);
    }, 500);
  }, [contentTypeId, isNew]);

  const handleSubmit = (contentType: ContentType) => {
    // In a real application, this would be an API call to save the content type
    console.log('Saving content type:', contentType);
    
    // Mock successful save
    setTimeout(() => {
      navigate({ to: '/content-types' });
    }, 500);
  };

  if (loading) {
    return (
      <div className="container mx-auto p-6 flex items-center justify-center h-64">
        <div className="text-center">
          <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-blue-700 mx-auto"></div>
          <p className="mt-2">Loading content type...</p>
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
            onClick={() => navigate({ to: '/content-types' })}
            className="mt-2"
          >
            Back to Content Types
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
          onClick={() => navigate({ to: '/content-types' })}
          className="mb-2"
        >
          <ArrowLeft size={16} className="mr-2" />
          Back to Content Types
        </Button>
        <h1 className="text-2xl font-bold">
          {isNew ? 'Create Content Type' : 'Edit Content Type'}
        </h1>
      </div>

      <ContentTypeForm
        initialContentType={contentType}
        onSubmit={handleSubmit}
        onCancel={() => navigate({ to: '/content-types' })}
      />
    </div>
  );
}
