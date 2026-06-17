import { useRef, useState } from 'react';

export interface SelfieCaptureProps {
  onCaptured:   (file: File) => void;
  primaryColor: string;
}

export function SelfieCapture({ onCaptured, primaryColor }: SelfieCaptureProps) {
  const fileRef = useRef<HTMLInputElement>(null);
  const [drag, setDrag]       = useState(false);
  const [preview, setPreview] = useState<string | null>(null);

  function handle(file: File) {
    if (!file.type.startsWith('image/')) return;
    const reader = new FileReader();
    reader.onload = e => setPreview(e.target?.result as string);
    reader.readAsDataURL(file);
    onCaptured(file);
  }

  return (
    <div style={{ padding: '1.5rem 2rem' }}>
      <h2 style={{ fontSize: 18, fontWeight: 600, marginBottom: 6 }}>Take a Selfie</h2>
      <p style={{ color: '#6b7280', fontSize: 13, marginBottom: 20, lineHeight: 1.5 }}>
        A clear, front-facing photo with good lighting. No sunglasses or hats.
      </p>

      <div style={{ display: 'flex', gap: 10, marginBottom: 16 }}>
        {[
          { icon: '💡', text: 'Good lighting' },
          { icon: '👀', text: 'Face the camera' },
          { icon: '🚫', text: 'No obstructions' },
        ].map(tip => (
          <div key={tip.text} style={{
            flex: 1, background: '#f9fafb', borderRadius: 8,
            padding: '8px 6px', textAlign: 'center', fontSize: 11, color: '#6b7280',
          }}>
            <div style={{ fontSize: 18, marginBottom: 4 }}>{tip.icon}</div>
            {tip.text}
          </div>
        ))}
      </div>

      <div
        onClick={() => fileRef.current?.click()}
        onDragOver={e => { e.preventDefault(); setDrag(true); }}
        onDragLeave={() => setDrag(false)}
        onDrop={e => { e.preventDefault(); setDrag(false); const f = e.dataTransfer.files[0]; if (f) handle(f); }}
        style={{
          border: `2px dashed ${drag ? primaryColor : primaryColor + '60'}`,
          borderRadius: 12, padding: preview ? '1rem' : '2rem 1.5rem',
          textAlign: 'center', cursor: 'pointer',
          background: drag ? `${primaryColor}10` : `${primaryColor}06`,
          transition: 'all 0.2s',
        }}
      >
        {preview ? (
          <img src={preview} alt="Selfie preview"
            style={{ maxWidth: '100%', maxHeight: 200, borderRadius: 8, objectFit: 'contain' }} />
        ) : (
          <>
            <div style={{ fontSize: 44, marginBottom: 12 }}>🤳</div>
            <p style={{ color: '#374151', fontWeight: 500, marginBottom: 4 }}>
              Upload a selfie or drag &amp; drop
            </p>
            <p style={{ color: '#9ca3af', fontSize: 12 }}>JPG, PNG, WEBP — up to 10 MB</p>
          </>
        )}
        <input ref={fileRef} type="file" accept="image/*" capture="user" style={{ display: 'none' }}
          onChange={e => { const f = e.target.files?.[0]; if (f) handle(f); }} />
      </div>

      {preview && (
        <p style={{ textAlign: 'center', marginTop: 12, fontSize: 13, color: primaryColor, fontWeight: 500 }}>
          ✓ Selfie captured — ready to verify.
        </p>
      )}
    </div>
  );
}
