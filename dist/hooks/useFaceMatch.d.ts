import { KYCClient, type FaceMatchResult, type KYCError } from '../client';
export interface UseFaceMatchState {
    loading: boolean;
    error: KYCError | null;
    result: FaceMatchResult | null;
}
export interface UseFaceMatchActions {
    matchFaces: (params: {
        idPhoto: File;
        selfie: File;
    }) => Promise<FaceMatchResult>;
    reset: () => void;
}
/**
 * Standalone face matching
 * Compares the photo on an ID document against a selfie
 */
export declare function useFaceMatch(client: KYCClient): UseFaceMatchState & UseFaceMatchActions;
