import { useState, useCallback } from 'react';
/**
 * Full KYC verification in one call
 * Combines ID document, selfie, and all checks in a single request
 */
export function useFullKYC(client) {
    const [state, setState] = useState({
        loading: false,
        error: null,
        result: null,
        progress: 'idle',
    });
    const verify = useCallback(async (params) => {
        setState((s) => (Object.assign(Object.assign({}, s), { loading: true, error: null, progress: 'uploading' })));
        try {
            setState((s) => (Object.assign(Object.assign({}, s), { progress: 'verifying' })));
            const result = await client.verify(params);
            setState((s) => (Object.assign(Object.assign({}, s), { result, progress: 'done' })));
            return result;
        }
        catch (error) {
            const kycError = error instanceof Error ? error : new Error(String(error));
            setState((s) => (Object.assign(Object.assign({}, s), { error: kycError, progress: 'done' })));
            throw error;
        }
        finally {
            setState((s) => (Object.assign(Object.assign({}, s), { loading: false })));
        }
    }, [client]);
    const reset = useCallback(() => {
        setState({ loading: false, error: null, result: null, progress: 'idle' });
    }, []);
    return Object.assign(Object.assign({}, state), { verify, reset });
}
