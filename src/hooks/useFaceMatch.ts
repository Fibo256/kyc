import { useState, useCallback } from 'react';
import { KYCClient, type FaceMatchResult, type KYCError } from '../client';

export interface UseFaceMatchState {
  loading: boolean;
  error: KYCError | null;
  result: FaceMatchResult | null;
}

export interface UseFaceMatchActions {
  matchFaces: (params: { idPhoto: File; selfie: File }) => Promise<FaceMatchResult>;
  reset: () => void;
}

/**
 * Standalone face matching
 * Compares the photo on an ID document against a selfie
 */
export function useFaceMatch(client: KYCClient): UseFaceMatchState & UseFaceMatchActions {
  const [state, setState] = useState<UseFaceMatchState>({
    loading: false,
    error: null,
    result: null,
  });

  const matchFaces = useCallback(
    async (params: { idPhoto: File; selfie: File }): Promise<FaceMatchResult> => {
      setState({ loading: true, error: null, result: null });
      try {
        const result = await client.matchFaces(params);
        setState({ loading: false, error: null, result });
        return result;
      } catch (error) {
        const kycError = error as KYCError;
        setState({ loading: false, error: kycError, result: null });
        throw error;
      }
    },
    [client]
  );

  const reset = useCallback(() => {
    setState({ loading: false, error: null, result: null });
  }, []);

  return { ...state, matchFaces, reset };
}
