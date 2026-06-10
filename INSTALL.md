# KYC React Plugin - Installation Guide

## Installation Methods

Choose the installation method that best fits your workflow:

### Method 1: From Local File System (Development)

#### Option A: Direct Local Installation

If you have the `kyc-react` folder locally (e.g., monorepo or same machine):

```bash
# In your project directory
npm install /path/to/kyc-react

# Example
npm install ../kyc-react
npm install /home/user/projects/kyc-react
npm install C:\Users\user\projects\kyc-react  # Windows
```

**Pros:**
- Instant updates when you change the library
- No build/publish step needed
- Perfect for monorepos

**Cons:**
- Path-based dependency (may break if moved)
- Not ideal for distributed teams

#### Option B: Link (Development with Live Changes)

Create a symbolic link for instant hot-reload development:

```bash
# In the kyc-react directory
cd /media/m4rc/Ps/kyc_service/kyc-react
npm link

# In your project directory
npm link kyc-react

# To unlink later
npm unlink kyc-react
cd /media/m4rc/Ps/kyc_service/kyc-react
npm unlink
```

**Usage:**
```typescript
import { useKYCClient, useFullKYC } from 'kyc-react';
```

**Pros:**
- Live code changes without re-install
- Perfect for active development
- Monorepo-friendly

**Cons:**
- Only works on same machine
- Can cause issues if paths change

#### Option C: Tarball (Shareable Package)

Build a tarball that can be distributed:

```bash
# In kyc-react directory
npm install  # Install dependencies first
npm run build  # Build TypeScript

# Create tarball
tar -czf kyc-react-v1.0.0.tar.gz --exclude node_modules --exclude dist .

# In your project directory
npm install /path/to/kyc-react-v1.0.0.tar.gz
```

Or with npm:

```bash
npm pack  # Creates kyc-react-1.0.0.tgz

# Install elsewhere
npm install /path/to/kyc-react-1.0.0.tgz
```

**Pros:**
- Portable package
- Easy to share via email/cloud storage
- Works on any machine

**Cons:**
- Need to rebuild after changes
- Larger file size

---

### Method 2: From GitHub

#### Option A: Install from GitHub Repository (Direct)

If the repository is on GitHub:

```bash
npm install github:username/kyc-service#kyc-react
```

**Requirements:**
- GitHub account (or public repo)
- Repository must be public OR you have access

#### Option B: Install from GitHub with SSH (Recommended for Private Repos)

```bash
# Using SSH (you need SSH key configured)
npm install git+ssh://git@github.com:username/kyc-service.git#kyc-react

# Or using shorthand
npm install github:username/kyc-service/kyc-react
```

#### Option C: Install from Specific Branch or Tag

```bash
# From branch
npm install github:username/kyc-service#main:kyc-react

# From tag
npm install github:username/kyc-service#v1.0.0:kyc-react

# From commit hash
npm install github:username/kyc-service#abc123:kyc-react
```

#### Option D: Install from Git Clone (With Subpath)

```bash
# Clone the entire repository
git clone https://github.com/username/kyc-service.git

# Install from local clone
npm install ./kyc-service/kyc-react
```

**In package.json:**
```json
{
  "dependencies": {
    "kyc-react": "github:username/kyc-service#kyc-react"
  }
}
```

**Pros:**
- Always latest from source
- Version control friendly
- No npm publish needed

**Cons:**
- Requires GitHub access
- Slower installation (clones entire repo)
- No version pinning (unless using tags)

#### Option E: GitHub with Version Pinning (Best Practice)

Tag releases in GitHub, then install from tag:

```bash
# Create a release tag in the kyc-react folder
git tag -a kyc-react-v1.0.0 -m "Release KYC React v1.0.0"
git push origin kyc-react-v1.0.0

# Install
npm install github:username/kyc-service#kyc-react-v1.0.0
```

**In package.json:**
```json
{
  "dependencies": {
    "kyc-react": "github:username/kyc-service#kyc-react-v1.0.0"
  }
}
```

