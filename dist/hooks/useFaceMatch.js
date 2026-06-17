import { useState, useCallback } from 'react';
/**
 * Standalone face matching
 * Compares the photo on an ID document against a selfie
 */
export function useFaceMatch(client) {
    const [state, setState] = useState({
        loading: false,
        error: null,
        result: null,
    });
    const matchFaces = useCallback(async (params) => {
        setState({ loading: true, error: null, result: null });
        try {
            const result = await client.matchFaces(params);
            setState({ loading: false, error: null, result });
            return result;
        }
        catch (error) {
            const kycError = error;
            setState({ loading: false, error: kycError, result: null });
            throw error;
        }
    }, [client]);
    const reset = useCallback(() => {
        setState({ loading: false, error: null, result: null });
    }, []);
    return Object.assign(Object.assign({}, state), { matchFaces, reset });
}
