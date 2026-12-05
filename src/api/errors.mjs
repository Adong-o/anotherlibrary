// The one error type of the API. status is the HTTP status, code a stable machine readable string, extra carries things like the valid values.
export class ApiError extends Error {
  constructor(status, code, message, extra) {
    super(message);
    this.name = 'ApiError';
    this.status = status;
    this.code = code;
    if (extra) this.extra = extra;
  }
  toJSON() { return { error: { code: this.code, message: this.message, ...(this.extra || {}) } }; }
}
