export interface SelfieCaptureProps {
    onCaptured: (file: File) => void;
    primaryColor: string;
}
export declare function SelfieCapture({ onCaptured, primaryColor }: SelfieCaptureProps): import("react").JSX.Element;
