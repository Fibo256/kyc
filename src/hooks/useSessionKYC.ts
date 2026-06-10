import { useState, useCallback } from 'react';
import { KYCClient, type KYCResult, type KYCError } from '../client';

export type SessionStep = 'init' | 'id-upload' | 'liveness-video' | 'selfie' | 'complete';

export interface UseSessionKYCState {
  sessionId: string | null;
  currentStep: SessionStep;
  loading: boolean;
  error: KYCError | null;
  result: KYCResult | null;
  stepProgress: Record<SessionStep, 'pending' | 'in-progress' | 'complete' | 'error'>;
}

export interface UseSessionKYCActions {
  startSession: (userId: string) => Promise<string>;
  uploadIdDocument: (params: { front: File; back?: File }) => Promise<KYCResult>;
  uploadLivenessVideo: (videoFile: File) => Promise<Record<string, any>>;
  uploadSelfie: (selfieFile: File) => Promise<KYCResult>;
  getSessionStatus: () => Promise<KYCResult>;
  goToStep: (step: SessionStep) => void;
  reset: () => void;
}

/**
 * Multi-step session-based KYC verification
 * Allows pausing and resuming between steps
 */
export function useSessionKYC(
  client: KYCClient,
  initialUserId?: string
): UseSessionKYCState & UseSessionKYCActions {
  const [state, setState] = useState<UseSessionKYCState>({
    sessionId: null,
    currentStep: 'init',
    loading: false,
    error: null,
    result: null,
    stepProgress: {
      'init': initialUserId ? 'complete' : 'pending',
      'id-upload': 'pending',
      'liveness-video': 'pending',
      'selfie': 'pending',
      'complete': 'pending',
    },
  });

  const startSession = useCallback(
    async (userId: string): Promise<string> => {
      setState((s) => ({
        ...s,
        loading: true,
        error: null,
        stepProgress: { ...s.stepProgress, 'init': 'in-progress' },
      }));
      try {
        const sessionId = await client.startSession(userId);
        setState((s) => ({
          ...s,
          sessionId,
          currentStep: 'id-upload',
          stepProgress: { ...s.stepProgress, 'init': 'complete' },
        }));
        return sessionId;
      } catch (error) {
        const kycError = error as KYCError;
        setState((s) => ({
          ...s,
          error: kycError,
          stepProgress: { ...s.stepProgress, 'init': 'error' },
        }));
        throw error;
      } finally {
        setState((s) => ({ ...s, loading: false }));
      }
    },
    [client]
  );

  const uploadIdDocument = useCallback(
    async (params: { front: File; back?: File }): Promise<KYCResult> => {
      if (!state.sessionId) throw new Error('No active session');
      setState((s) => ({
        ...s,
        loading: true,
        error: null,
        stepProgress: { ...s.stepProgress, 'id-upload': 'in-progress' },
      }));
      try {
        const result = await client.uploadIdDocument(state.sessionId, params);
        setState((s) => ({
          ...s,
          currentStep: 'liveness-video',
          result,
          stepProgress: { ...s.stepProgress, 'id-upload': 'complete' },
        }));
        return result;
      } catch (error) {
        const kycError = error as KYCError;
        setState((s) => ({
          ...s,
          error: kycError,
          stepProgress: { ...s.stepProgress, 'id-upload': 'error' },
        }));
        throw error;
      } finally {
        setState((s) => ({ ...s, loading: false }));
      }
    },
    [client, state.sessionId]
  );

  const uploadLivenessVideo = useCallback(
    async (videoFile: File): Promise<Record<string, any>> => {
      if (!state.sessionId) throw new Error('No active session');
      setState((s) => ({
        ...s,
        loading: true,
        error: null,
        stepProgress: { ...s.stepProgress, 'liveness-video': 'in-progress' },
      }));
      try {
        const result = await client.uploadLivenessVideo(state.sessionId, videoFile);
        setState((s) => ({
          ...s,
          currentStep: 'selfie',
          stepProgress: { ...s.stepProgress, 'liveness-video': 'complete' },
        }));
        return result;
      } catch (error) {
        const kycError = error as KYCError;
        setState((s) => ({
          ...s,
          error: kycError,
          stepProgress: { ...s.stepProgress, 'liveness-video': 'error' },
        }));
        throw error;
      } finally {
        setState((s) => ({ ...s, loading: false }));
      }
    },
    [client, state.sessionId]
  );

  const uploadSelfie = useCallback(
    async (selfieFile: File): Promise<KYCResult> => {
      if (!state.sessionId) throw new Error('No active session');
      setState((s) => ({
        ...s,
        loading: true,
        error: null,
        stepProgress: { ...s.stepProgress, 'selfie': 'in-progress' },
      }));
      try {
        const result = await client.uploadSelfie(state.sessionId, selfieFile);
        setState((s) => ({
          ...s,
          currentStep: 'complete',
          result,
          stepProgress: { ...s.stepProgress, 'selfie': 'complete', 'complete': 'complete' },
        }));
        return result;
      } catch (error) {
        const kycError = error as KYCError;
        setState((s) => ({
          ...s,
          error: kycError,
          stepProgress: { ...s.stepProgress, 'selfie': 'error' },
        }));
        throw error;
      } finally {
        setState((s) => ({ ...s, loading: false }));
      }
    },
    [client, state.sessionId]
  );

  const getSessionStatus = useCallback(async (): Promise<KYCResult> => {
    if (!state.sessionId) throw new Error('No active session');
    setState((s) => ({ ...s, loading: true, error: null }));
    try {
      const result = await client.getSessionStatus(state.sessionId);
      setState((s) => ({ ...s, result }));
      return result;
    } catch (error) {
      const kycError = error as KYCError;
      setState((s) => ({ ...s, error: kycError }));
      throw error;
    } finally {
      setState((s) => ({ ...s, loading: false }));
    }
  }, [client, state.sessionId]);

  const goToStep = useCallback((step: SessionStep) => {
    setState((s) => ({ ...s, currentStep: step, error: null }));
  }, []);

  const reset = useCallback(() => {
    setState({
      sessionId: null,
      currentStep: 'init',
      loading: false,
      error: null,
      result: null,
      stepProgress: {
        'init': initialUserId ? 'complete' : 'pending',
        'id-upload': 'pending',
        'liveness-video': 'pending',
        'selfie': 'pending',
        'complete': 'pending',
      },
    });
  }, [initialUserId]);

  return {
    ...state,
    startSession,
    uploadIdDocument,
    uploadLivenessVideo,
    uploadSelfie,
    getSessionStatus,
    goToStep,
    reset,
  };
}
