# KYC React Plugin - Advanced Examples

Complete, runnable examples for different KYC verification scenarios.

## Example 1: Complete Multi-Step Verification with UI

```tsx
import React, { useState } from 'react';
import { useKYCClient, useSessionKYC } from 'kyc-react';

function CompleteKYCFlow() {
  const client = useKYCClient({ baseUrl: 'https://api.example.com' });
  const {
    currentStep,
    sessionId,
    stepProgress,
    loading,
    error,
    result,
    startSession,
    uploadIdDocument,
    uploadLivenessVideo,
    uploadSelfie,
    reset,
  } = useSessionKYC(client);

  const [userId, setUserId] = useState('');
  const [idFront, setIdFront] = useState<File | null>(null);
  const [idBack, setIdBack] = useState<File | null>(null);
  const [livenessVideo, setLivenessVideo] = useState<File | null>(null);
  const [selfie, setSelfie] = useState<File | null>(null);

  const handleStartVerification = async () => {
    if (!userId) {
      alert('Please enter a user ID');
      return;
    }
    try {
      await startSession(userId);
    } catch (error) {
      console.error('Failed to start session:', error);
    }
  };

  const handleIDUpload = async () => {
    if (!idFront) {
      alert('Please select an ID document');
      return;
    }
    try {
      await uploadIdDocument({ front: idFront, back: idBack || undefined });
    } catch (error) {
      console.error('Failed to upload ID:', error);
    }
  };

  const handleLivenessUpload = async () => {
    if (!livenessVideo) {
      alert('Please record a liveness video');
      return;
    }
    try {
      await uploadLivenessVideo(livenessVideo);
    } catch (error) {
      console.error('Failed to upload liveness video:', error);
    }
  };

  const handleSelfieUpload = async () => {
    if (!selfie) {
      alert('Please take a selfie');
      return;
    }
    try {
      await uploadSelfie(selfie);
    } catch (error) {
      console.error('Failed to upload selfie:', error);
    }
  };

  return (
    <div style={{ maxWidth: '600px', margin: '0 auto', padding: '20px' }}>
      <h1>KYC Verification</h1>

      {/* Step Progress */}
      <div style={{ marginBottom: '20px', padding: '10px', backgroundColor: '#f5f5f5', borderRadius: '4px' }}>
        <h3>Progress</h3>
        {Object.entries(stepProgress).map(([step, status]) => (
          <div key={step} style={{ marginBottom: '8px' }}>
            <span>{step}: </span>
            <span
              style={{
                padding: '4px 8px',
                borderRadius: '4px',
                backgroundColor:
                  status === 'complete' ? '#4caf50' : status === 'error' ? '#f44336' : '#999',
                color: 'white',
                fontSize: '12px',
              }}
            >
              {status}
            </span>
          </div>
        ))}
        {sessionId && <p>Session ID: {sessionId}</p>}
      </div>

      {error && (
        <div style={{ padding: '10px', backgroundColor: '#ffebee', borderRadius: '4px', marginBottom: '20px' }}>
          <strong>Error:</strong> {error.message}
          {error.missingFields && <p>Missing fields: {error.missingFields.join(', ')}</p>}
        </div>
      )}

      {/* Step: Initialization */}
      {currentStep === 'init' && (
        <div style={{ marginBottom: '20px', padding: '20px', backgroundColor: '#e3f2fd', borderRadius: '4px' }}>
          <h3>Step 1: Start Verification</h3>
          <input
            type="text"
            placeholder="Enter your user ID"
            value={userId}
            onChange={(e) => setUserId(e.target.value)}
            style={{ width: '100%', padding: '8px', marginBottom: '10px', boxSizing: 'border-box' }}
          />
          <button
            onClick={handleStartVerification}
            disabled={loading || !userId}
            style={{
              width: '100%',
              padding: '10px',
              backgroundColor: '#2196f3',
              color: 'white',
              border: 'none',
              borderRadius: '4px',
              cursor: 'pointer',
              opacity: loading ? 0.6 : 1,
            }}
          >
            {loading ? 'Starting...' : 'Start Session'}
          </button>
        </div>
      )}

      {/* Step: ID Document Upload */}
      {currentStep === 'id-upload' && (
        <div style={{ marginBottom: '20px', padding: '20px', backgroundColor: '#e8f5e9', borderRadius: '4px' }}>
          <h3>Step 2: Upload ID Document</h3>
          <label>
            <p>Front of ID *</p>
            <input
              type="file"
              accept="image/*"
              onChange={(e) => setIdFront(e.target.files?.[0] || null)}
              style={{ width: '100%', marginBottom: '10px' }}
            />
          </label>
          <label>
            <p>Back of ID (optional)</p>
            <input
              type="file"
              accept="image/*"
              onChange={(e) => setIdBack(e.target.files?.[0] || null)}
              style={{ width: '100%', marginBottom: '10px' }}
            />
          </label>
          <button
            onClick={handleIDUpload}
            disabled={loading || !idFront}
            style={{
              width: '100%',
              padding: '10px',
              backgroundColor: '#4caf50',
              color: 'white',
              border: 'none',
              borderRadius: '4px',
              cursor: 'pointer',
              opacity: loading ? 0.6 : 1,
            }}
          >
            {loading ? 'Uploading...' : 'Upload ID'}
          </button>
        </div>
      )}

      {/* Step: Liveness Video */}
      {currentStep === 'liveness-video' && (
        <div style={{ marginBottom: '20px', padding: '20px', backgroundColor: '#fff3e0', borderRadius: '4px' }}>
          <h3>Step 3: Liveness Video (10 seconds)</h3>
          <p>Record yourself blinking and moving your head</p>
          <input
            type="file"
            accept="video/*"
            onChange={(e) => setLivenessVideo(e.target.files?.[0] || null)}
            style={{ width: '100%', marginBottom: '10px' }}
          />
          <button
            onClick={handleLivenessUpload}
            disabled={loading || !livenessVideo}
            style={{
              width: '100%',
              padding: '10px',
              backgroundColor: '#ff9800',
              color: 'white',
              border: 'none',
              borderRadius: '4px',
              cursor: 'pointer',
              opacity: loading ? 0.6 : 1,
            }}
          >
            {loading ? 'Uploading...' : 'Upload Video'}
          </button>
        </div>
      )}

      {/* Step: Selfie */}
      {currentStep === 'selfie' && (
        <div style={{ marginBottom: '20px', padding: '20px', backgroundColor: '#f3e5f5', borderRadius: '4px' }}>
          <h3>Step 4: Take a Selfie</h3>
          <input
            type="file"
            accept="image/*"
            onChange={(e) => setSelfie(e.target.files?.[0] || null)}
            style={{ width: '100%', marginBottom: '10px' }}
          />
          <button
            onClick={handleSelfieUpload}
            disabled={loading || !selfie}
            style={{
              width: '100%',
              padding: '10px',
              backgroundColor: '#9c27b0',
              color: 'white',
              border: 'none',
              borderRadius: '4px',
              cursor: 'pointer',
              opacity: loading ? 0.6 : 1,
            }}
          >
            {loading ? 'Uploading...' : 'Upload Selfie'}
          </button>
        </div>
      )}

      {/* Complete */}
      {currentStep === 'complete' && result && (
        <div
          style={{
            marginBottom: '20px',
            padding: '20px',
            backgroundColor: result.verified ? '#e8f5e9' : '#ffebee',
            borderRadius: '4px',
            border: `2px solid ${result.verified ? '#4caf50' : '#f44336'}`,
          }}
        >
          <h3>{result.verified ? '✓ Verification Successful!' : '✗ Verification Failed'}</h3>
          <p>
            <strong>Status:</strong> {result.status || 'N/A'}
          </p>
          {result.ocr && (
            <div>
              <strong>Extracted Information:</strong>
              <ul>
                <li>Name: {result.ocr.surname}, {result.ocr.given_names}</li>
                <li>ID Number: {result.ocr.doc_number}</li>
                <li>DOB: {result.ocr.date_of_birth}</li>
                <li>Expiry: {result.ocr.expiry_date}</li>
              </ul>
            </div>
          )}
          {result.liveness && (
            <p>
              <strong>Liveness:</strong> {result.liveness.is_live ? 'Real Person' : 'Not Live'} (
              {(result.liveness.confidence * 100).toFixed(1)}%)
            </p>
          )}
          {result.face_match && (
            <p>
              <strong>Face Match:</strong> {result.face_match.match ? 'Match' : 'No Match'} (
              {(result.face_match.similarity * 100).toFixed(1)}%)
            </p>
          )}
          <button
            onClick={reset}
            style={{
              width: '100%',
              marginTop: '10px',
              padding: '10px',
              backgroundColor: '#2196f3',
              color: 'white',
              border: 'none',
              borderRadius: '4px',
              cursor: 'pointer',
            }}
          >
            Start Over
          </button>
        </div>
      )}
    </div>
  );
}

export default CompleteKYCFlow;
```

