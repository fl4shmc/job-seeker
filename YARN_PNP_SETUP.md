# Yarn PnP Setup Guide for Windows

## Overview

This guide explains how to configure Yarn PnP (Plug'n'Play) on Windows with Vite to avoid common issues.

## Key Windows-Specific Requirements

### 1. Project and Cache Must Be on Same Drive

- **Critical**: Your project directory and Yarn cache must be on the same drive (e.g., both on `E:`)
- If cache is on `C:` and project on `E:`, you'll encounter path resolution errors
- Solution: Use local cache (`enableGlobalCache: false` in `.yarnrc.yml`)

### 2. File Locking Issues

- Windows can lock executable files (`.exe`) when processes are running
- If you get `EPERM: operation not permitted` errors:
  - Close all Node.js processes (dev servers, build processes)
  - Close your IDE temporarily
  - Restart your terminal
  - Try again

## Configuration Files

### `.yarnrc.yml`

```yaml
# Enable PnP (default, so we don't specify nodeLinker)
# nodeLinker: node-modules  # Commented out to use PnP

# Use local cache (same drive as project) - CRITICAL for Windows
enableGlobalCache: false

# Allow flexible installs during development
enableImmutableInstalls: false
```

### `vite.config.ts`

```typescript
import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import { resolve } from 'path';
import { fileURLToPath } from 'url';

const __dirname = fileURLToPath(new URL('.', import.meta.url));

export default defineConfig({
  plugins: [react()],
  resolve: {
    // Preserve symlinks for PnP virtual links
    preserveSymlinks: true,
  },
  server: {
    fs: {
      // Allow access to Yarn cache and virtual links
      allow: [
        resolve(__dirname, '.'),
        resolve(__dirname, '.yarn'),
        // Windows cache location (if using global cache)
        ...(process.env.LOCALAPPDATA
          ? [resolve(process.env.LOCALAPPDATA, 'Yarn', 'Berry', 'cache')]
          : []),
      ],
    },
  },
  optimizeDeps: {
    exclude: [], // Add problematic packages here if needed
    esbuildOptions: {
      preserveSymlinks: true,
    },
  },
  build: {
    commonjsOptions: {
      transformMixedEsModules: true,
    },
  },
});
```

## Setup Steps

### Step 1: Clean Existing Installation

```powershell
# Stop all running Node processes
# Close dev servers, build processes, etc.

# Remove node_modules if it exists
Remove-Item -Recurse -Force node_modules -ErrorAction SilentlyContinue

# Remove .yarn/cache if you want a fresh start (optional)
# Remove-Item -Recurse -Force .yarn/cache -ErrorAction SilentlyContinue
```

### Step 2: Configure Yarn

Ensure `.yarnrc.yml` has the correct settings (see above).

### Step 3: Install Dependencies

```powershell
yarn install
```

### Step 4: Configure Your IDE

#### Visual Studio Code

```powershell
yarn dlx @yarnpkg/sdks vscode
```

This will:

- Generate TypeScript SDK
- Configure ESLint
- Set up proper IntelliSense for PnP

#### Other IDEs

- Check Yarn documentation for IDE-specific setup
- Most modern IDEs support PnP with proper configuration

### Step 5: Test the Setup

```powershell
yarn dev
```

## Troubleshooting

### Issue: "Cannot read file" errors with virtual links

**Solution**:

- Ensure `preserveSymlinks: true` in Vite config
- Check that cache and project are on the same drive
- Verify `server.fs.allow` includes Yarn cache paths

### Issue: "EPERM: operation not permitted"

**Solution**:

- Close all Node.js processes
- Close IDE
- Restart terminal
- Try deleting `node_modules` manually
- Run `yarn install` again

### Issue: Packages not found at runtime

**Solution**:

- Ensure `.pnp.cjs` and `.pnp.loader.mjs` exist
- Check that your entry point loads the PnP loader
- Verify `packageManager` field in `package.json` matches Yarn version

### Issue: TypeScript errors with PnP

**Solution**:

```powershell
yarn dlx @yarnpkg/sdks vscode
```

Then reload your IDE.

### Issue: Build tools don't recognize packages

**Solution**:

- Some tools may need to be "unplugged" (installed traditionally)
- Use `yarn unplug <package-name>` for problematic packages
- Or add them to `optimizeDeps.exclude` in Vite config

## Unplugging Packages

If a package doesn't work with PnP:

```powershell
yarn unplug <package-name>
```

This installs the package in `.yarn/unplugged/` in a more traditional way.

## Benefits of PnP

1. **Faster installs** - No copying files to node_modules
2. **Smaller disk usage** - Packages stored once in cache
3. **Deterministic** - Exact package versions guaranteed
4. **Faster startup** - No large node_modules trees to traverse
5. **Better security** - Prevents phantom dependencies

## When to Use node-modules Linker

Consider using `nodeLinker: node-modules` if:

- You have many tools that don't support PnP
- You're on Windows and experiencing persistent path issues
- Your team prefers the traditional approach
- You're using older build tools

## Additional Resources

- [Yarn PnP Documentation](https://yarnpkg.com/features/pnp)
- [Yarn PnP Troubleshooting](https://yarnpkg.com/getting-started/qa)
- [Vite + Yarn PnP](https://vite.dev/guide/dep-pre-bundling.html)
