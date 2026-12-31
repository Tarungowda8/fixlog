export class ApiError extends Error {
  constructor(statusCode, message = 'Something went wrong', details = []) {
    super(message);
    this.statusCode = statusCode;
    this.message = message;
    this.details = details;
    Error.captureStackTrace(this, this.constructor);
  }
}