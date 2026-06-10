import type { KYCResult } from '../types';

interface Props {
  result:       KYCResult;
  onRetry:      () => void;
  primaryColor: string;
}

interface RowProps { label: string; value: string | number | undefined; }
function Row({ label, value }: RowProps) {
  if (!value) return null;
  return (
    <div style={{
      display: 'flex', justifyContent: 'space-between', alignItems: 'center',
      padding: '8px 0', borderBottom: '1px solid #f3f4f6', fontSize: 13,
    }}>
      <span style={{ color: '#6b7280' }}>{label}</span>
      <span style={{ fontWeight: 500 }}>{value}</span>
    </div>
  );
}

export function ResultDisplay({ result, onRetry, primaryColor }: Props) {
  const pass = result.verified;
  const pct  = Math.round(result.faceMatchScore * 100);

  return (
    <div style={{ padding: '1.5rem 2rem' }}>
      {/* Status banner */}
      <div style={{
        textAlign: 'center', padding: '1.5rem',
        background: pass ? '#f0fdf4' : '#fef2f2',
        borderRadius: 12, marginBottom: 20,
        border: `1px solid ${pass ? '#bbf7d0' : '#fecaca'}`,
      }}>
        <div style={{ fontSize: 52 }}>{pass ? '✅' : '❌'}</div>
        <h2 style={{
          fontSize: 20, fontWeight: 700, marginTop: 10,
          color: pass ? '#15803d' : '#b91c1c',
        }}>
          {pass ? 'Identity Verified' : 'Verification Failed'}
        </h2>
        {result.rawError && (
          <p style={{ color: '#b91c1c', fontSize: 12, marginTop: 6 }}>{result.rawError}</p>
        )}
      </div>

      {/* Summary checks */}
      <div style={{ display: 'flex', gap: 8, marginBottom: 16 }}>
        {[
          { label: 'Document OCR',  ok: !!result.documentNumber },
          { label: 'Liveness',      ok: result.isLive           },
          { label: 'Face Match',    ok: result.faceMatchScore >= 0.4 },
        ].map(c => (
          <div key={c.label} style={{
            flex: 1, textAlign: 'center', padding: '10px 6px', borderRadius: 8,
            background: c.ok ? '#f0fdf4' : '#fef2f2',
            border: `1px solid ${c.ok ? '#bbf7d0' : '#fecaca'}`,
            fontSize: 12,
          }}>
            <div style={{ fontSize: 18 }}>{c.ok ? '✓' : '✗'}</div>
            <div style={{ color: c.ok ? '#15803d' : '#b91c1c', marginTop: 4, fontWeight: 500 }}>{c.label}</div>
          </div>
        ))}
      </div>

      {/* Document details */}
      {pass && (
        <div style={{ background: '#f9fafb', borderRadius: 8, padding: '0.5rem 1rem', marginBottom: 16 }}>
          <Row label="Full Name"    value={result.documentName}   />
          <Row label="Doc Number"   value={result.documentNumber} />
          <Row label="Date of Birth" value={result.dateOfBirth}   />
          <Row label="Expiry Date"  value={result.expiryDate}     />
          <Row label="Face Match"   value={`${pct}%`}             />
        </div>
      )}

      {/* Face match bar */}
      <div style={{ marginBottom: 20 }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: 12, color: '#6b7280', marginBottom: 6 }}>
          <span>Face Similarity Score</span>
          <span style={{ fontWeight: 600 }}>{pct}%</span>
        </div>
        <div style={{ height: 8, background: '#e5e7eb', borderRadius: 4, overflow: 'hidden' }}>
          <div style={{
            height: '100%', borderRadius: 4,
            width: `${pct}%`,
            background: pct >= 50 ? '#22c55e' : pct >= 35 ? '#f59e0b' : '#ef4444',
            transition: 'width 0.6s ease',
          }} />
        </div>
      </div>

      <button
        onClick={onRetry}
        style={{
          width: '100%', padding: 13,
          background: 'transparent', color: primaryColor,
          border: `1.5px solid ${primaryColor}`, borderRadius: 10,
          fontSize: 14, cursor: 'pointer', fontWeight: 500,
          transition: 'all 0.2s',
        }}
      >
        Start Again
      </button>
    </div>
  );
}
