#!/bin/bash

# Fix imports by removing .ts extension
find src -name "*.tsx" -o -name "*.ts" | xargs grep -l "from '.*types/.*\.ts'" | while read file; do
  sed -i "s/from '\(\.\.\/\)*types\/\([^']*\)\.ts'/from '\1types\/\2'/g" "$file"
done

echo "Fixed imports in all files"
