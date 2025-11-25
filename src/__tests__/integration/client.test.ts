import { describe, expect, it } from '@jest/globals'

import { SDKClient } from '@/client'

describe('SDKClient Integration', () => {
  it('should handle API errors gracefully', async () => {
    const client = new SDKClient({
      apiKey: 'invalid-key',
      baseURL: 'https://api.test.com'
    })

    const result = await client.exampleMethod()

    expect(result.success).toBe(false)
    expect(result.error).toBeDefined()
  })
})
