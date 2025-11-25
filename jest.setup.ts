// Global test setup
// Add any global test configuration here

// Example: Set longer timeout for integration tests
if (process.env.TEST_TYPE === 'integration') {
  jest.setTimeout(30000)
}
