import { useState, useEffect, useCallback } from 'react';
import { useKYCClient } from './useKYCClient';
import { useFullKYC } from './useFullKYC';
/**
 * Step-based KYC flow for KYCVerification component.
 * step 0=id, 1=selfie, 2=review, 3=result
 */
export function useKYC(apiBaseUrl) {
    const client = useKYCClient({ baseUrl: apiBaseUrl });
    const { loading, result, verify, reset: resetFullKYC } = useFullKYC(client);
    const [step, setStep] = useState(0);
    const [idFile, setIdFile] = useState(null);
    const [selfieFile, setSelfieFile] = useState(null);
    useEffect(() => {
        if (result)
            setStep(3);
    }, [result]);
    const submitID = useCallback((file) => {
        setIdFile(file);
        setStep(1);
    }, []);
    const submitSelfie = useCallback((file) => {
        setSelfieFile(file);
        setStep(2);
    }, []);
    const handleVerify = useCallback(async () => {
        if (!idFile || !selfieFile)
            return;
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
export { useFullKYC } from './useFullKYC';
export { useSessionKYC } from './useSessionKYC';
export { useLiveness } from './useLiveness';
export { useFaceMatch } from './useFaceMatch';
export { useVerificationStatus } from './useVerificationStatus';
