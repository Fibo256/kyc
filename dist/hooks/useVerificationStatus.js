import { useState, useCallback } from 'react';
/**
 * Verification status checking and resumption
 * Track completion status and resume interrupted verifications
 */
export function useVerificationStatus(client) {
    const [state, setState] = useState({
        loading: false,
        error: null,
        status: null,
        resumeData: null,
    });
    const checkStatus = useCallback(async (userId) => {
        setState((s) => (Object.assign(Object.assign({}, s), { loading: true, error: null })));
        try {
            const status = (await client.checkVerificationStatus(userId));
            setState((s) => (Object.assign(Object.assign({}, s), { status, loading: false })));
            return status;
        }
        catch (error) {
            const kycError = error;
            setState((s) => (Object.assign(Object.assign({}, s), { error: kycError, loading: false })));
            throw error;
        }
    }, [client]);
    const getVerification = useCallback(async (verificationId) => {
        setState((s) => (Object.assign(Object.assign({}, s), { loading: true, error: null })));
        try {
            const status = (await client.getVerification(verificationId));
            setState((s) => (Object.assign(Object.assign({}, s), { status, loading: false })));
            return status;
        }
        catch (error) {
            const kycError = error;
            setState((s) => (Object.assign(Object.assign({}, s), { error: kycError, loading: false })));
            throw error;
        }
    }, [client]);
    const finalizeVerification = useCallback(async (verificationId) => {
        setState((s) => (Object.assign(Object.assign({}, s), { loading: true, error: null })));
        try {
            const result = await client.finalizeVerification(verificationId);
            setState((s) => (Object.assign(Object.assign({}, s), { loading: false })));
            return result;
        }
        catch (error) {
            const kycError = error;
            setState((s) => (Object.assign(Object.assign({}, s), { error: kycError, loading: false })));
            throw error;
        }
    }, [client]);
    const resumeVerification = useCallback(async (userId) => {
        setState((s) => (Object.assign(Object.assign({}, s), { loading: true, error: null })));
        try {
            const resumeData = await client.resumeVerification(userId);
            setState((s) => (Object.assign(Object.assign({}, s), { resumeData, loading: false })));
            return resumeData;
        }
        catch (error) {
            const kycError = error;
            setState((s) => (Object.assign(Object.assign({}, s), { error: kycError, loading: false })));
            throw error;
        }
    }, [client]);
    const reset = useCallback(() => {
        setState({ loading: false, error: null, status: null, resumeData: null });
    }, []);
    return Object.assign(Object.assign({}, state), { checkStatus,
        getVerification,
        finalizeVerification,
        resumeVerification,
        reset });
}
