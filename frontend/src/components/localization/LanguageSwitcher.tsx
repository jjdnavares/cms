import React from 'react';
import { Check, Globe } from 'lucide-react';
import { Locale } from '../types/localization';

interface LanguageSwitcherProps {
  locales: Locale[];
  currentLocale: string;
  translationStatus: Record<string, number>; // Record of locale code to translation percentage
  onChange: (localeCode: string) => void;
}

export function LanguageSwitcher({ 
  locales, 
  currentLocale, 
  translationStatus, 
  onChange 
}: LanguageSwitcherProps) {
  const [isOpen, setIsOpen] = React.useState(false);
  
  // Find the current locale object
  const current = locales.find(locale => locale.code === currentLocale) || locales[0];
  
  // Toggle the dropdown
  const toggleDropdown = () => setIsOpen(!isOpen);
  
  // Handle click outside to close dropdown
  React.useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (isOpen && !(event.target as Element).closest('.language-switcher')) {
        setIsOpen(false);
      }
    };
    
    document.addEventListener('mousedown', handleClickOutside);
    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
    };
  }, [isOpen]);
  
  return (
    <div className="language-switcher relative">
      <button
        type="button"
        className="flex items-center space-x-2 bg-white border rounded-md px-3 py-2 text-sm hover:bg-gray-50"
        onClick={toggleDropdown}
      >
        <Globe size={16} className="text-gray-500" />
        <span>{current?.name || 'Select language'}</span>
        <svg
          className={`h-4 w-4 text-gray-500 transition-transform ${isOpen ? 'transform rotate-180' : ''}`}
          xmlns="http://www.w3.org/2000/svg"
          viewBox="0 0 20 20"
          fill="currentColor"
        >
          <path
            fillRule="evenodd"
            d="M5.293 7.293a1 1 0 011.414 0L10 10.586l3.293-3.293a1 1 0 111.414 1.414l-4 4a1 1 0 01-1.414 0l-4-4a1 1 0 010-1.414z"
            clipRule="evenodd"
          />
        </svg>
      </button>
      
      {isOpen && (
        <div className="absolute z-10 mt-1 w-48 bg-white border border-gray-200 rounded-md shadow-lg">
          <ul className="py-1">
            {locales.map((locale) => {
              const translationPercentage = translationStatus[locale.code] || 0;
              
              return (
                <li key={locale.code}>
                  <button
                    type="button"
                    className={`flex items-center justify-between w-full px-4 py-2 text-sm text-left ${
                      currentLocale === locale.code ? 'bg-gray-100' : 'hover:bg-gray-50'
                    }`}
                    onClick={() => {
                      onChange(locale.code);
                      setIsOpen(false);
                    }}
                  >
                    <div className="flex items-center">
                      <span className="mr-2">{locale.name}</span>
                      {locale.isDefault && (
                        <span className="text-xs bg-blue-100 text-blue-800 px-1.5 py-0.5 rounded">
                          Default
                        </span>
                      )}
                    </div>
                    
                    <div className="flex items-center">
                      {currentLocale === locale.code && <Check size={16} className="text-green-600 mr-1" />}
                      
                      {/* Translation progress indicator */}
                      <div className="h-2 w-8 bg-gray-200 rounded-full ml-1">
                        <div
                          className={`h-full rounded-full ${
                            translationPercentage >= 90
                              ? 'bg-green-500'
                              : translationPercentage >= 50
                              ? 'bg-yellow-500'
                              : 'bg-red-500'
                          }`}
                          style={{ width: `${translationPercentage}%` }}
                        />
                      </div>
                    </div>
                  </button>
                </li>
              );
            })}
          </ul>
        </div>
      )}
    </div>
  );
}
