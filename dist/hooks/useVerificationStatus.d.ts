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
export declare function useVerificationStatus(client: KYCClient): UseVerificationStatusState & UseVerificationStatusActions;
