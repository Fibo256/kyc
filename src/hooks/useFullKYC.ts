import { useState, useCallback } from 'react';
import { KYCClient, type KYCResult, type KYCError } from '../client';

export interface UseFullKYCState {
  loading: boolean;
  error: KYCError | null;
  result: KYCResult | null;
  progress: 'idle' | 'uploading' | 'verifying' | 'done';
}

export interface UseFullKYCActions {
  verify: (params: {
    idDocument: File;
    selfie: File;
    idDocumentBack?: File;
    userId?: string;
  }) => Promise<KYCResult>;
  reset: () => void;
}

/**
 * Full KYC verification in one call
 * Combines ID document, selfie, and all checks in a single request
 */
export function useFullKYC(client: KYCClient): UseFullKYCState & UseFullKYCActions {
  const [state, setState] = useState<UseFullKYCState>({
    loading: false,
    error: null,
    result: null,
    progress: 'idle',
  });

  const verify = useCallback(
    async (params: {
      idDocument: File;
      selfie: File;
      idDocumentBack?: File;
      userId?: string;
    }): Promise<KYCResult> => {
      setState((s) => ({ ...s, loading: true, error: null, progress: 'uploading' }));
      try {
        setState((s) => ({ ...s, progress: 'verifying' }));
        const result = await client.verify(params);
        setState((s) => ({ ...s, result, progress: 'done' }));
        return result;
      } catch (error) {
        const kycError = error instanceof Error ? (error as unknown as KYCError) : new Error(String(error));
        setState((s) => ({ ...s, error: kycError as KYCError, progress: 'done' }));
        throw error;
      } finally {
        setState((s) => ({ ...s, loading: false }));
      }
    },
    [client]
  );

  const reset = useCallback(() => {
    setState({ loading: false, error: null, result: null, progress: 'idle' });
  }, []);

  return { ...state, verify, reset };
}
