import React, { useState, useEffect } from 'react';
import type { ContentType } from '../types/content-types';
import type { ContentEntry, ContentEntryFormData } from '../types/content-entries';
import { Button } from '../ui/button';
import { DynamicField } from './DynamicField';

interface ContentEntryFormProps {
  contentType: ContentType;
  initialData?: ContentEntry;
  onSubmit: (data: ContentEntryFormData) => void;
  onCancel: () => void;
}

export function ContentEntryForm({ contentType, initialData, onSubmit, onCancel }: ContentEntryFormProps) {
  const [formData, setFormData] = useState<ContentEntryFormData>({});
  const [status, setStatus] = useState<'draft' | 'published'>('draft');
  const [errors, setErrors] = useState<Record<string, string>>({});

  // Initialize form data from initialData if provided
  useEffect(() => {
    if (initialData) {
      setFormData(initialData.data);
      setStatus(initialData.status === 'published' ? 'published' : 'draft');
    } else {
      // Initialize with default values for each field
      const defaults: ContentEntryFormData = {};
      contentType.fields.forEach(field => {
        if (field.default_value !== undefined) {
          defaults[field.api_key] = field.default_value;
        }
      });
      setFormData(defaults);
    }
  }, [initialData, contentType]);

  const handleFieldChange = (fieldKey: string, value: any) => {
    setFormData(prev => ({
      ...prev,
      [fieldKey]: value
    }));
    
    // Clear error for this field if it exists
    if (errors[fieldKey]) {
      setErrors(prev => {
        const newErrors = { ...prev };
        delete newErrors[fieldKey];
        return newErrors;
      });
    }
  };

  const validateForm = (): boolean => {
    const newErrors: Record<string, string> = {};
    
    // Check required fields
    contentType.fields.forEach(field => {
      const value = formData[field.api_key];
      
      if (field.required && (value === undefined || value === null || value === '')) {
        newErrors[field.api_key] = `${field.label} is required`;
      }
      
      // Additional validation based on field type
      if (value !== undefined && value !== null && value !== '') {
        if (field.type === 'email' && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value)) {
          newErrors[field.api_key] = 'Please enter a valid email address';
        }
        
        if (field.type === 'url' && !/^(https?:\/\/)?([\da-z.-]+)\.([a-z.]{2,6})([/\w .-]*)*\/?$/.test(value)) {
          newErrors[field.api_key] = 'Please enter a valid URL';
        }
        
        // Add more validations as needed
      }
    });
    
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = (e: React.FormEvent, saveAsDraft = false) => {
    e.preventDefault();
    
    if (!validateForm()) {
      return;
    }
    
    onSubmit({
      ...formData,
      _status: saveAsDraft ? 'draft' : status
    });
  };

  return (
    <form onSubmit={(e) => handleSubmit(e, false)} className="space-y-6">
      <div className="bg-white rounded-md shadow-sm border border-gray-200 p-6">
        {contentType.fields.map(field => (
          <DynamicField
            key={field.id}
            field={field}
            value={formData[field.api_key]}
            onChange={(value) => handleFieldChange(field.api_key, value)}
            error={errors[field.api_key]}
          />
        ))}
        
        {contentType.fields.length === 0 && (
          <div className="text-center py-8 text-gray-500">
            No fields defined for this content type yet.
          </div>
        )}
      </div>
      
      <div className="flex items-center justify-between bg-gray-50 p-4 rounded-md border">
        <div>
          <label className="inline-flex items-center space-x-2">
            <input
              type="checkbox"
              checked={status === 'published'}
              onChange={(e) => setStatus(e.target.checked ? 'published' : 'draft')}
              className="form-checkbox"
            />
            <span>Publish</span>
          </label>
          <span className="text-sm text-gray-500 ml-2">
            ({status === 'published' ? 'Will be published immediately' : 'Save as draft'})
          </span>
        </div>
        
        <div className="flex space-x-3">
          <Button type="button" variant="outline" onClick={onCancel}>
            Cancel
          </Button>
          <Button type="button" variant="outline" onClick={(e) => handleSubmit(e, true)}>
            Save as Draft
          </Button>
          <Button type="submit">
            {initialData ? 'Update' : 'Create'} {status === 'published' ? '& Publish' : ''}
          </Button>
        </div>
      </div>
    </form>
  );
}
