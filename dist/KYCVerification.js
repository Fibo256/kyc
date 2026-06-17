import { jsx as _jsx, jsxs as _jsxs, Fragment as _Fragment } from "react/jsx-runtime";
import { useEffect } from 'react';
import { useKYC } from './hooks/useKYC';
import { IDCapture } from './components/IDCapture';
import { SelfieCapture } from './components/SelfieCapture';
import { ResultDisplay } from './components/ResultDisplay';
import { StepIndicator } from './components/StepIndicator';
export function KYCVerification({ apiBaseUrl, onSuccess, onFailure, primaryColor = '#4F46E5', title = 'Identity Verification', }) {
    const { step, loading, result, submitID, submitSelfie, verify, reset } = useKYC(apiBaseUrl);
    useEffect(() => {
        if (!result)
            return;
        result.verified ? onSuccess === null || onSuccess === void 0 ? void 0 : onSuccess(result) : onFailure === null || onFailure === void 0 ? void 0 : onFailure(result);
    }, [result]);
    return (_jsxs("div", { style: {
            maxWidth: 480, margin: '0 auto',
            fontFamily: 'system-ui, -apple-system, sans-serif',
            border: '1px solid #e5e7eb', borderRadius: 16,
            overflow: 'hidden', boxShadow: '0 4px 24px rgba(0,0,0,0.08)',
        }, children: [_jsxs("div", { style: { backgroundColor: primaryColor, padding: '16px 24px' }, children: [_jsx("h1", { style: { color: '#fff', margin: 0, fontSize: 20, fontWeight: 700 }, children: title }), _jsx("p", { style: { color: 'rgba(255,255,255,0.75)', margin: '4px 0 0', fontSize: 12 }, children: "Secure identity verification" })] }), step < 3 && (_jsx("div", { style: { padding: '16px 24px 0' }, children: _jsx(StepIndicator, { currentStep: step, primaryColor: primaryColor }) })), loading ? (_jsxs("div", { style: { textAlign: 'center', padding: '4rem 2rem' }, children: [_jsx("div", { style: { fontSize: 48, animation: 'spin 1s linear infinite' }, children: "\u23F3" }), _jsx("p", { style: { color: '#6b7280', marginTop: 16, fontWeight: 500 }, children: "Verifying your identity\u2026" }), _jsx("p", { style: { color: '#9ca3af', fontSize: 12, marginTop: 4 }, children: "This may take a few seconds" }), _jsx("style", { children: `@keyframes spin { to { transform: rotate(360deg); } }` })] })) : (_jsxs(_Fragment, { children: [step === 0 && _jsx(IDCapture, { onCaptured: submitID, primaryColor: primaryColor }), step === 1 && _jsx(SelfieCapture, { onCaptured: submitSelfie, primaryColor: primaryColor }), step === 2 && (_jsxs("div", { style: { padding: '2rem', textAlign: 'center' }, children: [_jsx("div", { style: { fontSize: 60, marginBottom: 16 }, children: "\uD83D\uDD0D" }), _jsx("h2", { style: { fontSize: 18, fontWeight: 600, marginBottom: 8 }, children: "Ready to Verify" }), _jsx("p", { style: { color: '#6b7280', fontSize: 13, marginBottom: 24 }, children: "Both your ID document and selfie have been captured." }), _jsxs("div", { style: { background: '#f9fafb', borderRadius: 8, padding: '12px 16px', marginBottom: 24, textAlign: 'left' }, children: [_jsx("div", { style: { fontSize: 13, color: '#374151', marginBottom: 6 }, children: "\u2705  ID document uploaded" }), _jsx("div", { style: { fontSize: 13, color: '#374151' }, children: "\u2705  Selfie captured" })] }), _jsx("button", { onClick: verify, style: {
                                    width: '100%', padding: 14,
                                    backgroundColor: primaryColor, color: '#fff',
                                    border: 'none', borderRadius: 12,
                                    fontSize: 15, fontWeight: 600, cursor: 'pointer',
                                    boxShadow: `0 4px 14px ${primaryColor}50`,
                                    transition: 'opacity 0.2s',
                                }, children: "Verify My Identity" })] })), step === 3 && result && (_jsx(ResultDisplay, { result: result, onRetry: reset, primaryColor: primaryColor }))] }))] }));
}
