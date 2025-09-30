import React from 'react';
import type { ContentField } from '../types/content-types';
import { Input } from '../ui/input';

interface DynamicFieldProps {
  field: ContentField;
  value: any;
  onChange: (value: any) => void;
  error?: string;
}

export function DynamicField({ field, value, onChange, error }: DynamicFieldProps) {
  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    const newValue = field.type === 'number' 
      ? e.target.value === '' ? '' : Number(e.target.value)
      : e.target.value;
    onChange(newValue);
  };

  const handleBooleanChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    onChange(e.target.checked);
  };

  // Render different field types
  switch (field.type) {
    case 'text':
      return (
        <div className="mb-4">
          <label className="block text-sm font-medium mb-1">
            {field.label}
            {field.required && <span className="text-red-500 ml-1">*</span>}
          </label>
          <Input
            type="text"
            value={value || ''}
            onChange={handleChange}
            placeholder={`Enter ${field.label.toLowerCase()}`}
            className={error ? 'border-red-500' : ''}
          />
          {error && <p className="text-red-500 text-sm mt-1">{error}</p>}
        </div>
      );
      
    case 'long_text':
      return (
        <div className="mb-4">
          <label className="block text-sm font-medium mb-1">
            {field.label}
            {field.required && <span className="text-red-500 ml-1">*</span>}
          </label>
          <textarea
            value={value || ''}
            onChange={handleChange}
            placeholder={`Enter ${field.label.toLowerCase()}`}
            className={`w-full p-2 border rounded-md ${error ? 'border-red-500' : 'border-gray-300'}`}
            rows={5}
          />
          {error && <p className="text-red-500 text-sm mt-1">{error}</p>}
        </div>
      );
      
    case 'rich_text':
      // In a real app, you'd use a rich text editor like TipTap or Slate
      return (
        <div className="mb-4">
          <label className="block text-sm font-medium mb-1">
            {field.label}
            {field.required && <span className="text-red-500 ml-1">*</span>}
          </label>
          <textarea
            value={value || ''}
            onChange={handleChange}
            placeholder={`Enter ${field.label.toLowerCase()} content`}
            className={`w-full p-2 border rounded-md ${error ? 'border-red-500' : 'border-gray-300'}`}
            rows={8}
          />
          <div className="text-xs text-gray-500 mt-1">Rich text editor would be integrated here</div>
          {error && <p className="text-red-500 text-sm mt-1">{error}</p>}
        </div>
      );
      
    case 'number':
      return (
        <div className="mb-4">
          <label className="block text-sm font-medium mb-1">
            {field.label}
            {field.required && <span className="text-red-500 ml-1">*</span>}
          </label>
          <Input
            type="number"
            value={value ?? ''}
            onChange={handleChange}
            placeholder={`Enter ${field.label.toLowerCase()}`}
            className={error ? 'border-red-500' : ''}
          />
          {error && <p className="text-red-500 text-sm mt-1">{error}</p>}
        </div>
      );
      
    case 'boolean':
      return (
        <div className="mb-4 flex items-center">
          <input
            type="checkbox"
            id={`field-${field.id}`}
            checked={Boolean(value)}
            onChange={handleBooleanChange}
            className="mr-2"
          />
          <label htmlFor={`field-${field.id}`} className="text-sm font-medium">
            {field.label}
          </label>
          {error && <p className="text-red-500 text-sm ml-2">{error}</p>}
        </div>
      );
      
    case 'date':
      return (
        <div className="mb-4">
          <label className="block text-sm font-medium mb-1">
            {field.label}
            {field.required && <span className="text-red-500 ml-1">*</span>}
          </label>
          <Input
            type="date"
            value={value || ''}
            onChange={handleChange}
            className={error ? 'border-red-500' : ''}
          />
          {error && <p className="text-red-500 text-sm mt-1">{error}</p>}
        </div>
      );
      
    case 'time':
      return (
        <div className="mb-4">
          <label className="block text-sm font-medium mb-1">
            {field.label}
            {field.required && <span className="text-red-500 ml-1">*</span>}
          </label>
          <Input
            type="time"
            value={value || ''}
            onChange={handleChange}
            className={error ? 'border-red-500' : ''}
          />
          {error && <p className="text-red-500 text-sm mt-1">{error}</p>}
        </div>
      );
      
    case 'datetime':
      return (
        <div className="mb-4">
          <label className="block text-sm font-medium mb-1">
            {field.label}
            {field.required && <span className="text-red-500 ml-1">*</span>}
          </label>
          <Input
            type="datetime-local"
            value={value || ''}
            onChange={handleChange}
            className={error ? 'border-red-500' : ''}
          />
          {error && <p className="text-red-500 text-sm mt-1">{error}</p>}
        </div>
      );
      
    case 'select':
      return (
        <div className="mb-4">
          <label className="block text-sm font-medium mb-1">
            {field.label}
            {field.required && <span className="text-red-500 ml-1">*</span>}
          </label>
          <select
            value={value || ''}
            onChange={handleChange}
            className={`w-full p-2 border rounded-md ${error ? 'border-red-500' : 'border-gray-300'}`}
          >
            <option value="">Select an option</option>
            {field.options?.map((option) => (
              <option key={option} value={option}>{option}</option>
            ))}
          </select>
          {error && <p className="text-red-500 text-sm mt-1">{error}</p>}
        </div>
      );
      
    case 'email':
      return (
        <div className="mb-4">
          <label className="block text-sm font-medium mb-1">
            {field.label}
            {field.required && <span className="text-red-500 ml-1">*</span>}
          </label>
          <Input
            type="email"
            value={value || ''}
            onChange={handleChange}
            placeholder={`Enter ${field.label.toLowerCase()}`}
            className={error ? 'border-red-500' : ''}
          />
          {error && <p className="text-red-500 text-sm mt-1">{error}</p>}
        </div>
      );
      
    case 'url':
      return (
        <div className="mb-4">
          <label className="block text-sm font-medium mb-1">
            {field.label}
            {field.required && <span className="text-red-500 ml-1">*</span>}
          </label>
          <Input
            type="url"
            value={value || ''}
            onChange={handleChange}
            placeholder={`Enter ${field.label.toLowerCase()}`}
            className={error ? 'border-red-500' : ''}
          />
          {error && <p className="text-red-500 text-sm mt-1">{error}</p>}
        </div>
      );
      
    case 'color':
      return (
        <div className="mb-4">
          <label className="block text-sm font-medium mb-1">
            {field.label}
            {field.required && <span className="text-red-500 ml-1">*</span>}
          </label>
          <div className="flex items-center space-x-2">
            <Input
              type="color"
              value={value || '#000000'}
              onChange={handleChange}
              className="w-16 h-8"
            />
            <Input
              type="text"
              value={value || ''}
              onChange={handleChange}
              placeholder="e.g. #000000"
              className={`flex-1 ${error ? 'border-red-500' : ''}`}
            />
          </div>
          {error && <p className="text-red-500 text-sm mt-1">{error}</p>}
        </div>
      );
      
    case 'media':
      // In a real app, you'd integrate with a media library picker
      return (
        <div className="mb-4">
          <label className="block text-sm font-medium mb-1">
            {field.label}
            {field.required && <span className="text-red-500 ml-1">*</span>}
          </label>
          <div className="border-2 border-dashed border-gray-300 rounded-md p-4 text-center">
            <p className="text-gray-500">Choose from Media Library</p>
            <button className="mt-2 px-4 py-1 bg-blue-600 text-white rounded-md text-sm">
              Select Media
            </button>
          </div>
          {value && (
            <div className="mt-2 p-2 border rounded-md">
              <p className="text-sm">{value}</p>
            </div>
          )}
          {error && <p className="text-red-500 text-sm mt-1">{error}</p>}
        </div>
      );
      
    case 'relation':
      // In a real app, you'd fetch related content types and display them here
      return (
        <div className="mb-4">
          <label className="block text-sm font-medium mb-1">
            {field.label}
            {field.required && <span className="text-red-500 ml-1">*</span>}
          </label>
          <select
            value={value || ''}
            onChange={handleChange}
            className={`w-full p-2 border rounded-md ${error ? 'border-red-500' : 'border-gray-300'}`}
          >
            <option value="">Select a relation</option>
            <option value="1">Relation 1</option>
            <option value="2">Relation 2</option>
          </select>
          <div className="text-xs text-gray-500 mt-1">
            Would display related content entries here
          </div>
          {error && <p className="text-red-500 text-sm mt-1">{error}</p>}
        </div>
      );
      
    default:
      return (
        <div className="mb-4">
          <label className="block text-sm font-medium mb-1">
            {field.label}
            {field.required && <span className="text-red-500 ml-1">*</span>}
          </label>
          <Input
            type="text"
            value={value || ''}
            onChange={handleChange}
            placeholder={`Enter ${field.label.toLowerCase()}`}
            className={error ? 'border-red-500' : ''}
          />
          {error && <p className="text-red-500 text-sm mt-1">{error}</p>}
        </div>
      );
  }
}
