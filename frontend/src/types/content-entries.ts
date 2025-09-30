// Define types for Content Entries

import type { ContentType, ContentField } from './content-types';

export interface ContentEntry {
  id: string;
  contentType: string; // ID of the content type
  data: Record<string, any>; // The actual content data
  status: 'draft' | 'published' | 'archived';
  createdBy: string;
  createdAt: string;
  updatedBy?: string;
  updatedAt?: string;
  publishedAt?: string;
  locale: string;
}

export interface ContentEntryFormData {
  [key: string]: any;
}

// For displaying in lists
export interface ContentTypeWithCount {
  id: string;
  name: string;
  apiIdentifier: string;
  count: number;
  isSingle: boolean;
}
