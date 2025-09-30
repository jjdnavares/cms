import React from 'react';
import { Link } from '@tanstack/react-router';
import { 
  Settings, Users, Globe, Key, Database, Server, FileText, 
  Upload, Mail, Bell, Shield 
} from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle } from '../../components/ui/card';

export function SettingsIndexPage() {
  const settingsCategories = [
    {
      title: 'General',
      icon: <Settings size={24} className="text-blue-600" />,
      description: 'Basic configuration settings for your CMS',
      link: '/settings',
    },
    {
      title: 'Roles & Permissions',
      icon: <Shield size={24} className="text-purple-600" />,
      description: 'Manage user roles and permissions',
      link: '/settings/roles',
    },
    {
      title: 'Localization',
      icon: <Globe size={24} className="text-green-600" />,
      description: 'Manage languages and translations',
      link: '/settings/localization',
    },
    {
      title: 'API Configuration',
      icon: <Server size={24} className="text-amber-600" />,
      description: 'Configure API settings and tokens',
      link: '/api',
    },
    {
      title: 'Database Settings',
      icon: <Database size={24} className="text-red-600" />,
      description: 'Database connection and settings',
      link: '/settings',
    },
    {
      title: 'Media Settings',
      icon: <Upload size={24} className="text-indigo-600" />,
      description: 'Configure media uploads and storage',
      link: '/settings',
    },
    {
      title: 'Users & Authentication',
      icon: <Users size={24} className="text-teal-600" />,
      description: 'Manage users and authentication',
      link: '/settings',
    },
    {
      title: 'Email Configuration',
      icon: <Mail size={24} className="text-cyan-600" />,
      description: 'Configure email settings and templates',
      link: '/settings',
    },
    {
      title: 'Webhooks',
      icon: <Bell size={24} className="text-pink-600" />,
      description: 'Configure webhooks and events',
      link: '/settings',
    },
    {
      title: 'Backups',
      icon: <FileText size={24} className="text-orange-600" />,
      description: 'Manage backups and exports',
      link: '/settings',
    },
    {
      title: 'API Keys',
      icon: <Key size={24} className="text-violet-600" />,
      description: 'Manage API keys and security',
      link: '/settings',
    },
  ];

  return (
    <div className="container mx-auto p-6">
      <div className="mb-6">
        <h1 className="text-2xl font-bold">Settings</h1>
        <p className="text-gray-500">Configure your CMS settings</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {settingsCategories.map((category, index) => (
          <Link key={index} to={category.link} className="hover:no-underline">
            <Card className="h-full hover:shadow-md transition-shadow cursor-pointer">
              <CardHeader className="flex items-center space-x-4 pb-2">
                <div className="p-2 rounded-md bg-gray-50">{category.icon}</div>
                <CardTitle className="text-lg">{category.title}</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-gray-600">{category.description}</p>
              </CardContent>
            </Card>
          </Link>
        ))}
      </div>
    </div>
  );
}
