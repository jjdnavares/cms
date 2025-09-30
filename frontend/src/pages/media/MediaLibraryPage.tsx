import React, { useState, useEffect } from 'react';
import { Search, Filter, FolderPlus, Upload as UploadIcon, Grid2X2, List, Trash2 } from 'lucide-react';
import { Button } from '../../components/ui/button';
import { Input } from '../../components/ui/input';
import { MediaItem } from '../../components/media-library/MediaItem';
import { MediaUpload } from '../../components/media-library/MediaUpload';
import { Dialog, DialogContent, DialogHeader, DialogTitle } from '../../components/ui/dialog';
import type { MediaAsset, MediaType } from '../types/media';

export function MediaLibraryPage() {
  const [assets, setAssets] = useState<MediaAsset[]>([]);
  const [selectedAssets, setSelectedAssets] = useState<string[]>([]);
  const [searchTerm, setSearchTerm] = useState('');
  const [isUploadOpen, setIsUploadOpen] = useState(false);
  const [viewMode, setViewMode] = useState<'grid' | 'list'>('grid');
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  // Fetch media assets
  useEffect(() => {
    // In a real application, this would be an API call
    setLoading(true);
    
    // Mock data
    setTimeout(() => {
      const mockAssets: MediaAsset[] = [
        {
          id: '1',
          name: 'product-image.jpg',
          alternativeText: 'Product Image',
          hash: 'product_image_123',
          ext: '.jpg',
          mime: 'image/jpeg',
          size: 245000,
          url: 'https://images.unsplash.com/photo-1505740420928-5e560c06d30e',
          provider: 'local',
          createdAt: '2025-09-15T10:30:00Z',
          updatedAt: '2025-09-15T10:30:00Z',
          type: 'image',
          width: 1200,
          height: 800
        },
        {
          id: '2',
          name: 'company-brochure.pdf',
          hash: 'company_brochure_456',
          ext: '.pdf',
          mime: 'application/pdf',
          size: 3500000,
          url: '/documents/company-brochure.pdf',
          provider: 'local',
          createdAt: '2025-09-14T15:20:00Z',
          updatedAt: '2025-09-14T15:20:00Z',
          type: 'document'
        },
        {
          id: '3',
          name: 'promotional-video.mp4',
          hash: 'promo_video_789',
          ext: '.mp4',
          mime: 'video/mp4',
          size: 25000000,
          url: '/videos/promotional-video.mp4',
          provider: 'local',
          createdAt: '2025-09-13T09:45:00Z',
          updatedAt: '2025-09-13T09:45:00Z',
          type: 'video'
        }
      ];
      
      setAssets(mockAssets);
      setLoading(false);
    }, 800);
  }, []);

  // Handle file upload
  const handleUpload = (files: File[]) => {
    console.log('Uploading files:', files);
    
    // In a real application, this would be an API call to upload the files
    // For now, we'll just simulate adding them to the assets list
    const newAssets = files.map((file, index) => {
      const id = `new-${Date.now()}-${index}`;
      const isImage = file.type.startsWith('image/');
      const isVideo = file.type.startsWith('video/');
      const isAudio = file.type.startsWith('audio/');
      
      let type: MediaType = 'other';
      if (isImage) type = 'image';
      else if (isVideo) type = 'video';
      else if (isAudio) type = 'audio';
      else if (file.type.includes('pdf') || file.type.includes('document')) type = 'document';
      
      const asset: MediaAsset = {
        id,
        name: file.name,
        hash: id,
        ext: `.${file.name.split('.').pop() || ''}`,
        mime: file.type,
        size: file.size,
        url: isImage ? URL.createObjectURL(file) : '',
        provider: 'local',
        createdAt: new Date().toISOString(),
        updatedAt: new Date().toISOString(),
        type
      };
      
      if (isImage) {
        // For images, we can get dimensions
        const img = new Image();
        img.src = URL.createObjectURL(file);
        img.onload = () => {
          asset.width = img.width;
          asset.height = img.height;
        };
      }
      
      return asset;
    });
    
    setAssets(prev => [...newAssets, ...prev]);
    setIsUploadOpen(false);
  };

  // Filter assets based on search term
  const filteredAssets = assets.filter(asset => 
    asset.name.toLowerCase().includes(searchTerm.toLowerCase())
  );

  // Toggle asset selection
  const toggleAssetSelection = (assetId: string) => {
    setSelectedAssets(prev => {
      if (prev.includes(assetId)) {
        return prev.filter(id => id !== assetId);
      } else {
        return [...prev, assetId];
      }
    });
  };

  // Delete selected assets
  const deleteSelectedAssets = () => {
    setAssets(prev => prev.filter(asset => !selectedAssets.includes(asset.id)));
    setSelectedAssets([]);
  };

  if (loading) {
    return (
      <div className="container mx-auto p-6 flex items-center justify-center h-64">
        <div className="text-center">
          <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-blue-700 mx-auto"></div>
          <p className="mt-2">Loading media library...</p>
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="container mx-auto p-6">
        <div className="bg-red-100 border border-red-400 text-red-700 px-4 py-3 rounded">
          <p>Error: {error}</p>
        </div>
      </div>
    );
  }

  return (
    <div className="container mx-auto p-6">
      <div className="flex justify-between items-center mb-6">
        <h1 className="text-2xl font-bold">Media Library</h1>
        <div className="flex space-x-2">
          <Button onClick={() => setIsUploadOpen(true)}>
            <UploadIcon size={16} className="mr-2" />
            Upload
          </Button>
          <Button variant="outline">
            <FolderPlus size={16} className="mr-2" />
            New Folder
          </Button>
        </div>
      </div>

      {/* Filters and search */}
      <div className="bg-white p-4 rounded-md shadow-sm border border-gray-200 mb-6">
        <div className="flex justify-between items-center">
          <div className="flex items-center space-x-4">
            <div className="relative w-64">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" size={18} />
              <Input
                className="pl-10"
                placeholder="Search media..."
                value={searchTerm}
                onChange={e => setSearchTerm(e.target.value)}
              />
            </div>
            <Button variant="outline">
              <Filter size={16} className="mr-2" />
              Filters
            </Button>
          </div>
          
          <div className="flex items-center space-x-2">
            <div className="flex items-center border rounded-md overflow-hidden">
              <button
                className={`p-2 ${viewMode === 'grid' ? 'bg-blue-50 text-blue-600' : 'bg-white text-gray-500'}`}
                onClick={() => setViewMode('grid')}
              >
                <Grid2X2 size={18} />
              </button>
              <button
                className={`p-2 ${viewMode === 'list' ? 'bg-blue-50 text-blue-600' : 'bg-white text-gray-500'}`}
                onClick={() => setViewMode('list')}
              >
                <List size={18} />
              </button>
            </div>
            
            {selectedAssets.length > 0 && (
              <Button variant="outline" className="text-red-500" onClick={deleteSelectedAssets}>
                <Trash2 size={16} className="mr-2" />
                Delete ({selectedAssets.length})
              </Button>
            )}
          </div>
        </div>
      </div>

      {/* Media grid */}
      {filteredAssets.length === 0 ? (
        <div className="bg-white p-8 rounded-md shadow-sm border border-gray-200 text-center">
          {assets.length === 0 ? (
            <div className="py-8">
              <p className="text-gray-500 mb-4">No media assets found. Upload your first asset now.</p>
              <Button onClick={() => setIsUploadOpen(true)}>
                <UploadIcon size={16} className="mr-2" />
                Upload Media
              </Button>
            </div>
          ) : (
            <p className="text-gray-500 py-4">No media assets match your search criteria.</p>
          )}
        </div>
      ) : (
        <div className={viewMode === 'grid' ? 'grid grid-cols-2 md:grid-cols-4 lg:grid-cols-6 gap-4' : 'space-y-2'}>
          {filteredAssets.map(asset => (
            <MediaItem
              key={asset.id}
              asset={asset}
              isSelected={selectedAssets.includes(asset.id)}
              onClick={() => {}} // In a real app, this would open the asset details
              onSelect={() => toggleAssetSelection(asset.id)}
            />
          ))}
        </div>
      )}
      
      {/* Upload dialog */}
      <Dialog open={isUploadOpen} onOpenChange={setIsUploadOpen}>
        <DialogContent className="sm:max-w-md">
          <DialogHeader>
            <DialogTitle>Upload Media</DialogTitle>
          </DialogHeader>
          <div className="p-4">
            <MediaUpload onUpload={handleUpload} />
          </div>
        </DialogContent>
      </Dialog>
    </div>
  );
}
