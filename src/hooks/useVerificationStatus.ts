import { useState, useCallback } from 'react';
import { KYCClient, type KYCError } from '../client';

export interface VerificationStatus {
  verified: boolean;
  status?: string;
  tech_passed?: boolean;
  external_service_updated?: boolean;
  message?: string;
  [key: string]: any;
}

export interface UseVerificationStatusState {
  loading: boolean;
  error: KYCError | null;
  status: VerificationStatus | null;
  resumeData: Record<string, any> | null;
}

export interface UseVerificationStatusActions {
  checkStatus: (userId: string) => Promise<VerificationStatus>;
  getVerification: (verificationId: string) => Promise<VerificationStatus>;
  finalizeVerification: (verificationId: string) => Promise<Record<string, any>>;
  resumeVerification: (userId: string) => Promise<Record<string, any>>;
  reset: () => void;
}

/**
 * Verification status checking and resumption
 * Track completion status and resume interrupted verifications
 */
export function useVerificationStatus(
  client: KYCClient
): UseVerificationStatusState & UseVerificationStatusActions {
  const [state, setState] = useState<UseVerificationStatusState>({
    loading: false,
    error: null,
    status: null,
    resumeData: null,
  });

  const checkStatus = useCallback(
    async (userId: string): Promise<VerificationStatus> => {
      setState((s) => ({ ...s, loading: true, error: null }));
      try {
        const status = (await client.checkVerificationStatus(userId)) as VerificationStatus;
        setState((s) => ({ ...s, status, loading: false }));
        return status;
      } catch (error) {
        const kycError = error as KYCError;
        setState((s) => ({ ...s, error: kycError, loading: false }));
        throw error;
      }
    },
    [client]
  );

  const getVerification = useCallback(
    async (verificationId: string): Promise<VerificationStatus> => {
      setState((s) => ({ ...s, loading: true, error: null }));
      try {
        const status = (await client.getVerification(verificationId)) as VerificationStatus;
        setState((s) => ({ ...s, status, loading: false }));
        return status;
      } catch (error) {
        const kycError = error as KYCError;
        setState((s) => ({ ...s, error: kycError, loading: false }));
        throw error;
      }
    },
    [client]
  );

  const finalizeVerification = useCallback(
    async (verificationId: string): Promise<Record<string, any>> => {
      setState((s) => ({ ...s, loading: true, error: null }));
      try {
        const result = await client.finalizeVerification(verificationId);
        setState((s) => ({ ...s, loading: false }));
        return result;
      } catch (error) {
        const kycError = error as KYCError;
        setState((s) => ({ ...s, error: kycError, loading: false }));
        throw error;
      }
    },
    [client]
  );

  const resumeVerification = useCallback(
    async (userId: string): Promise<Record<string, any>> => {
      setState((s) => ({ ...s, loading: true, error: null }));
      try {
        const resumeData = await client.resumeVerification(userId);
        setState((s) => ({ ...s, resumeData, loading: false }));
        return resumeData;
      } catch (error) {
        const kycError = error as KYCError;
        setState((s) => ({ ...s, error: kycError, loading: false }));
        throw error;
      }
    },
    [client]
  );

  const reset = useCallback(() => {
    setState({ loading: false, error: null, status: null, resumeData: null });
  }, []);

  return {
    ...state,
    checkStatus,
    getVerification,
    finalizeVerification,
    resumeVerification,
    reset,
  };
}
