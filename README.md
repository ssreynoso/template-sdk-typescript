# TypeScript SDK Template

A modern, production-ready template for building TypeScript SDKs/libraries with best practices and modern tooling.

## Features

- ✅ **TypeScript** with strict mode and full type declarations
- ✅ **Dual Package** - ESM and CJS support with proper exports
- ✅ **Modern Build** - pkgroll for fast, optimized builds
- ✅ **Testing** - Jest with unit and integration test support
- ✅ **Code Quality** - ESLint 9 + Prettier configured
- ✅ **Path Aliases** - `@/*` imports for clean code
- ✅ **Hot Reload** - tsx for fast development
- ✅ **HTTP Client** - Axios with typed wrapper included

## Getting Started

### Installation

```bash
npm install
```

### Development

```bash
# Run examples with hot reload
npm run dev

# Run tests
npm test              # All tests
npm run test:unit     # Unit tests only
npm run test:integration  # Integration tests only

# Type checking
npm run typecheck

# Linting and formatting
npm run lint
npm run format
```

### Building

```bash
npm run build
```

This will generate:
- `dist/index.mjs` - ESM build
- `dist/index.cjs` - CommonJS build
- `dist/index.d.ts` - TypeScript declarations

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

1. Update `package.json` - name, description, author
2. Replace `SDKClient` and `exampleMethod` with your actual SDK logic
3. Update types in `src/types/index.ts`
4. Add your API methods to `src/client.ts`
5. Update this README with your SDK documentation

## License

MIT
