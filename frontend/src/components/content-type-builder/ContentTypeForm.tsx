import React, { useState, useEffect } from 'react';
import type { ContentType, ContentField } from '../types/content-types';
import { Button } from '../ui/button';
import { Input } from '../ui/input';
import { FieldList } from './FieldList';
import { FieldForm } from './FieldForm';
import { Dialog, DialogContent, DialogTitle, DialogHeader } from '../ui/dialog';
import { v4 as uuidv4 } from 'uuid';

interface ContentTypeFormProps {
  initialContentType?: ContentType;
  onSubmit: (contentType: ContentType) => void;
  onCancel: () => void;
}

export function ContentTypeForm({ initialContentType, onSubmit, onCancel }: ContentTypeFormProps) {
  const [contentType, setContentType] = useState<ContentType>(() => {
    if (initialContentType) return { ...initialContentType };
    return {
      id: uuidv4(),
      name: '',
      api_identifier: '',
      description: '',
      is_single: false,
      fields: [],
    };
  });

  const [isFieldFormOpen, setIsFieldFormOpen] = useState(false);
  const [editingField, setEditingField] = useState<ContentField | undefined>(undefined);

  // Update API identifier when name changes
  useEffect(() => {
    if (!initialContentType || contentType.name !== initialContentType.name) {
      setContentType((prev) => ({
        ...prev,
        api_identifier: contentType.name.toLowerCase().replace(/[^a-z0-9]/g, '_'),
      }));
    }
  }, [contentType.name, initialContentType]);

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value, type } = e.target;
    setContentType((prev) => ({
      ...prev,
      [name]: type === 'checkbox' ? (e.target as HTMLInputElement).checked : value,
    }));
  };

  const handleAddField = () => {
    setEditingField(undefined);
    setIsFieldFormOpen(true);
  };

  const handleEditField = (field: ContentField) => {
    setEditingField(field);
    setIsFieldFormOpen(true);
  };

  const handleDeleteField = (fieldId: string) => {
    setContentType((prev) => ({
      ...prev,
      fields: prev.fields.filter((field) => field.id !== fieldId),
    }));
  };

  const handleFieldFormSubmit = (field: ContentField) => {
    if (editingField) {
      // Update existing field
      setContentType((prev) => ({
        ...prev,
        fields: prev.fields.map((f) => (f.id === field.id ? field : f)),
      }));
    } else {
      // Add new field
      setContentType((prev) => ({
        ...prev,
        fields: [...prev.fields, { ...field, order: prev.fields.length }],
      }));
    }
    setIsFieldFormOpen(false);
  };

  const handleReorderField = (sourceIndex: number, destinationIndex: number) => {
    if (sourceIndex === destinationIndex) return;
    
    setContentType((prev) => {
      const newFields = [...prev.fields];
      const [removed] = newFields.splice(sourceIndex, 1);
      newFields.splice(destinationIndex, 0, removed);
      
      // Update order property
      return {
        ...prev,
        fields: newFields.map((field, index) => ({ ...field, order: index })),
      };
    });
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onSubmit(contentType);
  };

  return (
    <div className="space-y-6">
      <form onSubmit={handleSubmit}>
        <div className="bg-white p-6 rounded-md shadow-sm border border-gray-200 space-y-6">
          <div className="space-y-4">
            <div>
              <label className="block text-sm font-medium mb-1">Name</label>
              <Input
                name="name"
                value={contentType.name}
                onChange={handleInputChange}
                placeholder="e.g. Blog Post"
                required
              />
              <p className="text-sm text-gray-500 mt-1">
                The display name for your content type
              </p>
            </div>
            
            <div>
              <label className="block text-sm font-medium mb-1">API Identifier</label>
              <Input
                name="api_identifier"
                value={contentType.api_identifier}
                onChange={handleInputChange}
                placeholder="e.g. blog_post"
                required
              />
              <p className="text-sm text-gray-500 mt-1">
                Used in API endpoints and code (auto-generated from name)
              </p>
            </div>
            
            <div>
              <label className="block text-sm font-medium mb-1">Description</label>
              <textarea
                name="description"
                value={contentType.description}
                onChange={handleInputChange}
                className="w-full p-2 border rounded-md"
                placeholder="Describe the purpose of this content type"
                rows={3}
              />
            </div>
            
            <div className="flex items-center">
              <input
                type="checkbox"
                id="is_single"
                name="is_single"
                className="mr-2"
                checked={contentType.is_single}
                onChange={handleInputChange}
              />
              <label htmlFor="is_single" className="text-sm font-medium">
                Single Type
              </label>
              <p className="text-sm text-gray-500 ml-2">
                (Single instance vs. collection of entries)
              </p>
            </div>
          </div>
          
          <div className="pt-4 border-t border-gray-200">
            <div className="flex justify-between items-center mb-4">
              <h3 className="text-lg font-semibold">Fields</h3>
              <Button type="button" onClick={handleAddField}>
                Add Field
              </Button>
            </div>
            
            <FieldList
              fields={contentType.fields}
              onEditField={handleEditField}
              onDeleteField={handleDeleteField}
              onReorderField={handleReorderField}
            />
          </div>
          
          <div className="pt-4 flex justify-end space-x-3">
            <Button type="button" variant="outline" onClick={onCancel}>
              Cancel
            </Button>
            <Button type="submit">
              {initialContentType ? 'Update Content Type' : 'Create Content Type'}
            </Button>
          </div>
        </div>
      </form>
      
      <Dialog open={isFieldFormOpen} onOpenChange={setIsFieldFormOpen}>
        <DialogContent className="max-w-2xl">
          <DialogHeader>
            <DialogTitle>{editingField ? 'Edit Field' : 'Add Field'}</DialogTitle>
          </DialogHeader>
          <FieldForm
            initialField={editingField}
            onSubmit={handleFieldFormSubmit}
            onCancel={() => setIsFieldFormOpen(false)}
          />
        </DialogContent>
      </Dialog>
    </div>
  );
}
