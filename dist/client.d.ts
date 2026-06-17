/**
 * KYCClient - TypeScript client for KYC verification API
 * Mirrors the Dart KYCController with React customization options
 */
export interface KYCClientConfig {
    baseUrl: string;
    timeout?: number;
    headers?: Record<string, string>;
    onError?: (error: KYCError) => void;
}
export declare class KYCError extends Error {
    statusCode?: number;
    detail?: Record<string, any>;
    missingFields?: string[];
    constructor(message: string, statusCode?: number, detail?: Record<string, any>, missingFields?: string[]);
}
export declare class KYCReuploadRequiredException extends KYCError {
    constructor(message: string, missingFields: string[], statusCode?: number);
}
export interface KYCResult {
    id?: string;
    session_id?: string;
    verified: boolean;
    status?: string;
    tech_passed?: boolean;
    ocr?: Record<string, any>;
    liveness?: Record<string, any>;
    face_match?: Record<string, any>;
    external_service_updated?: boolean;
    message?: string;
}
export interface LivenessResult {
    is_live: boolean;
    confidence: number;
    liveness_score?: number;
    message?: string;
}
export interface FaceMatchResult {
    match: boolean;
    similarity: number;
    confidence?: number;
    message?: string;
}
export declare class KYCClient {
    private baseUrl;
    private receiveTimeout;
    private headers;
    private onError?;
    constructor(config: KYCClientConfig);
    /**
     * Full KYC verification in one call
     * POST /verify/full
     */
    verify(params: {
        idDocument: File;
        selfie: File;
        idDocumentBack?: File;
        userId?: string;
    }): Promise<KYCResult>;
    /**
     * Start a session for multi-step verification
     * POST /verify/session/start
     */
    startSession(userId: string): Promise<string>;
    /**
     * Upload ID document to session
     * POST /verify/session/{session_id}/id-document
     */
    uploadIdDocument(sessionId: string, params: {
        front: File;
        back?: File;
    }): Promise<KYCResult>;
    /**
     * Upload liveness video (10-second recording)
     * POST /verify/session/{session_id}/liveness-video
     */
    uploadLivenessVideo(sessionId: string, videoFile: File): Promise<Record<string, any>>;
    /**
     * Upload selfie for face matching
     * POST /verify/session/{session_id}/selfie
     */
    uploadSelfie(sessionId: string, selfieFile: File): Promise<KYCResult>;
    /**
     * Get current session status
     * GET /verify/session/{session_id}
     */
    getSessionStatus(sessionId: string): Promise<KYCResult>;
    /**
     * Standalone liveness check via photo
     * POST /verify/liveness
     */
    checkLiveness(selfieFile: File): Promise<LivenessResult>;
    /**
     * Video liveness check (2-7 seconds, detects blink and head movement)
     * POST /verify/liveness/video
     */
    checkLivenessVideo(videoFile: File): Promise<LivenessResult>;
    /**
     * Standalone face matching
     * POST /verify/face
     */
    matchFaces(params: {
        idPhoto: File;
        selfie: File;
    }): Promise<FaceMatchResult>;
    /**
     * Get verification record by ID
     * GET /records/verifications/{verification_id}
     */
    getVerification(verificationId: string): Promise<KYCResult>;
    /**
     * Finalize verification and trigger external service update
     * POST /records/verifications/{verification_id}/verify
     */
    finalizeVerification(verificationId: string): Promise<Record<string, any>>;
    /**
     * Check verification status by user_id
     * GET /records/verifications/check/user/{user_id}
     */
    checkVerificationStatus(userId: string): Promise<Record<string, any>>;
    /**
     * Resume in-progress verification
     * GET /records/verifications/resume/{user_id}
     */
    resumeVerification(userId: string): Promise<Record<string, any>>;
    private fetch;
    private createError;
    private mapError;
}
