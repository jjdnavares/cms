// Define types for API management

export interface ApiEndpoint {
  id: string;
  method: 'GET' | 'POST' | 'PUT' | 'DELETE';
  path: string;
  description: string;
  contentType?: string; // Related content type if applicable
  requiresAuthentication: boolean;
  parameters?: ApiParameter[];
}

export interface ApiParameter {
  name: string;
  type: 'path' | 'query' | 'body' | 'header';
  dataType: string; // e.g., 'string', 'number', 'boolean', 'object'
  required: boolean;
  description: string;
  defaultValue?: string;
}

export interface ApiResponse {
  status: number;
  description: string;
  exampleResponse: string;
}

export interface ApiSettings {
  prefix: string;
  apiTokenSalt: string;
  requiresAuthentication: boolean;
  defaultRateLimit: number;
}
