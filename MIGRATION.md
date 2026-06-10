# Migration Guide: Old → New KYC React Plugin

This guide helps you migrate from the simple `useKYC` hook to the new comprehensive KYC client architecture.

## Overview of Changes

| Aspect | Old | New |
|--------|-----|-----|
| API Client | Manual fetch in hook | `KYCClient` class with full error handling |
| Hook Structure | Single monolithic `useKYC` | Multiple specialized hooks |
| Flow Options | Only full verification | Full + session-based + standalone checks |
| Error Handling | Basic try-catch | Custom error types (`KYCError`, `KYCReuploadRequiredException`) |
| TypeScript Support | Partial | Full with complete type definitions |
| Customization | Limited | High (custom headers, timeouts, error handlers) |
| Status Tracking | None | Full support with resumption |

## Migration Path

### Step 1: Create a KYCClient

**Before:**
```tsx
function MyComponent() {
  const apiBaseUrl = 'https://api.example.com';
  // ...
}
```

**After:**
```tsx
import { useKYCClient } from 'kyc-react';

function MyComponent() {
  const client = useKYCClient({
    baseUrl: 'https://api.example.com',
    timeout: 60000, // optional
    headers: { 'Authorization': 'Bearer token' }, // optional
  });
  // ...
}
```

### Step 2: Replace `useKYC` Hook

**Before:**
```tsx
import { useKYC } from 'kyc-react';

function VerificationFlow() {
  const { step, idFile, selfie, loading, result, submitID, submitSelfie, verify, reset } = 
    useKYC('https://api.example.com');

  const handleVerify = async () => {
    const result = await verify();
    if (result.verified) {
      console.log('Success');
    } else {
      console.log('Failed:', result.rawError);
    }
  };

  return (
    <div>
      {step === 0 && <input onChange={(e) => submitID(e.target.files[0])} />}
      {step === 1 && <input onChange={(e) => submitSelfie(e.target.files[0])} />}
      {step === 2 && <button onClick={handleVerify}>Verify</button>}
      {step === 3 && <p>{result?.verified ? 'Success' : 'Failed'}</p>}
    </div>
  );
}
```

**After (Full KYC):**
```tsx
import { useKYCClient, useFullKYC } from 'kyc-react';

function VerificationFlow() {
  const client = useKYCClient({ baseUrl: 'https://api.example.com' });
  const { loading, error, result, verify } = useFullKYC(client);
  const [idFile, setIdFile] = useState<File | null>(null);
  const [selfieFile, setSelfieFile] = useState<File | null>(null);

  const handleVerify = async () => {
    try {
      const result = await verify({
        idDocument: idFile!,
        selfie: selfieFile!,
      });
      console.log('Success:', result.verified);
    } catch (error) {
      console.error('Failed:', error.message);
    }
  };

  return (
    <div>
      <input onChange={(e) => setIdFile(e.target.files?.[0])} />
      <input onChange={(e) => setSelfieFile(e.target.files?.[0])} />
      <button onClick={handleVerify} disabled={loading}>
        {loading ? 'Verifying...' : 'Verify'}
      </button>
      {error && <p style={{ color: 'red' }}>{error.message}</p>}
      {result && <p style={{ color: result.verified ? 'green' : 'red' }}>
        {result.verified ? 'Success!' : 'Failed'}
      </p>}
    </div>
  );
}
```

**After (Session-Based - Multi-Step):**
```tsx
import { useKYCClient, useSessionKYC } from 'kyc-react';

function SessionVerificationFlow() {
  const client = useKYCClient({ baseUrl: 'https://api.example.com' });
  const {
    currentStep,
    loading,
    error,
    result,
    startSession,
    uploadIdDocument,
    uploadSelfie,
  } = useSessionKYC(client);

  const handleStart = async () => {
    await startSession('user-123');
  };

  const handleUploadID = async (file: File) => {
    await uploadIdDocument({ front: file });
  };

  const handleUploadSelfie = async (file: File) => {
    await uploadSelfie(file);
  };

  return (
    <div>
      {currentStep === 'init' && <button onClick={handleStart}>Start</button>}
      {currentStep === 'id-upload' && (
        <input onChange={(e) => handleUploadID(e.target.files[0])} />
      )}
      {currentStep === 'selfie' && (
        <input onChange={(e) => handleUploadSelfie(e.target.files[0])} />
      )}
      {currentStep === 'complete' && (
        <p>{result?.verified ? 'Success!' : 'Failed'}</p>
      )}
      {error && <p style={{ color: 'red' }}>{error.message}</p>}
    </div>
  );
}
```

### Step 3: Handle Errors Better

**Before:**
```tsx
const result = await verify();
if (result?.rawError) {
  console.error(result.rawError);
}
```

**After:**
```tsx
import { KYCReuploadRequiredException } from 'kyc-react';

try {
  const result = await verify({ idDocument, selfie });
} catch (error) {
  if (error instanceof KYCReuploadRequiredException) {
    console.error('Please re-upload:', error.missingFields);
    // Show specific UI for missing fields
  } else {
    console.error('Verification failed:', error.message);
  }
}
```

### Step 4: Add New Features

The new plugin enables features that weren't available before:

**Standalone Liveness:**
```tsx
import { useLiveness } from 'kyc-react';

function LivenessCheck() {
  const client = useKYCClient({ baseUrl: 'https://api.example.com' });
  const { checkLivenessVideo, result } = useLiveness(client);

  return (
    <div>
      <input type="file" onChange={(e) => checkLivenessVideo(e.target.files[0])} />
      {result?.is_live && <p>✓ Real person detected</p>}
    </div>
  );
}
```

