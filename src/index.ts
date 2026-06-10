// Client
export { KYCClient, type KYCClientConfig, type KYCError, type KYCReuploadRequiredException } from './client';

// Hooks - All comprehensive KYC flows
export {
  useKYCClient,
  useFullKYC,
  useSessionKYC,
  useLiveness,
  useFaceMatch,
  useVerificationStatus,
} from './hooks/useKYC';

export type {
  UseFullKYCState,
  UseFullKYCActions,
  UseSessionKYCState,
  UseSessionKYCActions,
  SessionStep,
  UseLivenessState,
  UseLivenessActions,
  UseFaceMatchState,
  UseFaceMatchActions,
  UseVerificationStatusState,
  UseVerificationStatusActions,
  VerificationStatus,
} from './hooks/useKYC';

// Types
export type { KYCResult, LivenessResult, FaceMatchResult, KYCConfig, KYCResultLegacy } from './types';

// Components (if they exist)
export { KYCVerification } from './KYCVerification';
export type { StepIndicatorProps } from './components/StepIndicator';
export type { IDCaptureProps } from './components/IDCapture';
export type { SelfieCaptureProps } from './components/SelfieCapture';
export type { ResultDisplayProps } from './components/ResultDisplay';
