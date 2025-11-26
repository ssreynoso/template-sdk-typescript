# TypeScript SDK Template

A modern, production-ready template for building TypeScript SDKs/libraries that consume external APIs. Perfect for creating client libraries that developers will install via npm.

> ⚠️ **Important:** This is a **library template**, not an API server template. Use this to build SDKs/client libraries, not backend servers.

## Features

- ✅ **TypeScript** with strict mode and full type declarations
- ✅ **Dual Package** - ESM and CJS support with proper exports
- ✅ **Modern Build** - pkgroll for fast, optimized builds
- ✅ **Testing** - Jest with unit and integration test support
- ✅ **Code Quality** - ESLint 9 + Prettier configured
- ✅ **Path Aliases** - `@/*` imports for clean code
- ✅ **Hot Reload** - tsx for fast development
- ✅ **HTTP Client** - Axios with typed wrapper included
- ✅ **Type Safety** - Full TypeScript support with strict mode

## Getting Started

### 1. Clone or Use This Template

```bash
# Clone the repository
git clone <this-repo>
cd template-sdk-typescript

# Install dependencies (uses pnpm, but npm/yarn work too)
pnpm install
```

### 2. Development

```bash
# Run examples with hot reload
pnpm run dev

# Run tests
pnpm test              # All tests
pnpm run test:unit     # Unit tests only
pnpm run test:integration  # Integration tests only

# Type checking
pnpm run typecheck

# Linting and formatting
pnpm run lint
pnpm run format
pnpm run format:check
```

### 3. Building

```bash
pnpm run build
```

This will generate:
- `dist/index.mjs` - ESM build
- `dist/index.cjs` - CommonJS build
- `dist/index.d.mts` - TypeScript declarations (ESM)
- `dist/index.d.cts` - TypeScript declarations (CJS)

## Project Structure

```
src/
├── client.ts           # Main SDK client class
├── index.ts            # Public API exports
├── types/              # TypeScript type definitions
│   └── index.ts
├── utils/              # Shared utilities
│   └── http-client.ts  # HTTP client wrapper
└── __tests__/          # Test files
    ├── unit/           # Unit tests
    └── integration/    # Integration tests
```

## Usage Example

```typescript
import { SDKClient } from 'your-sdk-name'

const client = new SDKClient({
  apiKey: 'your-api-key',
  baseURL: 'https://api.example.com',
  debug: true
})

const result = await client.exampleMethod()
```

See `examples/basic-usage.ts` for more examples.

## Customization

### Quick Start Customization

1. **Update `package.json`**
   ```json
   {
     "name": "your-sdk-name",
     "description": "Your SDK description",
     "author": "Your Name"
   }
   ```

2. **Replace the example SDK logic**
   - Rename `SDKClient` to your SDK name (e.g., `MyAPIClient`)
   - Update `src/client.ts` with your actual API methods
   - Define your types in `src/types/index.ts`
   - Export what you need in `src/index.ts`

3. **Add your API methods**
   ```typescript
   // src/client.ts
   async getUserData(userId: string): Promise<APIResponse<UserData>> {
     try {
       const data = await this.http.get<UserData>(`/users/${userId}`)
       return { success: true, data }
     } catch (error) {
       return { success: false, error: 'Failed to fetch user' }
     }
   }
   ```

4. **Update this README** with your SDK's actual documentation

### Configuration Tips

- **Path Aliases**: Use `@/*` imports everywhere (already configured)
- **Environment Variables**: Add `.env` for sensitive data (see `.env.example`)
- **Testing**: Write tests in `src/__tests__/` following the existing pattern
- **Examples**: Add usage examples in `examples/` directory

## License

MIT
