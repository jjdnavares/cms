import React, { useState, useEffect } from 'react';
import type { ContentField, FieldType } from '../types/content-types';
import { Button } from '../ui/button';
import { Input } from '../ui/input';
import { FieldTypeSelector } from './FieldTypeSelector';
import { v4 as uuidv4 } from 'uuid';

interface FieldFormProps {
  initialField?: ContentField;
  onSubmit: (field: ContentField) => void;
  onCancel: () => void;
}

export function FieldForm({ initialField, onSubmit, onCancel }: FieldFormProps) {
  const [field, setField] = useState<ContentField>(() => {
    if (initialField) return { ...initialField };
    return {
      id: uuidv4(),
      name: '',
      label: '',
      type: 'text' as FieldType,
      api_key: '',
      required: false,
      unique: false,
      order: 0,
    };
  });

  // Update API key when label changes
  useEffect(() => {
    if (!initialField || field.label !== initialField.label) {
      setField((prev) => ({
        ...prev,
        api_key: field.label.toLowerCase().replace(/[^a-z0-9]/g, '_'),
      }));
    }
  }, [field.label, initialField]);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value, type } = e.target;
    setField((prev) => ({
      ...prev,
      [name]: type === 'checkbox' ? (e.target as HTMLInputElement).checked : value,
    }));
  };

  const handleTypeChange = (type: FieldType) => {
    setField((prev) => ({ ...prev, type }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onSubmit(field);
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-6">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div className="space-y-4">
          <div>
            <label className="block text-sm font-medium mb-1">Label</label>
            <Input
              name="label"
              value={field.label}
              onChange={handleChange}
              placeholder="e.g. Title"
              required
            />
            <p className="text-sm text-gray-500 mt-1">
              The display name of the field in the admin interface
            </p>
          </div>
          
          <div>
            <label className="block text-sm font-medium mb-1">API Key</label>
            <Input
              name="api_key"
              value={field.api_key}
              onChange={handleChange}
              placeholder="e.g. title"
              required
            />
            <p className="text-sm text-gray-500 mt-1">
              The key used in API responses (generated from label)
            </p>
          </div>

          <div className="flex items-center space-x-4">
            <div className="flex items-center">
              <input
                type="checkbox"
                id="required"
                name="required"
                className="mr-2"
                checked={field.required}
                onChange={handleChange}
              />
              <label htmlFor="required" className="text-sm font-medium">
                Required
              </label>
            </div>
            
            <div className="flex items-center">
              <input
                type="checkbox"
                id="unique"
                name="unique"
                className="mr-2"
                checked={field.unique}
                onChange={handleChange}
              />
              <label htmlFor="unique" className="text-sm font-medium">
                Unique
              </label>
            </div>
          </div>
        </div>

        <div>
          <FieldTypeSelector selectedType={field.type} onChange={handleTypeChange} />
        </div>
      </div>

      {/* Render different fields based on field type */}
      {field.type === 'select' && (
        <div>
          <label className="block text-sm font-medium mb-1">Options (one per line)</label>
          <textarea
            name="options"
            value={field.options?.join('\n') || ''}
            onChange={(e) => {
              setField((prev) => ({
                ...prev,
                options: e.target.value.split('\n').filter(Boolean),
              }));
            }}
            className="w-full p-2 border rounded-md"
            rows={5}
          />
        </div>
      )}

      {field.type === 'relation' && (
        <div>
          <p className="text-sm text-gray-500 mb-2">
            Relations will be configurable after content types are created
          </p>
        </div>
      )}

      <div className="flex justify-end space-x-3">
        <Button type="button" variant="outline" onClick={onCancel}>
          Cancel
        </Button>
        <Button type="submit">
          {initialField ? 'Update Field' : 'Add Field'}
        </Button>
      </div>
    </form>
  );
}
