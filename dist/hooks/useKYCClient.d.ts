import { KYCClient, type KYCClientConfig } from '../client';
/**
 * Initialize and cache a KYC client instance
 * Prevents re-creating the client on every render
 */
export declare function useKYCClient(config: KYCClientConfig): KYCClient;