**Standalone Face Match:**
```tsx
import { useFaceMatch } from 'kyc-react';

function FaceMatching() {
  const client = useKYCClient({ baseUrl: 'https://api.example.com' });
  const { matchFaces, result } = useFaceMatch(client);

  return (
    <div>
      <input onChange={(e) => setIdPhoto(e.target.files[0])} />
      <input onChange={(e) => setSelfie(e.target.files[0])} />
      <button onClick={() => matchFaces({ idPhoto, selfie })}>
        Match Faces
      </button>
      {result?.match && <p>✓ Face match!</p>}
    </div>
  );
}
```

**Status Checking & Resumption:**
```tsx
import { useVerificationStatus } from 'kyc-react';

function CheckStatus() {
  const client = useKYCClient({ baseUrl: 'https://api.example.com' });
  const { checkStatus, resumeVerification } = useVerificationStatus(client);

  const handleCheckStatus = async () => {
    const status = await checkStatus('user-123');
    console.log('Verified?', status.verified);
  };

  const handleResume = async () => {
    const resumeData = await resumeVerification('user-123');
    console.log('Next step:', resumeData.next_step);
  };

  return (
    <div>
      <button onClick={handleCheckStatus}>Check Status</button>
      <button onClick={handleResume}>Resume Verification</button>
    </div>
  );
}
```

## Breaking Changes

### Hook Return Type
Old `useKYC` returned a simple flat object. New hooks return more detailed state:

```tsx
// Old
const { step, idFile, selfie, loading, result, verify } = useKYC(url);

// New (useFullKYC)
const { loading, error, result, progress, verify, reset } = useFullKYC(client);
```

### Result Structure
Old result included `documentName`, `faceMatchScore`, `isLive`. New result includes the full API response:

```tsx
// Old
result.documentName → result.ocr?.surname
result.faceMatchScore → result.face_match?.similarity
result.isLive → result.liveness?.is_live

// New
result.ocr?.given_names
result.ocr?.doc_number
result.ocr?.date_of_birth
result.ocr?.expiry_date
result.external_service_updated
result.tech_passed
```

### Error Structure
Old used `result.rawError`. New uses standard exceptions:

```tsx
// Old
if (result?.rawError) { }

// New
try {
  await verify(params);
} catch (error) {
  // error is a KYCError instance
}
```

## Quick Reference

| Feature | Old Hook | New Hook |
|---------|----------|----------|
| Full verification | `useKYC()` → `verify()` | `useFullKYC()` → `verify()` |
| Session-based | ❌ Not supported | `useSessionKYC()` |
| Liveness check | ❌ Not supported | `useLiveness()` |
| Face matching | ❌ Not supported | `useFaceMatch()` |
| Status checking | ❌ Not supported | `useVerificationStatus()` |
| Custom timeouts | ❌ Not supported | `useKYCClient()` |
| Custom headers | ❌ Not supported | `useKYCClient()` |
| Error handling | `result.rawError` | `KYCError` exceptions |
| Reupload errors | ❌ Not supported | `KYCReuploadRequiredException` |
| Resume flow | ❌ Not supported | `useVerificationStatus()` |

## Backward Compatibility

If you want to keep using the old simple API while gradually migrating:

```tsx
import { useKYCClient, useFullKYC } from 'kyc-react';

// Create a wrapper for the old interface
function useKYC_Legacy(apiBaseUrl: string) {
  const client = useKYCClient({ baseUrl: apiBaseUrl });
  const { loading, error, result, verify } = useFullKYC(client);
  const [step, setStep] = useState(0);
  const [idFile, setIdFile] = useState<File | null>(null);
  const [selfie, setSelfie] = useState<File | null>(null);

  const submitID = (f: File) => { setIdFile(f); setStep(1); };
  const submitSelfie = (f: File) => { setSelfie(f); setStep(2); };

  const verify_legacy = async () => {
    if (!idFile || !selfie) throw new Error('Missing files');
    const res = await verify({ idDocument: idFile, selfie });
    setStep(3);
    return {
      verified: res.verified,
      faceMatchScore: res.face_match?.similarity ?? 0,
      isLive: res.liveness?.is_live ?? false,
      documentName: res.ocr?.surname,
      documentNumber: res.ocr?.doc_number,
      dateOfBirth: res.ocr?.date_of_birth,
      expiryDate: res.ocr?.expiry_date,
      rawError: error?.message,
    };
  };

  const reset = () => { setStep(0); setIdFile(null); setSelfie(null); };

  return { step, idFile, selfie, loading, result, submitID, submitSelfie, verify: verify_legacy, reset };
}

// Now use it like before
const { step, verify } = useKYC_Legacy('https://api.example.com');
```

## Getting Help

- Full documentation: See `README.md`
- Practical examples: See `EXAMPLES.md`
- API types: Check `src/types.ts` and `src/client.ts`

## Summary

The new plugin provides:
- ✅ More customization options
- ✅ Better error handling
- ✅ Multiple flow types (full, session-based, standalone)
- ✅ Status tracking and resumption
- ✅ Full TypeScript support
- ✅ Mirrors Dart plugin functionality exactly

Migrate gradually and use the examples as templates for your specific use case.
