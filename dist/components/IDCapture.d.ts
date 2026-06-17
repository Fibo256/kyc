export interface IDCaptureProps {
    onCaptured: (file: File) => void;
    primaryColor: string;
}
export declare function IDCapture({ onCaptured, primaryColor }: IDCaptureProps): import("react").JSX.Element;
