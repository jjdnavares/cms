// Component for displaying a list of content type fields
import type { ContentField } from '../types/content-types';
import { Card, CardContent } from '../ui/card';
import { Button } from '../ui/button';
import { Pencil, Trash2, GripVertical } from 'lucide-react';

interface FieldListProps {
  fields: ContentField[];
  onEditField: (field: ContentField) => void;
  onDeleteField: (fieldId: string) => void;
  onReorderField?: (sourceIndex: number, destinationIndex: number) => void;
}

export function FieldList({ fields, onEditField, onDeleteField, onReorderField }: FieldListProps) {
  if (fields.length === 0) {
    return (
      <div className="p-8 text-center border border-dashed rounded-md bg-gray-50">
        <p className="text-gray-500">No fields have been added yet. Add your first field to get started.</p>
      </div>
    );
  }

  // Helper function to get an icon for field types
  const getFieldTypeIcon = (type: string): string => {
    const icons: Record<string, string> = {
      text: '✏️',
      long_text: '📝',
      rich_text: '📄',
      number: '🔢',
      boolean: '✅',
      date: '📅',
      time: '🕒',
      datetime: '📆',
      media: '🖼️',
      relation: '🔗',
      email: '📧',
      url: '🔗',
      json: '📊',
      select: '📋',
      color: '🎨',
    };

    return icons[type] || '❓';
  };

  return (
    <div className="space-y-3">
      {fields.map((field) => (
        <Card key={field.id} className="border border-gray-200">
          <CardContent className="p-4">
            <div className="flex items-center justify-between">
              <div className="flex items-center">
                {onReorderField && (
                  <div className="cursor-move mr-2 text-gray-400">
                    <GripVertical size={16} />
                  </div>
                )}
                <div className="mr-3">{getFieldTypeIcon(field.type)}</div>
                <div>
                  <div className="font-medium">{field.label}</div>
                  <div className="text-xs text-gray-500">{field.api_key} • {field.type}</div>
                </div>
              </div>
              <div className="flex items-center space-x-2">
                <Button size="icon" variant="ghost" onClick={() => onEditField(field)}>
                  <Pencil size={16} />
                </Button>
                <Button 
                  size="icon" 
                  variant="ghost" 
                  onClick={() => onDeleteField(field.id)}
                  className="text-red-500 hover:text-red-700 hover:bg-red-50"
                >
                  <Trash2 size={16} />
                </Button>
              </div>
            </div>
          </CardContent>
        </Card>
      ))}
    </div>
  );
}
