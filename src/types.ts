// Re-export types from client for backward compatibility and convenience
export type {
  KYCResult,
  LivenessResult,
  FaceMatchResult,
  KYCClientConfig,
  KYCError,
  KYCReuploadRequiredException,
} from './client';

export { KYCClient } from './client';

import type { KYCResult } from './client';

/**
 * Configuration for KYC components
 */
export interface KYCConfig {
  apiBaseUrl: string;
  timeout?: number; // ms for network requests
  userId?: string; // Optional user ID for linking verifications
  onSuccess?: (result: KYCResult) => void;
  onFailure?: (result: KYCResult) => void;
  onError?: (error: Error) => void;

  // UI customization
  primaryColor?: string;
  title?: string;
  showStepIndicator?: boolean;
  enableBackButton?: boolean;

  // Flow customization
  flowType?: 'full' | 'session'; // full = single endpoint, session = multi-step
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
