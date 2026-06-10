# KYC React Plugin

A comprehensive, customizable React plugin for KYC (Know Your Customer) verification. Supports ID document OCR, liveness detection, and face matching with multiple flow options.

**Features:**
- Full KYC verification in one request or multi-step sessions
- Standalone liveness detection (photo & video)
- Face matching between ID photos and selfies
- Verification status tracking and resumption
- Full TypeScript support with type-safe API
- Custom error handling with detailed messages
- Configurable timeouts and retry logic

## Installation

```bash
npm install kyc-react
# or
yarn add kyc-react
```

## Quick Start

### Full KYC Verification (Single Request)

```tsx
import { KYCClient, useFullKYC } from 'kyc-react';

function MyComponent() {
  const client = new KYCClient({ baseUrl: 'https://api.example.com' });
  const { loading, error, result, verify } = useFullKYC(client);

  const handleVerify = async (idFile: File, selfieFile: File) => {
    try {
      const result = await verify({
        idDocument: idFile,
        selfie: selfieFile,
        userId: 'user-123', // optional
      });
      console.log('Verification passed:', result.verified);
    } catch (error) {
      console.error('Verification failed:', error);
    }
  };

  return (
    <div>
      <button onClick={() => handleVerify(idFile, selfieFile)}>
        Verify
      </button>
      {loading && <p>Verifying...</p>}
      {error && <p>Error: {error.message}</p>}
      {result && <p>Verified: {result.verified}</p>}
    </div>
  );
}
```

## Core Components

### KYCClient

Low-level API client that mirrors the Dart controller. Handles all HTTP requests to the backend.

```tsx
import { KYCClient } from 'kyc-react';

const client = new KYCClient({
  baseUrl: 'https://api.example.com',
  timeout: 60000, // 60 seconds
  headers: { 'Authorization': 'Bearer token' },
  onError: (error) => console.error('KYC Error:', error),
});

// Use client directly
const result = await client.verify({
  idDocument: idFile,
  selfie: selfieFile,
  userId: 'user-123',
});
```

## Hooks

### useKYCClient

Initialize and cache a KYC client instance.

```tsx
import { useKYCClient } from 'kyc-react';

function MyComponent() {
  const client = useKYCClient({
    baseUrl: 'https://api.example.com',
  });
  // ...
}
```

### useFullKYC

Full KYC verification in a single request. Best for simple flows.

```tsx
const { loading, error, result, progress, verify, reset } = useFullKYC(client);

await verify({
  idDocument: frontFile,
  selfie: selfieFile,
  idDocumentBack: backFile, // optional
  userId: 'user-123', // optional
});

// Result includes:
// - verified: boolean
// - status: string ('approved' | 'pending' | 'rejected')
// - ocr: { surname, given_names, doc_number, date_of_birth, expiry_date }
// - liveness: { is_live, confidence }
// - face_match: { match, similarity }
```

### useSessionKYC

Multi-step session-based verification. Allows pausing and resuming between steps.

```tsx
const {
  sessionId,
  currentStep, // 'init' | 'id-upload' | 'liveness-video' | 'selfie' | 'complete'
  stepProgress,
  loading,
  error,
  result,
  startSession,
  uploadIdDocument,
  uploadLivenessVideo,
  uploadSelfie,
  getSessionStatus,
  goToStep,
  reset,
} = useSessionKYC(client);

// Step 1: Start session
const sessionId = await startSession('user-123');

// Step 2: Upload ID document
await uploadIdDocument({ front: idFrontFile, back: idBackFile });

// Step 3: Upload liveness video (10 seconds)
await uploadLivenessVideo(videoFile);

// Step 4: Upload selfie
await uploadSelfie(selfieFile);

// Track progress
console.log(stepProgress);
// { init: 'complete', 'id-upload': 'complete', ... }
```

### useLiveness

Standalone liveness detection.

