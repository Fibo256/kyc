export type { KYCResult, LivenessResult, FaceMatchResult, KYCClientConfig, KYCError, KYCReuploadRequiredException, } from './client';
export { KYCClient } from './client';
import type { KYCResult } from './client';
/**
 * Configuration for KYC components
 */
export interface KYCConfig {
    apiBaseUrl: string;
    timeout?: number;
    userId?: string;
    onSuccess?: (result: KYCResult) => void;
    onFailure?: (result: KYCResult) => void;
    onError?: (error: Error) => void;
    primaryColor?: string;
    title?: string;
    showStepIndicator?: boolean;
    enableBackButton?: boolean;
    flowType?: 'full' | 'session';
    includeBackOfId?: boolean;
    requireLivenessVideo?: boolean;
    requireFaceMatch?: boolean;
}
/**
 * Legacy interface for backward compatibility
 */
export interface KYCResultLegacy {
    verified: boolean;
    faceMatchScore: number;
    isLive: boolean;
    documentName?: string;
    documentNumber?: string;
    dateOfBirth?: string;
    expiryDate?: string;
    rawError?: string;
}
