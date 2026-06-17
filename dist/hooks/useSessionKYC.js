import { useState, useCallback } from 'react';
/**
 * Multi-step session-based KYC verification
 * Allows pausing and resuming between steps
 */
export function useSessionKYC(client, initialUserId) {
    const [state, setState] = useState({
        sessionId: null,
        currentStep: 'init',
        loading: false,
        error: null,
        result: null,
        stepProgress: {
            'init': initialUserId ? 'complete' : 'pending',
            'id-upload': 'pending',
            'liveness-video': 'pending',
            'selfie': 'pending',
            'complete': 'pending',
        },
    });
    const startSession = useCallback(async (userId) => {
        setState((s) => (Object.assign(Object.assign({}, s), { loading: true, error: null, stepProgress: Object.assign(Object.assign({}, s.stepProgress), { 'init': 'in-progress' }) })));
        try {
            const sessionId = await client.startSession(userId);
            setState((s) => (Object.assign(Object.assign({}, s), { sessionId, currentStep: 'id-upload', stepProgress: Object.assign(Object.assign({}, s.stepProgress), { 'init': 'complete' }) })));
            return sessionId;
        }
        catch (error) {
            const kycError = error;
            setState((s) => (Object.assign(Object.assign({}, s), { error: kycError, stepProgress: Object.assign(Object.assign({}, s.stepProgress), { 'init': 'error' }) })));
            throw error;
        }
        finally {
            setState((s) => (Object.assign(Object.assign({}, s), { loading: false })));
        }
    }, [client]);
    const uploadIdDocument = useCallback(async (params) => {
        if (!state.sessionId)
            throw new Error('No active session');
        setState((s) => (Object.assign(Object.assign({}, s), { loading: true, error: null, stepProgress: Object.assign(Object.assign({}, s.stepProgress), { 'id-upload': 'in-progress' }) })));
        try {
            const result = await client.uploadIdDocument(state.sessionId, params);
            setState((s) => (Object.assign(Object.assign({}, s), { currentStep: 'liveness-video', result, stepProgress: Object.assign(Object.assign({}, s.stepProgress), { 'id-upload': 'complete' }) })));
            return result;
        }
        catch (error) {
            const kycError = error;
            setState((s) => (Object.assign(Object.assign({}, s), { error: kycError, stepProgress: Object.assign(Object.assign({}, s.stepProgress), { 'id-upload': 'error' }) })));
            throw error;
        }
        finally {
            setState((s) => (Object.assign(Object.assign({}, s), { loading: false })));
        }
    }, [client, state.sessionId]);
    const uploadLivenessVideo = useCallback(async (videoFile) => {
        if (!state.sessionId)
            throw new Error('No active session');
        setState((s) => (Object.assign(Object.assign({}, s), { loading: true, error: null, stepProgress: Object.assign(Object.assign({}, s.stepProgress), { 'liveness-video': 'in-progress' }) })));
        try {
            const result = await client.uploadLivenessVideo(state.sessionId, videoFile);
            setState((s) => (Object.assign(Object.assign({}, s), { currentStep: 'selfie', stepProgress: Object.assign(Object.assign({}, s.stepProgress), { 'liveness-video': 'complete' }) })));
            return result;
        }
        catch (error) {
            const kycError = error;
            setState((s) => (Object.assign(Object.assign({}, s), { error: kycError, stepProgress: Object.assign(Object.assign({}, s.stepProgress), { 'liveness-video': 'error' }) })));
            throw error;
        }
        finally {
            setState((s) => (Object.assign(Object.assign({}, s), { loading: false })));
        }
    }, [client, state.sessionId]);
    const uploadSelfie = useCallback(async (selfieFile) => {
        if (!state.sessionId)
            throw new Error('No active session');
        setState((s) => (Object.assign(Object.assign({}, s), { loading: true, error: null, stepProgress: Object.assign(Object.assign({}, s.stepProgress), { 'selfie': 'in-progress' }) })));
        try {
            const result = await client.uploadSelfie(state.sessionId, selfieFile);
            setState((s) => (Object.assign(Object.assign({}, s), { currentStep: 'complete', result, stepProgress: Object.assign(Object.assign({}, s.stepProgress), { 'selfie': 'complete', 'complete': 'complete' }) })));
            return result;
        }
        catch (error) {
            const kycError = error;
            setState((s) => (Object.assign(Object.assign({}, s), { error: kycError, stepProgress: Object.assign(Object.assign({}, s.stepProgress), { 'selfie': 'error' }) })));
            throw error;
        }
        finally {
            setState((s) => (Object.assign(Object.assign({}, s), { loading: false })));
        }
    }, [client, state.sessionId]);
    const getSessionStatus = useCallback(async () => {
        if (!state.sessionId)
            throw new Error('No active session');
        setState((s) => (Object.assign(Object.assign({}, s), { loading: true, error: null })));
        try {
            const result = await client.getSessionStatus(state.sessionId);
            setState((s) => (Object.assign(Object.assign({}, s), { result })));
            return result;
        }
        catch (error) {
            const kycError = error;
            setState((s) => (Object.assign(Object.assign({}, s), { error: kycError })));
            throw error;
        }
        finally {
            setState((s) => (Object.assign(Object.assign({}, s), { loading: false })));
        }
    }, [client, state.sessionId]);
    const goToStep = useCallback((step) => {
        setState((s) => (Object.assign(Object.assign({}, s), { currentStep: step, error: null })));
    }, []);
    const reset = useCallback(() => {
        setState({
            sessionId: null,
            currentStep: 'init',
            loading: false,
            error: null,
            result: null,
            stepProgress: {
                'init': initialUserId ? 'complete' : 'pending',
                'id-upload': 'pending',
                'liveness-video': 'pending',
                'selfie': 'pending',
                'complete': 'pending',
            },
        });
    }, [initialUserId]);
    return Object.assign(Object.assign({}, state), { startSession,
        uploadIdDocument,
        uploadLivenessVideo,
        uploadSelfie,
        getSessionStatus,
        goToStep,
        reset });
}
