/**
 * Core SDK types
 */

export interface SDKConfig {
    apiKey?: string
    baseURL?: string
    timeout?: number
}

export interface SDKOptions extends SDKConfig {
    debug?: boolean
}

export interface APIResponse<T = unknown> {
    success: boolean
    data?: T
    error?: string
}