---

### Method 3: From npm Registry (When Published)

Once the package is published to npm:

```bash
npm install kyc-react
```

Or specify version:

```bash
npm install kyc-react@1.0.0
npm install kyc-react@latest
```

**In package.json:**
```json
{
  "dependencies": {
    "kyc-react": "^1.0.0"
  }
}
```

---

## Setup Instructions

### Step 1: Install the Package

Choose one method from above and install:

```bash
# Example: Local file system
npm install ../kyc-react

# Or: GitHub
npm install github:yourusername/kyc-service#kyc-react

# Or: npm registry (once published)
npm install kyc-react
```

### Step 2: Install Dependencies

The package has peer dependencies that must be installed:

```bash
npm install react@>=18.0.0 react-dom@>=18.0.0
```

### Step 3: Configure TypeScript (Optional)

If using TypeScript, ensure your `tsconfig.json` includes:

```json
{
  "compilerOptions": {
    "target": "ES2020",
    "module": "ESNext",
    "lib": ["ES2020", "DOM"],
    "declaration": true,
    "esModuleInterop": true,
    "skipLibCheck": true,
    "strict": true,
    "moduleResolution": "node"
  }
}
```

### Step 4: Build the Package (If Installing from Source)

```bash
# In kyc-react directory
npm install
npm run build

# This generates dist/ with compiled JavaScript
```

### Step 5: Verify Installation

Test that it works:

```tsx
import { KYCClient, useFullKYC } from 'kyc-react';

function App() {
  const client = new KYCClient({ baseUrl: 'https://api.example.com' });
  const { verify, loading, error } = useFullKYC(client);

  return <div>KYC Component</div>;
}

export default App;
```

---

## Troubleshooting

### Issue: "Module not found" Error

```
Cannot find module 'kyc-react'
```

**Solutions:**
```bash
# Clear npm cache
npm cache clean --force

# Reinstall
npm install

# Or reinstall the specific package
npm install kyc-react@latest
```

### Issue: Peer Dependency Not Installed

```
npm WARN kyc-react requires react@>=18.0.0
```

**Solution:**
```bash
npm install react@18 react-dom@18
```

### Issue: TypeScript Type Errors

```
Cannot find type definitions for 'kyc-react'
```

**Solution:**
```bash
# Types are included, clear TypeScript cache
rm -rf node_modules/.cache
npm install
npx tsc --noEmit  # Verify types
```

### Issue: Local Path Installation Breaks After Move

```
npm ERR! ERESOLVE unable to resolve dependency tree
```

**Solution:**
Use npm link instead:

```bash
# Setup
cd /path/to/kyc-react
npm link

# In your project
npm link kyc-react
```

### Issue: Git Installation Fails

```
npm ERR! git rev-list --left-right --count origin/main...origin/main
```

**Solutions:**
```bash
# Ensure you have git installed
git --version

# Configure GitHub credentials
git config --global user.email "your-email@example.com"
git config --global user.name "Your Name"

# For private repos, set up SSH
ssh-keygen -t ed25519
# Add public key to GitHub Settings → SSH Keys

# Then use SSH URL
npm install git+ssh://git@github.com:username/kyc-service.git#kyc-react
```

### Issue: Version Conflicts

```
npm ERR! peer react@17.0.0 conflicts with react@18.0.0
```

**Solution:**
Update React to a compatible version:

```bash
npm install react@18 react-dom@18
```

---

## Project Structure After Installation

```
your-project/
├── node_modules/
│   └── kyc-react/
│       ├── dist/           # Compiled JavaScript
│       ├── src/            # TypeScript sources
│       ├── package.json
│       └── README.md
├── src/
│   ├── App.tsx
│   └── components/
│       └── KYCFlow.tsx
├── package.json
├── tsconfig.json
└── .gitignore
```

---

## Usage After Installation

### Basic Example

