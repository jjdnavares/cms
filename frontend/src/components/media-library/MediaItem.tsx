// Media item component for displaying media assets
import type { MediaAsset } from '../types/media';
import { File, FileVideo, FileAudio, FileText, MoreVertical } from 'lucide-react';
import { formatBytes } from '../../lib/utils';

interface MediaItemProps {
  asset: MediaAsset;
  isSelected?: boolean;
  onClick?: () => void;
  onSelect?: () => void;
}

export function MediaItem({ asset, isSelected, onClick, onSelect }: MediaItemProps) {
  // Helper to determine which icon to show for non-image files
  const getFileIcon = () => {
    if (asset.type === 'video') return <FileVideo className="h-8 w-8 text-blue-500" />;
    if (asset.type === 'audio') return <FileAudio className="h-8 w-8 text-green-500" />;
    if (asset.type === 'document') return <FileText className="h-8 w-8 text-amber-500" />;
    return <File className="h-8 w-8 text-gray-500" />;
  };
  
  // Format the file size for display (e.g., 1.2 MB)
  const fileSize = formatBytes(asset.size);
  
  // Get file extension from the asset
  const fileExtension = asset.ext.startsWith('.') ? asset.ext.substring(1) : asset.ext;

  return (
    <div 
      className={`relative bg-white border rounded-md overflow-hidden hover:shadow-md transition-shadow cursor-pointer ${
        isSelected ? 'ring-2 ring-blue-500 border-blue-500' : 'ring-0'
      }`}
      onClick={onClick}
    >
      {/* Selection checkbox */}
      <div className="absolute top-2 left-2 z-10">
        <input 
          type="checkbox" 
          className="h-4 w-4" 
          checked={isSelected}
          onChange={(e) => {
            e.stopPropagation();
            if (onSelect) onSelect();
          }}
        />
      </div>
      
      {/* Actions menu */}
      <div className="absolute top-2 right-2 z-10">
        <button 
          className="text-gray-500 hover:text-gray-700 p-1 rounded-full hover:bg-gray-100"
          onClick={(e) => {
            e.stopPropagation();
            // Toggle actions menu
          }}
        >
          <MoreVertical className="h-4 w-4" />
        </button>
      </div>

      {/* Media preview */}
      <div className="h-32 bg-gray-100 flex items-center justify-center">
        {asset.type === 'image' ? (
          <img
            src={asset.url}
            alt={asset.alternativeText || asset.name}
            className="max-h-full max-w-full object-contain"
            loading="lazy"
          />
        ) : (
          <div className="flex flex-col items-center justify-center">
            {getFileIcon()}
            <span className="mt-2 px-2 py-1 bg-gray-200 rounded text-xs uppercase">{fileExtension}</span>
          </div>
        )}
      </div>
      
      {/* File info */}
      <div className="p-3">
        <div className="truncate text-sm font-medium">{asset.name}</div>
        <div className="text-xs text-gray-500 mt-1 flex justify-between">
          <span>{fileSize}</span>
          <span>{new Date(asset.createdAt).toLocaleDateString()}</span>
        </div>
      </div>
    </div>
  );
}
