# Importing Guidelines for CMS Frontend

This document provides guidance on the correct way to import modules in this project to avoid common errors.

## TypeScript Import Guidelines

### Module Resolution

This project uses the TypeScript `"moduleResolution": "bundler"` setting with `"allowImportingTsExtensions": true` in the `tsconfig.app.json` configuration.

### Importing Type Files

When importing from TypeScript type files:

1. **DO NOT** include the `.ts` extension in import statements:

   ```typescript
   // CORRECT
   import { ApiEndpoint } from '../../types/api';
   import type { ContentType } from '../../types/content-types';

   // INCORRECT - Will cause runtime errors
   import { ApiEndpoint } from '../../types/api.ts';
   import type { ContentType } from '../../types/content-types.ts';
   ```

2. Use relative imports for files within the project:
   ```typescript
   import { Button } from '../../components/ui/button';
   ```

3. The project has an alias for the `src` directory as `@`, which can be used for imports:
   ```typescript
   import { ApiEndpoint } from '@/types/api';
   ```

### Common Errors

If you see an error like:

```
Uncaught SyntaxError: The requested module '/src/types/api.ts' does not provide an export named 'ApiEndpoint'
```

Check that you're not including the `.ts` extension in your import statements.

## Troubleshooting

If you encounter import issues after adding new files or components:
1. Ensure proper import syntax without file extensions for TypeScript files
2. Restart the development server
3. Clear your browser cache if necessary

## Additional Resources

For more information, refer to:
- [TypeScript Module Resolution Documentation](https://www.typescriptlang.org/docs/handbook/module-resolution.html)
- [Vite Import and Alias Resolution](https://vitejs.dev/guide/features.html#typescript)
