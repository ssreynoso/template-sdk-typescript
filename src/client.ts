import type { APIResponse, SDKOptions } from '@/types'
import { HttpClient } from '@/utils/http-client'

/**
 * Main SDK Client
 */
export class SDKClient {
    private http: HttpClient
    private debug: boolean

    constructor(options: SDKOptions) {
        this.http = new HttpClient({
            apiKey: options.apiKey,
            baseURL: options.baseURL,
            timeout: options.timeout
        })
        this.debug = options.debug ?? false

        if (this.debug) {
            console.log('[SDK] Initialized with options:', options)
        }
    }

    /**
     * Example method - replace with your actual SDK methods
     */
    async exampleMethod(): Promise<APIResponse<string>> {
        try {
            const data = await this.http.get<string>('/example')
            return { success: true, data }
        } catch (error) {
            if (this.debug) {
                console.error('[SDK] Error:', error)
            }
            return {
                success: false,
                error: error instanceof Error ? error.message : 'Unknown error'
            }
        }
    }
}
