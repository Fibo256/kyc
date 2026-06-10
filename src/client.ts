/**
 * KYCClient - TypeScript client for KYC verification API
 * Mirrors the Dart KYCController with React customization options
 */

export interface KYCClientConfig {
  baseUrl: string;
  timeout?: number; // ms, default 30000 for connect, 120000 for receive
  headers?: Record<string, string>;
  onError?: (error: KYCError) => void;
}

export class KYCError extends Error {
  statusCode?: number;
  detail?: Record<string, any>;
  missingFields?: string[];

  constructor(
    message: string,
    statusCode?: number,
    detail?: Record<string, any>,
    missingFields?: string[]
  ) {
    super(message);
    this.name = 'KYCError';
    this.statusCode = statusCode;
    this.detail = detail;
    this.missingFields = missingFields;
  }
}

export class KYCReuploadRequiredException extends KYCError {
  constructor(message: string, missingFields: string[], statusCode?: number) {
    super(message, statusCode, undefined, missingFields);
    this.name = 'KYCReuploadRequiredException';
  }
}

export interface KYCResult {
  id?: string;
  session_id?: string;
  verified: boolean;
  status?: string;
  tech_passed?: boolean;
  ocr?: Record<string, any>;
  liveness?: Record<string, any>;
  face_match?: Record<string, any>;
  external_service_updated?: boolean;
  message?: string;
}

export interface LivenessResult {
  is_live: boolean;
  confidence: number;
  liveness_score?: number;
  message?: string;
}

export interface FaceMatchResult {
  match: boolean;
  similarity: number;
  confidence?: number;
  message?: string;
}

export class KYCClient {
  private baseUrl: string;
  private connectTimeout: number;
  private receiveTimeout: number;
  private headers: Record<string, string>;
  private onError?: (error: KYCError) => void;

  constructor(config: KYCClientConfig) {
    this.baseUrl = config.baseUrl.replace(/\/$/, ''); // Remove trailing slash
    this.connectTimeout = config.timeout ?? 30000;
    this.receiveTimeout = config.timeout ?? 120000;
    this.headers = config.headers ?? {};
    this.onError = config.onError;
  }

