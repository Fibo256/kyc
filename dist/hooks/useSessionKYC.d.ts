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
    uploadIdDocument: (params: {
        front: File;
        back?: File;
    }) => Promise<KYCResult>;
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
export declare function useSessionKYC(client: KYCClient, initialUserId?: string): UseSessionKYCState & UseSessionKYCActions;
