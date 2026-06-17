/**
 * Step-based KYC flow for KYCVerification component.
 * step 0=id, 1=selfie, 2=review, 3=result
 */
export declare function useKYC(apiBaseUrl: string): {
    step: number;
    loading: boolean;
    result: import("..").KYCResult | null;
    submitID: (file: File) => void;
    submitSelfie: (file: File) => void;
    verify: () => Promise<void>;
    reset: () => void;
};
export { useKYCClient } from './useKYCClient';
export { useFullKYC, type UseFullKYCState, type UseFullKYCActions } from './useFullKYC';
export { useSessionKYC, type UseSessionKYCState, type UseSessionKYCActions, type SessionStep } from './useSessionKYC';
export { useLiveness, type UseLivenessState, type UseLivenessActions } from './useLiveness';
export { useFaceMatch, type UseFaceMatchState, type UseFaceMatchActions } from './useFaceMatch';
export { useVerificationStatus, type UseVerificationStatusState, type UseVerificationStatusActions, type VerificationStatus } from './useVerificationStatus';
