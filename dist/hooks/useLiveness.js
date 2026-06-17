import { useState, useCallback } from 'react';
/**
 * Standalone liveness checking
 * Supports both photo-based and video-based detection
 */
export function useLiveness(client) {
    const [state, setState] = useState({
        loading: false,
        error: null,
        result: null,
    });
    const checkLiveness = useCallback(async (selfieFile) => {
        setState({ loading: true, error: null, result: null });
        try {
            const result = await client.checkLiveness(selfieFile);
            setState({ loading: false, error: null, result });
            return result;
        }
        catch (error) {
            const kycError = error;
            setState({ loading: false, error: kycError, result: null });
            throw error;
        }
    }, [client]);
    const checkLivenessVideo = useCallback(async (videoFile) => {
        setState({ loading: true, error: null, result: null });
        try {
            const result = await client.checkLivenessVideo(videoFile);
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
    return Object.assign(Object.assign({}, state), { checkLiveness, checkLivenessVideo, reset });
}