```tsx
const { loading, error, result, checkLiveness, checkLivenessVideo, reset } = useLiveness(client);

// Photo-based liveness
const livenessPhotoResult = await checkLiveness(selfieFile);

// Video-based liveness (2-7 seconds, detects blink & head movement)
const livenessVideoResult = await checkLivenessVideo(videoFile);

// Result includes:
// - is_live: boolean
// - confidence: number (0-1)
```

### useFaceMatch

Standalone face matching.

```tsx
const { loading, error, result, matchFaces, reset } = useFaceMatch(client);

const matchResult = await matchFaces({
  idPhoto: idPhotoFile, // from ID document
  selfie: selfieFile,
});

// Result includes:
// - match: boolean
// - similarity: number (0-1)
```

### useVerificationStatus

Track verification status and resume interrupted verifications.

```tsx
const {
  loading,
  error,
  status,
  resumeData,
  checkStatus,
  getVerification,
  finalizeVerification,
  resumeVerification,
  reset,
} = useVerificationStatus(client);

// Check status by user ID
const status = await checkStatus('user-123');
// Returns: { verified, status, tech_passed, external_service_updated, ... }

// Get details by verification ID
const verification = await getVerification('verification-id');

// Finalize and trigger external service
await finalizeVerification('verification-id');

// Resume interrupted verification
const resume = await resumeVerification('user-123');
// Returns: { completed_steps, next_step, current_session_id, ... }
```

## Flow Examples

### Example 1: Simple Full Verification

```tsx
function SimpleKYC() {
  const client = useKYCClient({ baseUrl: 'https://api.example.com' });
  const { loading, error, result, verify } = useFullKYC(client);
  const [idFile, setIdFile] = useState<File | null>(null);
  const [selfieFile, setSelfieFile] = useState<File | null>(null);

  const handleVerify = async () => {
    if (!idFile || !selfieFile) return;
    try {
      await verify({ idDocument: idFile, selfie: selfieFile });
    } catch (err) {
      console.error('Verification failed:', err);
    }
  };

  return (
    <div>
      <input type="file" onChange={(e) => setIdFile(e.target.files?.[0])} />
      <input type="file" onChange={(e) => setSelfieFile(e.target.files?.[0])} />
      <button onClick={handleVerify} disabled={loading}>
        {loading ? 'Verifying...' : 'Verify'}
      </button>
      {error && <p style={{ color: 'red' }}>{error.message}</p>}
      {result && (
        <p style={{ color: result.verified ? 'green' : 'red' }}>
          {result.verified ? 'Verified!' : 'Verification failed'}
        </p>
      )}
    </div>
  );
}
```

### Example 2: Multi-Step Session with Progress Tracking

```tsx
function SessionKYC() {
  const client = useKYCClient({ baseUrl: 'https://api.example.com' });
  const {
    currentStep,
    sessionId,
    stepProgress,
    startSession,
    uploadIdDocument,
    uploadSelfie,
    reset,
  } = useSessionKYC(client, 'user-123');

  const handleStart = async () => {
    await startSession('user-123');
  };

  const handleIDUpload = async (file: File) => {
    await uploadIdDocument({ front: file });
  };

  const handleSelfieUpload = async (file: File) => {
    await uploadSelfie(file);
  };

  return (
    <div>
      <h2>Step Progress</h2>
      {Object.entries(stepProgress).map(([step, status]) => (
        <div key={step}>
          {step}: <span style={{ color: status === 'complete' ? 'green' : 'gray' }}>{status}</span>
        </div>
      ))}

      {currentStep === 'init' && <button onClick={handleStart}>Start</button>}
      {currentStep === 'id-upload' && (
        <input type="file" onChange={(e) => handleIDUpload(e.target.files?.[0]!)} />
      )}
      {currentStep === 'selfie' && (
        <input type="file" onChange={(e) => handleSelfieUpload(e.target.files?.[0]!)} />
      )}
      {currentStep === 'complete' && <p>Verification complete!</p>}

      <button onClick={reset}>Reset</button>
    </div>
  );
}
```