## Example 2: Standalone Liveness Check

```tsx
import React, { useState } from 'react';
import { useKYCClient, useLiveness } from 'kyc-react';

function LivenessOnlyVerification() {
  const client = useKYCClient({ baseUrl: 'https://api.example.com' });
  const { loading, error, result, checkLivenessVideo, reset } = useLiveness(client);

  const [videoFile, setVideoFile] = useState<File | null>(null);

  const handleUpload = async () => {
    if (!videoFile) return;
    try {
      await checkLivenessVideo(videoFile);
    } catch (error) {
      console.error('Liveness check failed:', error);
    }
  };

  return (
    <div style={{ maxWidth: '400px', margin: '0 auto', padding: '20px' }}>
      <h2>Liveness Detection</h2>

      {!result ? (
        <>
          <input type="file" accept="video/*" onChange={(e) => setVideoFile(e.target.files?.[0] || null)} />
          <button onClick={handleUpload} disabled={loading || !videoFile}>
            {loading ? 'Checking...' : 'Check Liveness'}
          </button>
        </>
      ) : (
        <div>
          <h3>{result.is_live ? '✓ Real Person Detected' : '✗ Not Live'}</h3>
          <p>Confidence: {(result.confidence * 100).toFixed(1)}%</p>
          <button onClick={reset}>Try Again</button>
        </div>
      )}

      {error && <p style={{ color: 'red' }}>{error.message}</p>}
    </div>
  );
}

export default LivenessOnlyVerification;
```

