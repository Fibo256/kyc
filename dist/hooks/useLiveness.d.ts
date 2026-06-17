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
export declare function useLiveness(client: KYCClient): UseLivenessState & UseLivenessActions;