  /**
   * Full KYC verification in one call
   * POST /verify/full
   */
  async verify(params: {
    idDocument: File;
    selfie: File;
    idDocumentBack?: File;
    userId?: string;
  }): Promise<KYCResult> {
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

      return response as KYCResult;
    } catch (error) {
      throw this.mapError(error);
    }
  }

  /**
   * Start a session for multi-step verification
   * POST /verify/session/start
   */
  async startSession(userId: string): Promise<string> {
    try {
      const url = new URL(`${this.baseUrl}/verify/session/start`);
      url.searchParams.set('user_id', userId);

      const response = await this.fetch(url.toString(), { method: 'POST' });
      const sessionId = (response as any).session_id;

      if (!sessionId) {
        throw new KYCError('Session start did not return a session_id');
      }

      return sessionId;
    } catch (error) {
      throw this.mapError(error);
    }
  }

  /**
   * Upload ID document to session
   * POST /verify/session/{session_id}/id-document
   */
  async uploadIdDocument(
    sessionId: string,
    params: { front: File; back?: File }
  ): Promise<KYCResult> {
    try {
      const form = new FormData();
      form.append('front', params.front);
      if (params.back) {
        form.append('back', params.back);
      }

      const response = await this.fetch(
        `${this.baseUrl}/verify/session/${sessionId}/id-document`,
        { method: 'POST', body: form }
      );

      const data = response as any;
      data.session_id = data.session_id ?? sessionId;
      return data as KYCResult;
    } catch (error) {
      throw this.mapError(error);
    }
  }

  /**
   * Upload liveness video (10-second recording)
   * POST /verify/session/{session_id}/liveness-video
   */
  async uploadLivenessVideo(
    sessionId: string,
    videoFile: File
  ): Promise<Record<string, any>> {
    try {
      const form = new FormData();
      form.append('file', videoFile);

      return await this.fetch(
        `${this.baseUrl}/verify/session/${sessionId}/liveness-video`,
        { method: 'POST', body: form }
      );
    } catch (error) {
      throw this.mapError(error);
    }
  }

  /**
   * Upload selfie for face matching
   * POST /verify/session/{session_id}/selfie
   */
  async uploadSelfie(sessionId: string, selfieFile: File): Promise<KYCResult> {
    try {
      const form = new FormData();
      form.append('file', selfieFile);

      const response = await this.fetch(
        `${this.baseUrl}/verify/session/${sessionId}/selfie`,
        { method: 'POST', body: form }
      );

      const data = response as any;
      data.session_id = data.session_id ?? sessionId;
      return data as KYCResult;
    } catch (error) {
      throw this.mapError(error);
    }
  }

  /**
   * Get current session status
   * GET /verify/session/{session_id}
   */
  async getSessionStatus(sessionId: string): Promise<KYCResult> {
    try {
      const response = await this.fetch(
        `${this.baseUrl}/verify/session/${sessionId}`,
        { method: 'GET' }
      );

      const data = response as any;
      data.session_id = data.session_id ?? sessionId;
      return data as KYCResult;
    } catch (error) {
      throw this.mapError(error);
    }
  }

  /**
   * Standalone liveness check via photo
   * POST /verify/liveness
   */
  async checkLiveness(selfieFile: File): Promise<LivenessResult> {
    try {
      const form = new FormData();
      form.append('file', selfieFile);

      return (await this.fetch(`${this.baseUrl}/verify/liveness`, {
        method: 'POST',
        body: form,
      })) as LivenessResult;
    } catch (error) {
      throw this.mapError(error);
    }
  }

  /**
   * Video liveness check (2-7 seconds, detects blink and head movement)
   * POST /verify/liveness/video
   */
  async checkLivenessVideo(videoFile: File): Promise<LivenessResult> {
    try {
      const form = new FormData();
      form.append('file', videoFile);

      return (await this.fetch(`${this.baseUrl}/verify/liveness/video`, {
        method: 'POST',
        body: form,
      })) as LivenessResult;
    } catch (error) {
      throw this.mapError(error);
    }
  }

  /**
   * Standalone face matching
   * POST /verify/face
   */
  async matchFaces(params: {
    idPhoto: File;
    selfie: File;
  }): Promise<FaceMatchResult> {
    try {
      const form = new FormData();
      form.append('id_photo', params.idPhoto);
      form.append('selfie', params.selfie);

      return (await this.fetch(`${this.baseUrl}/verify/face`, {
        method: 'POST',
        body: form,
      })) as FaceMatchResult;
    } catch (error) {
      throw this.mapError(error);
    }
  }

  /**
   * Get verification record by ID
   * GET /records/verifications/{verification_id}
   */
  async getVerification(verificationId: string): Promise<KYCResult> {
    try {
      const response = await this.fetch(
        `${this.baseUrl}/records/verifications/${verificationId}`,
        { method: 'GET' }
      );

      const data = response as any;
      data.id = data.id ?? verificationId;
      if (data.verified === true) {
        data.status = data.status ?? 'approved';
      }
      return data as KYCResult;
    } catch (error) {
      throw this.mapError(error);
    }
  }

  /**
   * Finalize verification and trigger external service update
   * POST /records/verifications/{verification_id}/verify
   */
  async finalizeVerification(
    verificationId: string
  ): Promise<Record<string, any>> {
    try {
      return await this.fetch(
        `${this.baseUrl}/records/verifications/${verificationId}/verify`,
        { method: 'POST' }
      );
    } catch (error) {
      throw this.mapError(error);
    }
  }

  /**
   * Check verification status by user_id
   * GET /records/verifications/check/user/{user_id}
   */
  async checkVerificationStatus(userId: string): Promise<Record<string, any>> {
    try {
      return await this.fetch(
        `${this.baseUrl}/records/verifications/check/user/${userId}`,
        { method: 'GET' }
      );
    } catch (error) {
      throw this.mapError(error);
    }
  }

  /**
   * Resume in-progress verification
   * GET /records/verifications/resume/{user_id}
   */
  async resumeVerification(userId: string): Promise<Record<string, any>> {
    try {
      return await this.fetch(
        `${this.baseUrl}/records/verifications/resume/${userId}`,
        { method: 'GET' }
      );
    } catch (error) {
      throw this.mapError(error);
    }
  }

  // Private helper methods

  private async fetch(
    url: string,
    options: RequestInit = {}
  ): Promise<any> {
    const controller = new AbortController();
    const timeoutId = setTimeout(
      () => controller.abort(),
      this.receiveTimeout
    );

    try {
      const response = await fetch(url, {
        ...options,
        headers: { ...this.headers, ...((options.headers as any) || {}) },
        signal: controller.signal,
      });

      clearTimeout(timeoutId);

      const data = await response.json();

      if (!response.ok) {
        throw this.createError(response.status, data);
      }

      return data;
    } catch (error) {
      clearTimeout(timeoutId);
      throw error;
    }
  }

  private createError(statusCode: number, detail: any): KYCError {
    if (typeof detail === 'object' && detail !== null) {
      const nested = detail.detail;

      if (nested && typeof nested === 'object') {
        if (nested.reupload_required === true) {
          const missingFields = Array.isArray(nested.missing_fields)
            ? nested.missing_fields.map((f: any) => String(f))
            : [];
          throw new KYCReuploadRequiredException(
            nested.message ?? 'Please re-upload a clearer ID photo.',
            missingFields,
            statusCode
          );
        }

        return new KYCError(nested.toString(), statusCode, nested);
      }

      return new KYCError(JSON.stringify(detail), statusCode, detail);
    }

    return new KYCError(
      typeof detail === 'string' ? detail : 'Request failed',
      statusCode
    );
  }

  private mapError(error: any): Error {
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

    const kycError = new KYCError(
      error instanceof Error ? error.message : String(error)
    );
    if (this.onError) {
      this.onError(kycError);
    }
    return kycError;
  }
}
