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
export declare function useFullKYC(client: KYCClient): UseFullKYCState & UseFullKYCActions;
