/**
 * KYCClient - TypeScript client for KYC verification API
 * Mirrors the Dart KYCController with React customization options
 */
export class KYCError extends Error {
    constructor(message, statusCode, detail, missingFields) {
        super(message);
        this.name = 'KYCError';
        this.statusCode = statusCode;
        this.detail = detail;
        this.missingFields = missingFields;
    }
}
export class KYCReuploadRequiredException extends KYCError {
    constructor(message, missingFields, statusCode) {
        super(message, statusCode, undefined, missingFields);
        this.name = 'KYCReuploadRequiredException';
    }
}
export class KYCClient {
    constructor(config) {
        var _a, _b;
        this.baseUrl = config.baseUrl.replace(/\/$/, ''); // Remove trailing slash
        this.receiveTimeout = (_a = config.timeout) !== null && _a !== void 0 ? _a : 120000;
        this.headers = (_b = config.headers) !== null && _b !== void 0 ? _b : {};
        this.onError = config.onError;
    }
    /**
     * Full KYC verification in one call
     * POST /verify/full
     */
    async verify(params) {
        try {
            const form = new FormData();
            form.append('id_document', params.idDocument);
            form.append('selfie', params.selfie);
            if (params.idDocumentBack) {
                form.append('id_document_back', params.idDocumentBack);
            }
            const url = new URL(`${this.baseUrl}/verify/full`);
            if (params.userId) {
                url.searchParams.set('user_id', params.userId);
            }
            const response = await this.fetch(url.toString(), {
                method: 'POST',
                body: form,
            });
            return response;
        }
        catch (error) {
            throw this.mapError(error);
        }
    }
    /**
     * Start a session for multi-step verification
     * POST /verify/session/start
     */
    async startSession(userId) {
        try {
            const url = new URL(`${this.baseUrl}/verify/session/start`);
            url.searchParams.set('user_id', userId);
            const response = await this.fetch(url.toString(), { method: 'POST' });
            const sessionId = response.session_id;
            if (!sessionId) {
                throw new KYCError('Session start did not return a session_id');
            }
            return sessionId;
        }
        catch (error) {
            throw this.mapError(error);
        }
    }
    /**
     * Upload ID document to session
     * POST /verify/session/{session_id}/id-document
     */
    async uploadIdDocument(sessionId, params) {
        var _a;
        try {
            const form = new FormData();
            form.append('front', params.front);
            if (params.back) {
                form.append('back', params.back);
            }
            const response = await this.fetch(`${this.baseUrl}/verify/session/${sessionId}/id-document`, { method: 'POST', body: form });
            const data = response;
            data.session_id = (_a = data.session_id) !== null && _a !== void 0 ? _a : sessionId;
            return data;
        }
        catch (error) {
            throw this.mapError(error);
        }
    }
    /**
     * Upload liveness video (10-second recording)
     * POST /verify/session/{session_id}/liveness-video
     */
    async uploadLivenessVideo(sessionId, videoFile) {
        try {
            const form = new FormData();
            form.append('file', videoFile);
            return await this.fetch(`${this.baseUrl}/verify/session/${sessionId}/liveness-video`, { method: 'POST', body: form });
        }
        catch (error) {
            throw this.mapError(error);
        }
    }
    /**
     * Upload selfie for face matching
     * POST /verify/session/{session_id}/selfie
     */
    async uploadSelfie(sessionId, selfieFile) {
        var _a;
        try {
            const form = new FormData();
            form.append('file', selfieFile);
            const response = await this.fetch(`${this.baseUrl}/verify/session/${sessionId}/selfie`, { method: 'POST', body: form });
            const data = response;
            data.session_id = (_a = data.session_id) !== null && _a !== void 0 ? _a : sessionId;
            return data;
        }
        catch (error) {
            throw this.mapError(error);
        }
    }
    /**
     * Get current session status
     * GET /verify/session/{session_id}
     */
    async getSessionStatus(sessionId) {
        var _a;
        try {
            const response = await this.fetch(`${this.baseUrl}/verify/session/${sessionId}`, { method: 'GET' });
            const data = response;
            data.session_id = (_a = data.session_id) !== null && _a !== void 0 ? _a : sessionId;
            return data;
        }
        catch (error) {
            throw this.mapError(error);
        }
    }
    /**
     * Standalone liveness check via photo
     * POST /verify/liveness
     */
    async checkLiveness(selfieFile) {
        try {
            const form = new FormData();
            form.append('file', selfieFile);
            return (await this.fetch(`${this.baseUrl}/verify/liveness`, {
                method: 'POST',
                body: form,
            }));
        }
        catch (error) {
            throw this.mapError(error);
        }
    }
    /**
     * Video liveness check (2-7 seconds, detects blink and head movement)
     * POST /verify/liveness/video
     */
    async checkLivenessVideo(videoFile) {
        try {
            const form = new FormData();
            form.append('file', videoFile);
            return (await this.fetch(`${this.baseUrl}/verify/liveness/video`, {
                method: 'POST',
                body: form,
            }));
        }
        catch (error) {
            throw this.mapError(error);
        }
    }
    /**
     * Standalone face matching
     * POST /verify/face
     */
    async matchFaces(params) {
        try {
            const form = new FormData();
            form.append('id_photo', params.idPhoto);
            form.append('selfie', params.selfie);
            return (await this.fetch(`${this.baseUrl}/verify/face`, {
                method: 'POST',
                body: form,
            }));
        }
        catch (error) {
            throw this.mapError(error);
        }
    }
    /**
     * Get verification record by ID
     * GET /records/verifications/{verification_id}
     */
    async getVerification(verificationId) {
        var _a, _b;
        try {
            const response = await this.fetch(`${this.baseUrl}/records/verifications/${verificationId}`, { method: 'GET' });
            const data = response;
            data.id = (_a = data.id) !== null && _a !== void 0 ? _a : verificationId;
            if (data.verified === true) {
                data.status = (_b = data.status) !== null && _b !== void 0 ? _b : 'approved';
            }
            return data;
        }
        catch (error) {
            throw this.mapError(error);
        }
    }
    /**
     * Finalize verification and trigger external service update
     * POST /records/verifications/{verification_id}/verify
     */
    async finalizeVerification(verificationId) {
        try {
            return await this.fetch(`${this.baseUrl}/records/verifications/${verificationId}/verify`, { method: 'POST' });
        }
        catch (error) {
            throw this.mapError(error);
        }
    }
    /**
     * Check verification status by user_id
     * GET /records/verifications/check/user/{user_id}
     */
    async checkVerificationStatus(userId) {
        try {
            return await this.fetch(`${this.baseUrl}/records/verifications/check/user/${userId}`, { method: 'GET' });
        }
        catch (error) {
            throw this.mapError(error);
        }
    }
    /**
     * Resume in-progress verification
     * GET /records/verifications/resume/{user_id}
     */
    async resumeVerification(userId) {
        try {
            return await this.fetch(`${this.baseUrl}/records/verifications/resume/${userId}`, { method: 'GET' });
        }
        catch (error) {
            throw this.mapError(error);
        }
    }
    // Private helper methods
    async fetch(url, options = {}) {
        const controller = new AbortController();
        const timeoutId = setTimeout(() => controller.abort(), this.receiveTimeout);
        try {
            const response = await fetch(url, Object.assign(Object.assign({}, options), { headers: Object.assign(Object.assign({}, this.headers), (options.headers || {})), signal: controller.signal }));
            clearTimeout(timeoutId);
            const data = await response.json();
            if (!response.ok) {
                throw this.createError(response.status, data);
            }
            return data;
        }
        catch (error) {
            clearTimeout(timeoutId);
            throw error;
        }
    }
    createError(statusCode, detail) {
        var _a;
        if (typeof detail === 'object' && detail !== null) {
            const nested = detail.detail;
            if (nested && typeof nested === 'object') {
                if (nested.reupload_required === true) {
                    const missingFields = Array.isArray(nested.missing_fields)
                        ? nested.missing_fields.map((f) => String(f))
                        : [];
                    throw new KYCReuploadRequiredException((_a = nested.message) !== null && _a !== void 0 ? _a : 'Please re-upload a clearer ID photo.', missingFields, statusCode);
                }
                return new KYCError(nested.toString(), statusCode, nested);
            }
            return new KYCError(JSON.stringify(detail), statusCode, detail);
        }
        return new KYCError(typeof detail === 'string' ? detail : 'Request failed', statusCode);
    }
    mapError(error) {
        if (error instanceof KYCError) {
            if (this.onError) {
                this.onError(error);
            }
            return error;
        }
        if (error instanceof TypeError && error.message.includes('fetch')) {
            const kycError = new KYCError('Network error: ' + error.message);
            if (this.onError) {
                this.onError(kycError);
            }
            return kycError;
        }
        const kycError = new KYCError(error instanceof Error ? error.message : String(error));
        if (this.onError) {
            this.onError(kycError);
        }
        return kycError;
    }
}
