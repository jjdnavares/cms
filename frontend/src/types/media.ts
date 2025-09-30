// Define types for Media Library

export type MediaType = 'image' | 'video' | 'audio' | 'document' | 'other';

export interface MediaAsset {
  id: string;
  name: string;
  alternativeText?: string;
  caption?: string;
  width?: number;
  height?: number;
  formats?: Record<string, MediaFormat>;
  hash: string;
  ext: string; // File extension
  mime: string; // MIME type
  size: number; // Size in bytes
  url: string;
  previewUrl?: string;
  provider: string;
  createdAt: string;
  updatedAt: string;
  type: MediaType;
  tags?: string[];
}

export interface MediaFormat {
  name: string; // e.g. thumbnail, small, medium, large
  hash: string;
  ext: string;
  mime: string;
  width: number;
  height: number;
  size: number;
  url: string;
}

export interface MediaFolder {
  id: string;
  name: string;
  path: string;
  parentId?: string;
  createdAt: string;
  updatedAt: string;
}

export interface MediaFilters {
  type?: MediaType[];
  search?: string;
  folderId?: string;
  tags?: string[];
  createdAt?: {
    $gt?: string;
    $lt?: string;
  };
}

export interface MediaPagination {
  page: number;
  pageSize: number;
  total: number;
}
