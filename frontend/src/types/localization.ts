// Define types for localization

export interface Locale {
  id: string;
  name: string;
  code: string;    // ISO language code (e.g., 'en', 'fr', 'es')
  isDefault: boolean;
  isActive: boolean;
  createdAt: string;
  updatedAt: string;
}

export interface LocaleSettings {
  defaultLocale: string;
  availableLocales: string[];
  enforceDefaultLocale: boolean;
  automaticTranslation: boolean;
  translationService?: string;
}

export interface LocalizedField {
  fieldName: string;
  isLocalized: boolean;
}

export interface TranslationStatus {
  locale: string;
  status: 'complete' | 'partial' | 'missing' | 'draft';
  progress: number; // Percentage of fields translated
}

export interface TranslationJob {
  id: string;
  entryId: string;
  contentType: string;
  sourceLocale: string;
  targetLocales: string[];
  status: 'pending' | 'processing' | 'completed' | 'failed';
  createdAt: string;
  completedAt?: string;
  error?: string;
}
