import { useRef, useCallback } from 'react';
import { KYCClient, type KYCClientConfig } from '../client';

/**
 * Initialize and cache a KYC client instance
 * Prevents re-creating the client on every render
 */
export function useKYCClient(config: KYCClientConfig): KYCClient {
  const clientRef = useRef<KYCClient | null>(null);

  if (!clientRef.current) {
    clientRef.current = new KYCClient(config);
  }

  return clientRef.current;
}
