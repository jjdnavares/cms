import React from 'react';
import type { Permission, PermissionAction, PermissionSubject } from '../../types';

interface PermissionCheckboxProps {
  action: PermissionAction;
  subject: PermissionSubject;
  contentType?: string;
  isChecked: boolean;
  onChange: (checked: boolean) => void;
  disabled?: boolean;
}

export function PermissionCheckbox({
  action,
  subject,
  contentType,
  isChecked,
  onChange,
  disabled = false
}: PermissionCheckboxProps) {
  // Helper to get readable labels
  const getActionLabel = (action: PermissionAction) => {
    switch (action) {
      case 'create': return 'Create';
      case 'read': return 'View';
      case 'update': return 'Edit';
      case 'delete': return 'Delete';
      case 'publish': return 'Publish';
      case 'manage': return 'Manage';
      case 'configure': return 'Configure';
      default: return action.charAt(0).toUpperCase() + action.slice(1);
    }
  };

  const getSubjectLabel = (subject: PermissionSubject, contentType?: string) => {
    switch (subject) {
      case 'content-type': return 'Content Types';
      case 'entry': return contentType ? `${contentType} Entries` : 'Content Entries';
      case 'media': return 'Media';
      case 'user': return 'Users';
      case 'role': return 'Roles';
      case 'api': return 'API';
      case 'settings': return 'Settings';
      default: return subject.charAt(0).toUpperCase() + subject.slice(1);
    }
  };

  const label = `${getActionLabel(action)} ${getSubjectLabel(subject, contentType)}`;

  return (
    <div className="flex items-center">
      <input
        type="checkbox"
        id={`perm-${action}-${subject}${contentType ? '-' + contentType : ''}`}
        checked={isChecked}
        onChange={(e) => onChange(e.target.checked)}
        disabled={disabled}
        className="mr-2 h-4 w-4 rounded border-gray-300 text-blue-600 focus:ring-blue-500"
      />
      <label 
        htmlFor={`perm-${action}-${subject}${contentType ? '-' + contentType : ''}`}
        className={`text-sm ${disabled ? 'text-gray-400' : 'text-gray-700'}`}
      >
        {label}
      </label>
    </div>
  );
}
