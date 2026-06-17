import { useEffect } from 'react';
import { useKYC }        from './hooks/useKYC';
import { IDCapture }     from './components/IDCapture';
import { SelfieCapture } from './components/SelfieCapture';
import { ResultDisplay } from './components/ResultDisplay';
import { StepIndicator } from './components/StepIndicator';
import type { KYCConfig } from './types';

export function KYCVerification({
  apiBaseUrl,
  onSuccess,
  onFailure,
  primaryColor = '#4F46E5',
  title = 'Identity Verification',
}: KYCConfig) {
  const { step, loading, result, submitID, submitSelfie, verify, reset } = useKYC(apiBaseUrl);

  useEffect(() => {
    if (!result) return;
    result.verified ? onSuccess?.(result) : onFailure?.(result);
  }, [result]);

  return (
    <div style={{
      maxWidth: 480, margin: '0 auto',
      fontFamily: 'system-ui, -apple-system, sans-serif',
      border: '1px solid #e5e7eb', borderRadius: 16,
      overflow: 'hidden', boxShadow: '0 4px 24px rgba(0,0,0,0.08)',
    }}>
      {/* Header */}
      <div style={{ backgroundColor: primaryColor, padding: '16px 24px' }}>
        <h1 style={{ color: '#fff', margin: 0, fontSize: 20, fontWeight: 700 }}>{title}</h1>
        <p style={{ color: 'rgba(255,255,255,0.75)', margin: '4px 0 0', fontSize: 12 }}>
          Secure identity verification
        </p>
      </div>

      {/* Step indicator */}
      {step < 3 && (
        <div style={{ padding: '16px 24px 0' }}>
          <StepIndicator currentStep={step} primaryColor={primaryColor} />
        </div>
      )}

      {/* Content */}
      {loading ? (
        <div style={{ textAlign: 'center', padding: '4rem 2rem' }}>
          <div style={{ fontSize: 48, animation: 'spin 1s linear infinite' }}>⏳</div>
          <p style={{ color: '#6b7280', marginTop: 16, fontWeight: 500 }}>Verifying your identity…</p>
          <p style={{ color: '#9ca3af', fontSize: 12, marginTop: 4 }}>This may take a few seconds</p>
          <style>{`@keyframes spin { to { transform: rotate(360deg); } }`}</style>
        </div>
      ) : (
        <>
          {step === 0 && <IDCapture     onCaptured={submitID}     primaryColor={primaryColor} />}
          {step === 1 && <SelfieCapture onCaptured={submitSelfie} primaryColor={primaryColor} />}
          {step === 2 && (
            <div style={{ padding: '2rem', textAlign: 'center' }}>
              <div style={{ fontSize: 60, marginBottom: 16 }}>🔍</div>
              <h2 style={{ fontSize: 18, fontWeight: 600, marginBottom: 8 }}>Ready to Verify</h2>
              <p style={{ color: '#6b7280', fontSize: 13, marginBottom: 24 }}>
                Both your ID document and selfie have been captured.
              </p>
              <div style={{ background: '#f9fafb', borderRadius: 8, padding: '12px 16px', marginBottom: 24, textAlign: 'left' }}>
                <div style={{ fontSize: 13, color: '#374151', marginBottom: 6 }}>✅  ID document uploaded</div>
                <div style={{ fontSize: 13, color: '#374151' }}>✅  Selfie captured</div>
              </div>
              <button
                onClick={verify}
                style={{
                  width: '100%', padding: 14,
                  backgroundColor: primaryColor, color: '#fff',
                  border: 'none', borderRadius: 12,
                  fontSize: 15, fontWeight: 600, cursor: 'pointer',
                  boxShadow: `0 4px 14px ${primaryColor}50`,
                  transition: 'opacity 0.2s',
                }}
              >
                Verify My Identity
              </button>
            </div>
          )}
          {step === 3 && result && (
            <ResultDisplay result={result} onRetry={reset} primaryColor={primaryColor} />
          )}
        </>
      )}
    </div>
  );
}
