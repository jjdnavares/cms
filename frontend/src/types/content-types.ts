// Define types for Content Type Builder

export type FieldType = 
  | 'text'
  | 'long_text'
  | 'rich_text'
  | 'number'
  | 'boolean'
  | 'date'
  | 'time'
  | 'datetime'
  | 'media'
  | 'relation'
  | 'email'
  | 'url'
  | 'json'
  | 'select'
  | 'color';

export interface ContentField {
  id: string;
  name: string;
  type: FieldType;
  label: string;
  api_key: string;
  required: boolean;
  unique: boolean;
  default_value?: string | number | boolean;
  validations?: Record<string, any>;
  options?: string[];
  component_id?: string;
  order: number;
}

export interface ContentType {
  id: string;
  name: string;
  api_identifier: string;
  description?: string;
  is_single: boolean;
  options?: Record<string, any>;
  fields: ContentField[];
}

export interface ContentComponent {
  id: string;
  label: string;
  api_identifier: string;
  description?: string;
  is_repeatable: boolean;
  fields: ContentField[];
}

// Note: These are TypeScript interfaces and types that only exist during compile time
// and cannot be used as values in a default export
