import { useState, useCallback } from 'react';
import { KYCClient, type LivenessResult, type KYCError } from '../client';

export interface UseLivenessState {
  loading: boolean;
  error: KYCError | null;
  result: LivenessResult | null;
}

export interface UseLivenessActions {
  checkLiveness: (selfieFile: File) => Promise<LivenessResult>;
  checkLivenessVideo: (videoFile: File) => Promise<LivenessResult>;
  reset: () => void;
}

/**
 * Standalone liveness checking
 * Supports both photo-based and video-based detection
 */
export function useLiveness(client: KYCClient): UseLivenessState & UseLivenessActions {
  const [state, setState] = useState<UseLivenessState>({
    loading: false,
    error: null,
    result: null,
  });

  const checkLiveness = useCallback(
    async (selfieFile: File): Promise<LivenessResult> => {
      setState({ loading: true, error: null, result: null });
      try {
        const result = await client.checkLiveness(selfieFile);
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

  const checkLivenessVideo = useCallback(
    async (videoFile: File): Promise<LivenessResult> => {
      setState({ loading: true, error: null, result: null });
      try {
        const result = await client.checkLivenessVideo(videoFile);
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

  return { ...state, checkLiveness, checkLivenessVideo, reset };
}