### Example 3: Liveness + Face Match

```tsx
function LivenessAndFaceMatch() {
  const client = useKYCClient({ baseUrl: 'https://api.example.com' });
  const { checkLivenessVideo, result: livenessResult } = useLiveness(client);
  const { matchFaces, result: faceMatchResult } = useFaceMatch(client);

  const handleLivenessCheck = async (videoFile: File) => {
    const result = await checkLivenessVideo(videoFile);
    console.log('Is live?', result.is_live, 'Confidence:', result.confidence);
  };

  const handleFaceMatch = async (idPhotoFile: File, selfieFile: File) => {
    const result = await matchFaces({ idPhoto: idPhotoFile, selfie: selfieFile });
    console.log('Face match?', result.match, 'Similarity:', result.similarity);
  };

  return (
    <div>
      <h3>Liveness Check</h3>
      <input type="file" onChange={(e) => handleLivenessCheck(e.target.files?.[0]!)} />
      {livenessResult && <p>Is Live: {livenessResult.is_live ? 'Yes' : 'No'}</p>}

      <h3>Face Matching</h3>
      <input type="file" onChange={(e) => handleFaceMatch(e.target.files?.[0]!, selfieFile)} />
      {faceMatchResult && <p>Face Match: {faceMatchResult.match ? 'Yes' : 'No'}</p>}
    </div>
  );
}
```

## Error Handling

```tsx
import { KYCClient, KYCReuploadRequiredException } from 'kyc-react';

const client = new KYCClient({
  baseUrl: 'https://api.example.com',
  onError: (error) => {
    if (error instanceof KYCReuploadRequiredException) {
      console.log('Missing fields:', error.missingFields);
      // Show user which fields need to be recaptured
    } else {
      console.error('API Error:', error.message, 'Status:', error.statusCode);
    }
  },
});

try {
  const result = await client.verify({ idDocument, selfie });
} catch (error) {
  if (error instanceof KYCReuploadRequiredException) {
    // Re-upload required
    console.log('Please re-upload:', error.missingFields);
  } else {
    console.error('Verification error:', error.message);
  }
}
```

## Customization

### Custom Headers & Timeouts

```tsx
const client = new KYCClient({
  baseUrl: 'https://api.example.com',
  timeout: 60000, // 60 seconds
  headers: {
    'Authorization': 'Bearer your-token',
    'X-Custom-Header': 'value',
  },
  onError: (error) => {
    // Global error handler
  },
});
```

### Resume Interrupted Verification

```tsx
const { resumeVerification } = useVerificationStatus(client);

// User can resume where they left off
const resumeData = await resumeVerification('user-123');
// Returns: { completed_steps: ['id-upload'], next_step: 'liveness-video', ... }
```

## API Response Types

### KYCResult
```typescript
{
  verified: boolean;
  status?: 'approved' | 'pending' | 'rejected';
  tech_passed?: boolean;
  external_service_updated?: boolean;
  ocr?: {
    surname: string;
    given_names: string;
    doc_number: string;
    date_of_birth: string;
    expiry_date: string;
  };
  liveness?: { is_live: boolean; confidence: number };
  face_match?: { match: boolean; similarity: number };
}
```

### LivenessResult
```typescript
{
  is_live: boolean;
  confidence: number;
  liveness_score?: number;
}
```

### FaceMatchResult
```typescript
{
  match: boolean;
  similarity: number;
  confidence?: number;
}
```

## TypeScript Support

Full TypeScript support out of the box:

```tsx
import type { KYCResult, LivenessResult, FaceMatchResult, KYCConfig } from 'kyc-react';

function myComponent(): React.ReactNode {
  const handleVerification = async (result: KYCResult) => {
    // TypeScript knows all properties of KYCResult
    if (result.verified) {
      console.log(result.ocr?.surname);
    }
  };

  return null;
}
```

## License

MIT
