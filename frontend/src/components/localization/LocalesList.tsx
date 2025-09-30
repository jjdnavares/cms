import React from 'react';
import { Plus, Edit, Trash2, Check } from 'lucide-react';
import { Button } from '../ui/button';
import type { Locale } from '../../types';

interface LocalesListProps {
  locales: Locale[];
  onAddLocale: () => void;
  onEditLocale: (locale: Locale) => void;
  onDeleteLocale: (localeId: string) => void;
  onSetDefaultLocale: (localeId: string) => void;
}

export function LocalesList({ 
  locales, 
  onAddLocale, 
  onEditLocale, 
  onDeleteLocale, 
  onSetDefaultLocale 
}: LocalesListProps) {
  return (
    <div className="bg-white rounded-md shadow-sm border border-gray-200">
      <div className="p-4 border-b flex justify-between items-center">
        <h2 className="font-medium">Available Locales</h2>
        <Button onClick={onAddLocale}>
          <Plus size={16} className="mr-2" />
          Add Locale
        </Button>
      </div>
      
      {locales.length === 0 ? (
        <div className="p-8 text-center text-gray-500">
          No locales configured yet. Add your first locale to get started.
        </div>
      ) : (
        <div className="overflow-x-auto">
          <table className="min-w-full divide-y divide-gray-200">
            <thead className="bg-gray-50">
              <tr>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Name
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Code
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Status
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Default
                </th>
                <th className="px-6 py-3 text-right text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Actions
                </th>
              </tr>
            </thead>
            <tbody className="bg-white divide-y divide-gray-200">
              {locales.map(locale => (
                <tr key={locale.id} className="hover:bg-gray-50">
                  <td className="px-6 py-4 whitespace-nowrap text-sm font-medium">
                    {locale.name}
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm">
                    {locale.code}
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm">
                    {locale.isActive ? (
                      <span className="px-2 py-1 bg-green-100 text-green-800 rounded-full text-xs">
                        Active
                      </span>
                    ) : (
                      <span className="px-2 py-1 bg-gray-100 text-gray-800 rounded-full text-xs">
                        Inactive
                      </span>
                    )}
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm">
                    {locale.isDefault ? (
                      <Check size={16} className="text-green-500" />
                    ) : (
                      <Button
                        variant="ghost" 
                        size="sm"
                        onClick={() => onSetDefaultLocale(locale.id)}
                        className="text-blue-600"
                      >
                        Set as Default
                      </Button>
                    )}
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-right text-sm font-medium">
                    <Button 
                      variant="ghost" 
                      size="sm"
                      onClick={() => onEditLocale(locale)}
                      className="mr-2"
                    >
                      <Edit size={16} />
                    </Button>
                    <Button 
                      variant="ghost" 
                      size="sm"
                      onClick={() => onDeleteLocale(locale.id)}
                      className="text-red-500"
                      disabled={locale.isDefault}
                    >
                      <Trash2 size={16} />
                    </Button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
}
