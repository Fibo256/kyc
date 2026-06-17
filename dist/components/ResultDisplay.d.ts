import type { KYCResult } from '../types';
export interface ResultDisplayProps {
    result: KYCResult;
    onRetry: () => void;
    primaryColor: string;
}
export declare function ResultDisplay({ result, onRetry, primaryColor }: ResultDisplayProps): import("react").JSX.Element;
