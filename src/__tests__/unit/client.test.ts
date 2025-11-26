import { describe, expect, it } from '@jest/globals'

import { SDKClient } from '@/index'

describe('SDKClient', () => {
    it('should initialize with options', () => {
        const client = new SDKClient({
            apiKey: 'test-key',
            baseURL: 'https://api.test.com'
        })

        expect(client).toBeInstanceOf(SDKClient)
    })

    it('should have exampleMethod', () => {
        const client = new SDKClient({
            apiKey: 'test-key',
            baseURL: 'https://api.test.com'
        })

        expect(typeof client.exampleMethod).toBe('function')
    })
})
