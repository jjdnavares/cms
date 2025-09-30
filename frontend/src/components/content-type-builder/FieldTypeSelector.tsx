// Field type selector component
import type { FieldType } from '../../types/content-types';

interface FieldTypeSelectorProps {
  selectedType: FieldType;
  onChange: (type: FieldType) => void;
}

export function FieldTypeSelector({ selectedType, onChange }: FieldTypeSelectorProps) {
  const fieldTypes: { label: string; value: FieldType; icon: string }[] = [
    { label: 'Text', value: 'text', icon: '️️️️️️️️️️️️️️️️✏️' },
    { label: 'Long Text', value: 'long_text', icon: '📝' },
    { label: 'Rich Text', value: 'rich_text', icon: '📄' },
    { label: 'Number', value: 'number', icon: '🔢' },
    { label: 'Boolean', value: 'boolean', icon: '✅' },
    { label: 'Date', value: 'date', icon: '📅' },
    { label: 'Time', value: 'time', icon: '🕒' },
    { label: 'Date Time', value: 'datetime', icon: '📆' },
    { label: 'Media', value: 'media', icon: '🖼️' },
    { label: 'Relation', value: 'relation', icon: '🔗' },
    { label: 'Email', value: 'email', icon: '📧' },
    { label: 'URL', value: 'url', icon: '🔗' },
    { label: 'JSON', value: 'json', icon: '📊' },
    { label: 'Select', value: 'select', icon: '📋' },
    { label: 'Color', value: 'color', icon: '🎨' },
  ];

  return (
    <div className="p-4 border rounded-md">
      <h3 className="font-semibold mb-3">Field Type</h3>
      <div className="grid grid-cols-2 md:grid-cols-3 gap-3">
        {fieldTypes.map((type) => (
          <button
            key={type.value}
            className={`p-3 rounded-md border flex items-center ${
              selectedType === type.value ? 'bg-blue-100 border-blue-500' : 'hover:bg-gray-50'
            }`}
            onClick={() => onChange(type.value)}
          >
            <span className="mr-2 text-lg">{type.icon}</span>
            <span>{type.label}</span>
          </button>
        ))}
      </div>
    </div>
  );
}