```tsx
import React from 'react';
import { useKYCClient, useFullKYC } from 'kyc-react';

export function KYCComponent() {
  const client = useKYCClient({
    baseUrl: 'https://api.example.com',
    timeout: 60000,
  });

  const { loading, error, result, verify } = useFullKYC(client);

  const handleVerify = async (idFile: File, selfieFile: File) => {
    try {
      const result = await verify({
        idDocument: idFile,
        selfie: selfieFile,
        userId: 'user-123',
      });
      console.log('Verified:', result.verified);
    } catch (err) {
      console.error('Verification failed:', err);
    }
  };

  return (
    <div>
      <button onClick={() => handleVerify(idFile, selfieFile)}>
        {loading ? 'Verifying...' : 'Start Verification'}
      </button>
      {error && <p style={{ color: 'red' }}>{error.message}</p>}
      {result && <p>{result.verified ? '✓ Verified!' : '✗ Not verified'}</p>}
    </div>
  );
}
```

### Next.js Example

```tsx
'use client';

import { useKYCClient, useFullKYC } from 'kyc-react';
import { useState } from 'react';

export default function KYCPage() {
  const client = useKYCClient({
    baseUrl: process.env.REACT_APP_API_URL || 'https://api.example.com',
  });

  const { verify, loading, error, result } = useFullKYC(client);
  const [files, setFiles] = useState<{ id?: File; selfie?: File }>({});

  return (
    <main>
      <h1>KYC Verification</h1>
      <input
        type="file"
        onChange={(e) => setFiles({ ...files, id: e.target.files?.[0] })}
      />
      <input
        type="file"
        onChange={(e) => setFiles({ ...files, selfie: e.target.files?.[0] })}
      />
      <button
        onClick={() => verify({ idDocument: files.id!, selfie: files.selfie! })}
        disabled={loading}
      >
        Verify
      </button>
      {error && <p className="error">{error.message}</p>}
    </main>
  );
}
```

---

## Publishing to npm (Optional)

When ready to share publicly:

```bash
# 1. Update version in package.json
# "version": "1.0.1"

# 2. Create npm account
npm adduser

# 3. Publish
npm publish

# 4. Users can install with
npm install kyc-react
```

---

## Keeping Installation Up-to-Date

### From GitHub

```bash
# Update to latest
npm install github:username/kyc-service#kyc-react@latest

# Update to specific version/tag
npm update kyc-react
```

### From Local File System

```bash
# After making changes to kyc-react, rebuild
cd ../kyc-react
npm run build

# Then in your project
npm install
```

### From npm Registry

```bash
npm update kyc-react
# or
npm install kyc-react@latest
```

---

## Monorepo Setup (Recommended for Development)

If developing KYC React alongside other services:

```
kyc-service/
├── kyc-backend/        # FastAPI backend
├── kyc-react/          # React library
├── kyc-flutter/        # Flutter plugin
└── package.json        # Root workspace
```

**Root package.json:**
```json
{
  "workspaces": [
    "kyc-backend",
    "kyc-react",
    "kyc-flutter"
  ]
}
```

**Then use in any workspace:**
```json
{
  "dependencies": {
    "kyc-react": "*"  // Latest from workspace
  }
}
```

---

## Quick Reference

| Method | Command | Use Case |
|--------|---------|----------|
| **Local File** | `npm install /path/to/kyc-react` | Monorepo, same machine |
| **npm Link** | `npm link kyc-react` | Active development |
| **Tarball** | `npm install ./kyc-react-1.0.0.tgz` | Share via file |
| **GitHub** | `npm install github:user/repo#kyc-react` | Source control |
| **GitHub Tag** | `npm install github:user/repo#v1.0.0` | Version pinning |
| **npm Registry** | `npm install kyc-react` | Public distribution |

---

## Support

For installation issues:

1. Check the [README.md](./README.md) for usage examples
2. See [EXAMPLES.md](./EXAMPLES.md) for complete working code
3. Check [MIGRATION.md](./MIGRATION.md) if upgrading from old version
4. Review [package.json](./package.json) for dependencies
