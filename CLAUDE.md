# CLAUDE.md

This file provides guidance to Claude Code when working with this SDK template.

## Project Overview

This is a **TypeScript SDK/Library template** designed for building client libraries that consume external APIs. It is NOT an API server - it's a library that other developers will install and use in their projects.

## Key Architecture Decisions

### Library vs Application
- This is a **library**, not an application
- No server, no database, no HTTP endpoints
- Focus is on providing a clean API for developers to use
- Main export is the `SDKClient` class

### Build System
- **pkgroll** for building both ESM and CJS formats
- Generates TypeScript declarations automatically
- Dual package.json exports for maximum compatibility

### Import Strategy
- Uses `@/*` path aliases for clean imports
- Configured in `tsconfig.json` and `jest.config.js`
- All public APIs exported through `src/index.ts`

## Development Commands

### Running Code
- `npm run dev` - Run examples with hot reload (uses tsx)
- `npm run build` - Build production bundle (ESM + CJS + types)

### Testing
- `npm test` - Run all tests
- `npm run test:unit` - Unit tests only
- `npm run test:integration` - Integration tests only
- `npm run typecheck` - Type check without emitting

### Code Quality
- `npm run lint` - Run ESLint
- `npm run format` - Format with Prettier
- `npm run format:check` - Check formatting

## File Structure

```
src/
├── client.ts           # Main SDK client - core functionality
├── index.ts            # Public API - what users import
├── types/              # Type definitions
├── utils/              # Internal utilities (HTTP client, helpers)
└── __tests__/          # Tests separated by type
```

## When Adding New Features

1. **New Methods**: Add to `SDKClient` class in `client.ts`
2. **New Types**: Add to `src/types/index.ts` and export from there
3. **Public API**: Export from `src/index.ts` (this is what users import)
4. **Examples**: Add usage examples to `examples/` directory
5. **Tests**: Add unit tests in `__tests__/unit/`, integration in `__tests__/integration/`

## Testing Strategy

- **Unit tests**: Test individual functions/classes in isolation
- **Integration tests**: Test actual API calls (can mock axios if needed)
- Use `@jest/globals` for test functions (describe, it, expect)
- Tests use same `@/*` path aliases as main code

## Common Patterns

### HTTP Requests
Use the `HttpClient` wrapper from `src/utils/http-client.ts`:
```typescript
const data = await this.http.get<ResponseType>('/endpoint')
```

### Error Handling
Return structured responses:
```typescript
return { success: true, data }
// or
return { success: false, error: 'message' }
```

### Debug Mode
Check `this.debug` flag before logging:
```typescript
if (this.debug) {
  console.log('[SDK] Debug info')
}
```

## DO NOT Add

- ❌ Express or any HTTP server
- ❌ Database (Prisma, etc.)
- ❌ Authentication middleware
- ❌ API routes/endpoints
- ❌ Server-side only dependencies

## DO Add

- ✅ API client methods
- ✅ Type definitions for API responses
- ✅ Error handling utilities
- ✅ Request/response transformers
- ✅ Validation schemas (Zod)
- ✅ Documentation and examples

## Publishing Checklist

Before publishing to npm:
1. Update version in `package.json`
2. Update `name` field in `package.json`
3. Run `npm run build` to generate dist/
4. Run `npm test` to ensure all tests pass
5. Run `npm run typecheck` to verify types
6. Update README with actual usage docs
7. Test locally with `npm link`

## Notes

- This template uses **ES modules** by default
- Build output supports both ESM and CJS for compatibility
- TypeScript is configured in **strict mode**
- Path resolution uses `bundler` strategy for modern tooling