## Example 3: Resume Interrupted Verification

```tsx
import React, { useState, useEffect } from 'react';
import { useKYCClient, useVerificationStatus, useSessionKYC } from 'kyc-react';

function ResumeVerification() {
  const client = useKYCClient({ baseUrl: 'https://api.example.com' });
  const { resumeVerification } = useVerificationStatus(client);
  const { currentStep, startSession, uploadIdDocument, uploadSelfie } = useSessionKYC(client);

  const [userId, setUserId] = useState('');
  const [resumeData, setResumeData] = useState<any>(null);
  const [loading, setLoading] = useState(false);

  const handleResume = async () => {
    setLoading(true);
    try {
      const data = await resumeVerification(userId);
      setResumeData(data);
      console.log('Resume data:', data);
      // data contains: completed_steps, next_step, current_session_id, etc.
    } catch (error) {
      console.error('Failed to resume:', error);
    } finally {
      setLoading(false);
    }
  };

  if (!resumeData) {
    return (
      <div>
        <input
          type="text"
          placeholder="Enter user ID"
          value={userId}
          onChange={(e) => setUserId(e.target.value)}
        />
        <button onClick={handleResume} disabled={loading || !userId}>
          {loading ? 'Loading...' : 'Resume Verification'}
        </button>
      </div>
    );
  }

  return (
    <div>
      <h2>Resume Your Verification</h2>
      <p>Completed: {resumeData.completed_steps?.join(', ')}</p>
      <p>Next step: {resumeData.next_step}</p>
      <p>Current status: {resumeData.status}</p>

      {resumeData.next_step === 'id-document' && <p>Please upload your ID document</p>}
      {resumeData.next_step === 'liveness' && <p>Please record a liveness video</p>}
      {resumeData.next_step === 'selfie' && <p>Please take a selfie</p>}
      {resumeData.next_step === 'complete' && <p>Your verification is complete!</p>}
    </div>
  );
}

export default ResumeVerification;
```

## Example 4: Custom Error Handling

```tsx
import React from 'react';
import { KYCClient, KYCReuploadRequiredException, useFullKYC } from 'kyc-react';

function CustomErrorHandling() {
  const client = new KYCClient({
    baseUrl: 'https://api.example.com',
    onError: (error) => {
      if (error instanceof KYCReuploadRequiredException) {
        console.log('Reupload required for fields:', error.missingFields);
        // Show specific UI for missing fields
      } else {
        console.error('KYC Error:', error.message, 'Status:', error.statusCode);
        // Show generic error message
      }
    },
  });

  const { error, verify } = useFullKYC(client);

  const handleVerify = async (idFile: File, selfieFile: File) => {
    try {
      await verify({ idDocument: idFile, selfie: selfieFile });
    } catch (error) {
      if (error instanceof KYCReuploadRequiredException) {
        // Handle specific error
        console.log('Missing fields:', error.missingFields);
      }
      // Error is already logged via client.onError
    }
  };

  return (
    <div>
      {error && (
        <div style={{ color: 'red' }}>
          <p>Error: {error.message}</p>
          {error instanceof KYCReuploadRequiredException && (
            <p>Please re-upload: {error.missingFields?.join(', ')}</p>
          )}
        </div>
      )}
    </div>
  );
}

export default CustomErrorHandling;
```

## Example 5: Two-Factor KYC (Liveness + Face Match)

