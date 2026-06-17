import { useState, useEffect, useCallback } from 'react';
import { useKYCClient } from './useKYCClient';
import { useFullKYC } from './useFullKYC';

/**
 * Step-based KYC flow for KYCVerification component.
 * step 0=id, 1=selfie, 2=review, 3=result
 */
export function useKYC(apiBaseUrl: string) {
  const client = useKYCClient({ baseUrl: apiBaseUrl });
  const { loading, result, verify, reset: resetFullKYC } = useFullKYC(client);
  const [step, setStep] = useState(0);
  const [idFile, setIdFile] = useState<File | null>(null);
  const [selfieFile, setSelfieFile] = useState<File | null>(null);

  useEffect(() => {
    if (result) setStep(3);
  }, [result]);

  const submitID = useCallback((file: File) => {
    setIdFile(file);
    setStep(1);
  }, []);

  const submitSelfie = useCallback((file: File) => {
    setSelfieFile(file);
    setStep(2);
  }, []);

  const handleVerify = useCallback(async () => {
    if (!idFile || !selfieFile) return;
    await verify({ idDocument: idFile, selfie: selfieFile });
  }, [idFile, selfieFile, verify]);

  const reset = useCallback(() => {
    resetFullKYC();
    setStep(0);
    setIdFile(null);
    setSelfieFile(null);
  }, [resetFullKYC]);

  return {
    step,
    loading,
    result,
    submitID,
    submitSelfie,
    verify: handleVerify,
    reset,
  };
}

export { useKYCClient } from './useKYCClient';
export { useFullKYC, type UseFullKYCState, type UseFullKYCActions } from './useFullKYC';
export { useSessionKYC, type UseSessionKYCState, type UseSessionKYCActions, type SessionStep } from './useSessionKYC';
export { useLiveness, type UseLivenessState, type UseLivenessActions } from './useLiveness';
export { useFaceMatch, type UseFaceMatchState, type UseFaceMatchActions } from './useFaceMatch';
export { useVerificationStatus, type UseVerificationStatusState, type UseVerificationStatusActions, type VerificationStatus } from './useVerificationStatus';
