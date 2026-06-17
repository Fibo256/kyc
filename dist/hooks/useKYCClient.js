import { useRef } from 'react';
import { KYCClient } from '../client';
/**
 * Initialize and cache a KYC client instance
 * Prevents re-creating the client on every render
 */
export function useKYCClient(config) {
    const clientRef = useRef(null);
    if (!clientRef.current) {
        clientRef.current = new KYCClient(config);
    }
    return clientRef.current;
}
