# MVP Plan: Headless CMS Module for Frappe Framework

## Introduction

This document outlines the Minimum Viable Product (MVP) plan for developing a headless CMS module for the Frappe Framework. The CMS module will allow users to create, manage, and deliver content through APIs, enabling front-end agnostic content delivery.

## Table of Contents
1. [Core Features](#core-features)
2. [Architecture Overview](#architecture-overview)
3. [Content Modeling](#content-modeling)
4. [Database Schema](#database-schema)
5. [API Endpoints](#api-endpoints)
6. [Admin Interface](#admin-interface)
7. [Implementation Timeline](#implementation-timeline)
8. [Future Roadmap](#future-roadmap)

## Core Features

Based on analysis of Strapi and other headless CMS platforms, the following core features are proposed for the MVP:

1. **Content Type Builder**: Allow users to define custom content types with various field types.
2. **Content Management**: Create, read, update, and delete content entries.
3. **Media Library**: Upload, manage, and use media assets within content.
4. **API Generation**: Automatically generate RESTful APIs for all content types.
5. **Role-Based Access Control**: Control who can access and manage content.
6. **User-friendly Admin Interface**: Leverage Frappe's UI components for content management.
7. **Basic Localization**: Support for multiple languages in content.

## Architecture Overview

The headless CMS module will be structured as a Frappe module with the following components:

```
cms/
├── cms/
│   ├── __init__.py
│   ├── api/
│   │   ├── __init__.py
│   │   ├── content.py
│   │   ├── types.py
│   │   └── assets.py
│   ├── doctype/
│   │   ├── content_type/
│   │   ├── content_field/
│   │   ├── content_entry/
│   │   ├── content_component/
│   │   └── cms_settings/
│   ├── public/
│   │   ├── js/
│   │   └── css/
│   ├── templates/
│   │   ├── includes/
│   │   └── pages/
│   ├── hooks.py
│   └── modules.txt
├── README.md
└── license.txt
```

## Content Modeling

The content modeling approach for the CMS module will be based on three primary concepts:

### 1. Content Types

Content Types represent the structure of content. For example, Blog Post, Product, Author, etc. Each Content Type will be defined as a DocType in Frappe with the following attributes:

- Name: Unique identifier for the content type
- API Name: Used in API endpoints (auto-generated from name)
- Description: Purpose of the content type
- Fields: Collection of fields that define the structure
- Options: Additional configuration options

### 2. Fields

Fields define the attributes of a Content Type. Each field will have:

- Type: The data type (text, rich text, number, date, media, relation, etc.)
- Label: Display name for the field
- API Key: Used in API responses (auto-generated from label)
- Required: Whether the field is mandatory
- Default Value: Initial value for the field
- Validations: Rules for field validation

### 3. Components

Components are reusable field groups that can be included in multiple Content Types. This allows for structured content reuse, similar to Strapi's Component concept.

### Field Types for MVP:

- **Text**: Single line text
- **Long Text**: Multi-line text
- **Rich Text**: WYSIWYG editor
- **Number**: Integer or decimal
- **Boolean**: True/false toggle
- **Date**: Date picker
- **Time**: Time picker
- **Date Time**: Combined date and time
- **Media**: Upload and link media files
- **Relation**: Reference to other content types
- **Email**: Validated email field
- **URL**: Validated URL field
- **JSON**: For storing structured data
- **Select**: Dropdown with predefined options
- **Color**: Color picker

## Database Schema

The CMS module will utilize Frappe's DocType system for data modeling. The core DocTypes will be:

### 1. Content Type
- name: String (Primary Key)
- label: String
- api_identifier: String
- description: Text
- is_single: Boolean (Single-type vs Collection-type)
- options: JSON (Advanced configuration)

### 2. Content Field
- name: String (Primary Key)
- content_type: Link to Content Type
- field_type: Select (Text, Number, etc.)
- label: String
- api_key: String
- required: Boolean
- unique: Boolean
- default_value: Text
- validations: JSON (Validation rules)
- component: Link to Content Component (if field is component type)
- order: Integer (Field ordering in UI)

### 3. Content Entry
- name: String (Primary Key)
- content_type: Link to Content Type
- data: JSON (Actual content data)
- status: Select (Draft, Published, Archived)
- created_by: Link to User
- created_at: DateTime
- updated_by: Link to User
- updated_at: DateTime
- published_at: DateTime
- locale: String (Language code)

### 4. Content Component
- name: String (Primary Key)
- label: String
- api_identifier: String
- description: Text
- is_repeatable: Boolean (Can be used multiple times)

### 5. CMS Settings
- name: String (Primary Key, always "CMS Settings")
- api_token_salt: String
- api_prefix: String
- media_folder: String
- allowed_mimetypes: Text
- default_locale: String
- supported_locales: Text

## API Endpoints

The CMS module will provide the following RESTful API endpoints:

### Content Types
- `GET /api/cms/content-types`: List all content types
- `GET /api/cms/content-types/{id}`: Get a specific content type
- `POST /api/cms/content-types`: Create a new content type (admin only)
- `PUT /api/cms/content-types/{id}`: Update a content type (admin only)
- `DELETE /api/cms/content-types/{id}`: Delete a content type (admin only)

### Content Entries
- `GET /api/cms/{content-type}`: List entries of a content type
- `GET /api/cms/{content-type}/{id}`: Get a specific entry
- `POST /api/cms/{content-type}`: Create a new entry
- `PUT /api/cms/{content-type}/{id}`: Update an entry
- `DELETE /api/cms/{content-type}/{id}`: Delete an entry

### Media
- `GET /api/cms/media`: List all media
- `GET /api/cms/media/{id}`: Get a specific media
- `POST /api/cms/media`: Upload media
- `DELETE /api/cms/media/{id}`: Delete media

### Components
- `GET /api/cms/components`: List all components
- `GET /api/cms/components/{id}`: Get a specific component

## Admin Interface

The admin interface will be built using Frappe's UI components and will include:

1. **Dashboard**
   - Overview of content
   - Recent activity
   - Quick actions

2. **Content Manager**
   - List of content entries by type
   - Filtering and sorting options
   - Bulk actions
   - Publishing workflow

3. **Content Type Builder**
   - Visual interface for defining content types
   - Field type selector
   - Drag-and-drop field ordering
   - Component creation and management

4. **Media Library**
   - Grid view of media files
   - Upload zone
   - Search and filter
   - Image editing capabilities

5. **Settings**
   - API configuration
   - Localization options
   - User permissions
   - Media settings

## Implementation Timeline

The MVP development will be organized into the following phases:

### Phase 1: Foundation (Weeks 1-2)
- Set up the module structure
- Create core DocTypes
- Implement basic API foundation
- Set up admin interface framework

### Phase 2: Content Modeling (Weeks 3-4)
- Implement content type builder
- Create field type system
- Develop component system
- Build content validation mechanism

### Phase 3: Content Management (Weeks 5-6)
- Create content entry interface
- Implement media library
- Develop content versioning
- Build publishing workflow

### Phase 4: API & Integration (Weeks 7-8)
- Finalize RESTful API endpoints
- Implement authentication and permissions
- Create API documentation
- Develop example integrations

### Phase 5: Testing & Refinement (Weeks 9-10)
- Comprehensive testing
- Performance optimization
- Bug fixes
- Documentation completion

## Future Roadmap

Features planned for future versions:

1. **GraphQL Support**: Alternative to REST API
2. **Advanced Workflows**: Content approval processes
3. **Versioning**: Track content changes over time
4. **Advanced Permissions**: Field-level permissions
5. **Content Templates**: Pre-defined content structures
6. **Webhooks**: Trigger external services on content changes
7. **Import/Export**: Content migration tools
8. **Content Preview**: Preview content before publishing
9. **Advanced Search**: Full-text search capabilities
10. **Analytics Integration**: Track content performance

---

This MVP plan provides a foundation for building a powerful headless CMS module for the Frappe Framework. By leveraging Frappe's existing capabilities and integrating modern CMS concepts from systems like Strapi, the module will offer a flexible and robust content management solution.
