import React, { useState } from 'react';
import { Button } from '../ui/button';
import { Input } from '../ui/input';
import type { Locale } from '../../types';

interface LocaleFormProps {
  initialLocale?: Locale;
  onSubmit: (locale: Partial<Locale>) => void;
  onCancel: () => void;
}

export function LocaleForm({ initialLocale, onSubmit, onCancel }: LocaleFormProps) {
  const [locale, setLocale] = useState<Partial<Locale>>({
    name: '',
    code: '',
    isActive: true,
    ...initialLocale
  });
  const [errors, setErrors] = useState<Record<string, string>>({});

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value, type, checked } = e.target;
    setLocale(prev => ({
      ...prev,
      [name]: type === 'checkbox' ? checked : value
    }));
    
    // Clear error for this field if it exists
    if (errors[name]) {
      setErrors(prev => {
        const newErrors = { ...prev };
        delete newErrors[name];
        return newErrors;
      });
    }
  };

  const validateForm = (): boolean => {
    const newErrors: Record<string, string> = {};
    
    if (!locale.name?.trim()) {
      newErrors.name = 'Name is required';
    }
    
    if (!locale.code?.trim()) {
      newErrors.code = 'Language code is required';
    } else if (!/^[a-z]{2,3}(-[A-Z]{2})?$/.test(locale.code)) {
      newErrors.code = 'Invalid format. Use ISO format like "en" or "en-US"';
    }
    
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!validateForm()) {
      return;
    }
    
    onSubmit(locale);
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      <div>
        <label className="block text-sm font-medium mb-1">
          Name <span className="text-red-500">*</span>
        </label>
        <Input
          name="name"
          value={locale.name || ''}
          onChange={handleInputChange}
          placeholder="e.g. English, Spanish, French"
          className={errors.name ? 'border-red-500' : ''}
        />
        {errors.name && <p className="text-red-500 text-sm mt-1">{errors.name}</p>}
      </div>
      
      <div>
        <label className="block text-sm font-medium mb-1">
          Language Code <span className="text-red-500">*</span>
        </label>
        <Input
          name="code"
          value={locale.code || ''}
          onChange={handleInputChange}
          placeholder="e.g. en, fr, es, en-US"
          className={errors.code ? 'border-red-500' : ''}
        />
        <p className="text-xs text-gray-500 mt-1">
          Use ISO language code (e.g., "en" for English, "fr" for French)
        </p>
        {errors.code && <p className="text-red-500 text-sm mt-1">{errors.code}</p>}
      </div>
      
      <div className="flex items-center">
        <input
          type="checkbox"
          id="isActive"
          name="isActive"
          checked={locale.isActive}
          onChange={handleInputChange}
          className="mr-2"
        />
        <label htmlFor="isActive" className="text-sm">
          Active
        </label>
      </div>
      
      <div className="pt-4 flex justify-end space-x-3">
        <Button type="button" variant="outline" onClick={onCancel}>
          Cancel
        </Button>
        <Button type="submit">
          {initialLocale ? 'Update Locale' : 'Add Locale'}
        </Button>
      </div>
    </form>
  );
}
