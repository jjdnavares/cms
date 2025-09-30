import React, { useState, useEffect } from 'react';
import { Dialog, DialogContent, DialogHeader, DialogTitle } from '../../components/ui/dialog';
import { Button } from '../../components/ui/button';
import { LocalesList } from '../../components/localization/LocalesList';
import { LocaleForm } from '../../components/localization/LocaleForm';
import type { Locale, LocaleSettings } from '../../types';

export function LocalizationSettingsPage() {
  const [loading, setLoading] = useState(true);
  const [locales, setLocales] = useState<Locale[]>([]);
  const [settings, setSettings] = useState<LocaleSettings>({
    defaultLocale: 'en',
    availableLocales: ['en'],
    enforceDefaultLocale: true,
    automaticTranslation: false
  });
  
  const [isLocaleFormOpen, setIsLocaleFormOpen] = useState(false);
  const [editingLocale, setEditingLocale] = useState<Locale | undefined>(undefined);

  // Load locales and settings
  useEffect(() => {
    // In a real application, this would be an API call
    setLoading(true);
    
    // Mock data
    setTimeout(() => {
      const mockLocales: Locale[] = [
        {
          id: '1',
          name: 'English',
          code: 'en',
          isDefault: true,
          isActive: true,
          createdAt: '2025-09-01T00:00:00Z',
          updatedAt: '2025-09-01T00:00:00Z'
        },
        {
          id: '2',
          name: 'Spanish',
          code: 'es',
          isDefault: false,
          isActive: true,
          createdAt: '2025-09-01T00:00:00Z',
          updatedAt: '2025-09-01T00:00:00Z'
        },
        {
          id: '3',
          name: 'French',
          code: 'fr',
          isDefault: false,
          isActive: true,
          createdAt: '2025-09-01T00:00:00Z',
          updatedAt: '2025-09-01T00:00:00Z'
        },
        {
          id: '4',
          name: 'German',
          code: 'de',
          isDefault: false,
          isActive: false,
          createdAt: '2025-09-01T00:00:00Z',
          updatedAt: '2025-09-01T00:00:00Z'
        }
      ];
      
      const mockSettings: LocaleSettings = {
        defaultLocale: 'en',
        availableLocales: ['en', 'es', 'fr', 'de'],
        enforceDefaultLocale: true,
        automaticTranslation: false
      };
      
      setLocales(mockLocales);
      setSettings(mockSettings);
      setLoading(false);
    }, 800);
  }, []);

  // Handle locale form submission (add or edit)
  const handleLocaleSubmit = (locale: Partial<Locale>) => {
    if (editingLocale) {
      // Update existing locale
      setLocales(prev => prev.map(l => l.id === editingLocale.id ? { ...l, ...locale } : l));
    } else {
      // Add new locale
      const newLocale: Locale = {
        id: `locale-${Date.now()}`,
        name: locale.name || '',
        code: locale.code || '',
        isDefault: false,
        isActive: locale.isActive || true,
        createdAt: new Date().toISOString(),
        updatedAt: new Date().toISOString()
      };
      setLocales(prev => [...prev, newLocale]);
      
      // Update settings
      setSettings(prev => ({
        ...prev,
        availableLocales: [...prev.availableLocales, newLocale.code]
      }));
    }
    
    setIsLocaleFormOpen(false);
    setEditingLocale(undefined);
  };

  // Handle setting a locale as default
  const handleSetDefaultLocale = (localeId: string) => {
    const locale = locales.find(l => l.id === localeId);
    if (!locale) return;
    
    setLocales(prev => prev.map(l => ({
      ...l,
      isDefault: l.id === localeId
    })));
    
    setSettings(prev => ({
      ...prev,
      defaultLocale: locale.code
    }));
  };

  // Handle locale deletion
  const handleDeleteLocale = (localeId: string) => {
    const locale = locales.find(l => l.id === localeId);
    if (!locale || locale.isDefault) return;
    
    if (window.confirm(`Are you sure you want to delete the locale "${locale.name}"?`)) {
      setLocales(prev => prev.filter(l => l.id !== localeId));
      
      // Update settings
      setSettings(prev => ({
        ...prev,
        availableLocales: prev.availableLocales.filter(code => code !== locale.code)
      }));
    }
  };

  // Save settings
  const handleSaveSettings = () => {
    // In a real application, this would be an API call
    console.log('Saving settings:', settings);
    
    // Show success notification or feedback
    alert('Settings saved successfully!');
  };

  if (loading) {
    return (
      <div className="container mx-auto p-6 flex items-center justify-center h-64">
        <div className="text-center">
          <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-blue-700 mx-auto"></div>
          <p className="mt-2">Loading localization settings...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="container mx-auto p-6">
      <div className="flex justify-between items-center mb-6">
        <div>
          <h1 className="text-2xl font-bold">Localization Settings</h1>
          <p className="text-gray-500">Manage languages and translation settings</p>
        </div>
        <Button onClick={handleSaveSettings}>Save Settings</Button>
      </div>

      <div className="space-y-6">
        {/* General Settings */}
        <div className="bg-white p-6 rounded-md shadow-sm border border-gray-200">
          <h2 className="text-lg font-semibold mb-4">General Settings</h2>
          
          <div className="space-y-4">
            <div className="flex items-center">
              <input
                type="checkbox"
                id="enforceDefaultLocale"
                checked={settings.enforceDefaultLocale}
                onChange={(e) => {
                  setSettings(prev => ({
                    ...prev,
                    enforceDefaultLocale: e.target.checked
                  }));
                }}
                className="mr-2"
              />
              <label htmlFor="enforceDefaultLocale">
                Enforce default locale content
              </label>
              <span className="ml-2 text-xs text-gray-500">
                (Require all content to have a default locale version)
              </span>
            </div>
            
            <div className="flex items-center">
              <input
                type="checkbox"
                id="automaticTranslation"
                checked={settings.automaticTranslation}
                onChange={(e) => {
                  setSettings(prev => ({
                    ...prev,
                    automaticTranslation: e.target.checked
                  }));
                }}
                className="mr-2"
              />
              <label htmlFor="automaticTranslation">
                Enable automatic translation
              </label>
              <span className="ml-2 text-xs text-gray-500">
                (Use machine translation to generate initial translations)
              </span>
            </div>
            
            {settings.automaticTranslation && (
              <div className="ml-6 p-4 bg-gray-50 rounded-md">
                <label className="block text-sm font-medium mb-1">
                  Translation Service
                </label>
                <select
                  value={settings.translationService || ''}
                  onChange={(e) => {
                    setSettings(prev => ({
                      ...prev,
                      translationService: e.target.value
                    }));
                  }}
                  className="block w-full border-gray-300 rounded-md shadow-sm py-2 px-3"
                >
                  <option value="">Select a service</option>
                  <option value="google">Google Translate</option>
                  <option value="deepl">DeepL</option>
                  <option value="microsoft">Microsoft Translator</option>
                </select>
                <p className="text-xs text-gray-500 mt-1">
                  Additional configuration required in API settings
                </p>
              </div>
            )}
          </div>
        </div>
        
        {/* Locales List */}
        <LocalesList
          locales={locales}
          onAddLocale={() => {
            setEditingLocale(undefined);
            setIsLocaleFormOpen(true);
          }}
          onEditLocale={(locale) => {
            setEditingLocale(locale);
            setIsLocaleFormOpen(true);
          }}
          onDeleteLocale={handleDeleteLocale}
          onSetDefaultLocale={handleSetDefaultLocale}
        />
      </div>
      
      {/* Locale Form Dialog */}
      <Dialog open={isLocaleFormOpen} onOpenChange={setIsLocaleFormOpen}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>{editingLocale ? 'Edit Locale' : 'Add Locale'}</DialogTitle>
          </DialogHeader>
          <LocaleForm
            initialLocale={editingLocale}
            onSubmit={handleLocaleSubmit}
            onCancel={() => setIsLocaleFormOpen(false)}
          />
        </DialogContent>
      </Dialog>
    </div>
  );
}
