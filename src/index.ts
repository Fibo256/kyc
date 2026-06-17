// Client
export { KYCClient, KYCError, KYCReuploadRequiredException } from './client';
export type { KYCClientConfig } from './client';

// Hooks - All comprehensive KYC flows
export {
  useKYC,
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

// Components
export { KYCVerification } from './KYCVerification';
export type { StepIndicatorProps } from './components/StepIndicator';
export type { IDCaptureProps } from './components/IDCapture';
export type { SelfieCaptureProps } from './components/SelfieCapture';
export type { ResultDisplayProps } from './components/ResultDisplay';
