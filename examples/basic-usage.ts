/**
 * Basic usage example for the SDK
 * Run with: npm run dev (or tsx examples/basic-usage.ts)
 */

import { SDKClient } from '../src/index'

async function main() {
    // Initialize the SDK
    const client = new SDKClient({
        apiKey: process.env.API_KEY || 'your-api-key',
        baseURL: process.env.API_BASE_URL || 'https://api.example.com',
        debug: true
    })

    console.log('SDK initialized!')

    // Example usage
    try {
        const result = await client.exampleMethod()
        console.log('Result:', result)
    } catch (error) {
        console.error('Error:', error)
    }
}

main()