```tsx
import React, { useState } from 'react';
import { useKYCClient, useLiveness, useFaceMatch } from 'kyc-react';

function TwoFactorKYC() {
  const client = useKYCClient({ baseUrl: 'https://api.example.com' });
  const { checkLivenessVideo, result: livenessResult } = useLiveness(client);
  const { matchFaces, result: faceMatchResult } = useFaceMatch(client);

  const [step, setStep] = useState<'liveness' | 'face-match' | 'complete'>('liveness');
  const [livenessVideo, setLivenessVideo] = useState<File | null>(null);
  const [idPhoto, setIdPhoto] = useState<File | null>(null);
  const [selfie, setSelfie] = useState<File | null>(null);

  const handleLivenessSubmit = async () => {
    if (livenessVideo) {
      await checkLivenessVideo(livenessVideo);
    }
  };

  const handleFaceMatchSubmit = async () => {
    if (idPhoto && selfie) {
      await matchFaces({ idPhoto, selfie });
    }
  };

  const isVerified = livenessResult?.is_live && faceMatchResult?.match;

  return (
    <div style={{ maxWidth: '500px', margin: '0 auto', padding: '20px' }}>
      <h2>Two-Factor Verification</h2>

      {step === 'liveness' && (
        <div>
          <h3>Step 1: Prove You're Real</h3>
          <p>Record a 10-second video of yourself blinking and moving your head</p>
          <input type="file" accept="video/*" onChange={(e) => setLivenessVideo(e.target.files?.[0] || null)} />
          <button onClick={handleLivenessSubmit}>Check Liveness</button>

          {livenessResult && (
            <div>
              {livenessResult.is_live ? (
                <>
                  <p style={{ color: 'green' }}>✓ Liveness Verified!</p>
                  <button onClick={() => setStep('face-match')}>Next: Face Matching</button>
                </>
              ) : (
                <p style={{ color: 'red' }}>✗ Liveness check failed. Please try again.</p>
              )}
            </div>
          )}
        </div>
      )}

      {step === 'face-match' && (
        <div>
          <h3>Step 2: Face Matching</h3>
          <label>
            <p>Photo from your ID</p>
            <input type="file" accept="image/*" onChange={(e) => setIdPhoto(e.target.files?.[0] || null)} />
          </label>
          <label>
            <p>Your selfie</p>
            <input type="file" accept="image/*" onChange={(e) => setSelfie(e.target.files?.[0] || null)} />
          </label>
          <button onClick={handleFaceMatchSubmit}>Check Face Match</button>

          {faceMatchResult && (
            <div>
              {faceMatchResult.match ? (
                <>
                  <p style={{ color: 'green' }}>✓ Face Match Verified!</p>
                  <button onClick={() => setStep('complete')}>Complete</button>
                </>
              ) : (
                <p style={{ color: 'red' }}>✗ Face mismatch. Please try again.</p>
              )}
            </div>
          )}
        </div>
      )}

      {step === 'complete' && isVerified && (
        <div style={{ padding: '20px', backgroundColor: '#e8f5e9', borderRadius: '4px' }}>
          <h3>✓ Verification Complete!</h3>
          <p>Both liveness and face matching passed.</p>
        </div>
      )}
    </div>
  );
}

export default TwoFactorKYC;
```

## Example 6: Batch Status Checking

```tsx
import React, { useState } from 'react';
import { useKYCClient, useVerificationStatus } from 'kyc-react';

function BatchStatusCheck() {
  const client = useKYCClient({ baseUrl: 'https://api.example.com' });
  const { checkStatus } = useVerificationStatus(client);

  const [userIds, setUserIds] = useState<string[]>([]);
  const [statuses, setStatuses] = useState<Record<string, any>>({});

  const handleCheckAll = async () => {
    const newStatuses: Record<string, any> = {};
    for (const userId of userIds) {
      try {
        const status = await checkStatus(userId);
        newStatuses[userId] = status;
      } catch (error) {
        newStatuses[userId] = { error: (error as Error).message };
      }
    }
    setStatuses(newStatuses);
  };

  return (
    <div>
      <h2>Batch Status Check</h2>
      <textarea
        placeholder="Enter user IDs (one per line)"
        onChange={(e) => setUserIds(e.target.value.split('\n').filter((id) => id.trim()))}
      />
      <button onClick={handleCheckAll}>Check All</button>

      {Object.entries(statuses).map(([userId, status]) => (
        <div key={userId}>
          <p>
            {userId}: {status.verified ? '✓ Verified' : '✗ Pending'}
            {status.error && ` (Error: ${status.error})`}
          </p>
        </div>
      ))}
    </div>
  );
}

export default BatchStatusCheck;
```

These examples demonstrate the full range of KYC verification capabilities available through the React plugin.
