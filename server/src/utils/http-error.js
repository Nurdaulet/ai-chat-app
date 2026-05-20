export class HttpError extends Error {
  constructor(statusCode, message, options = {}) {
    super(message);

    this.name = "HttpError";
    this.statusCode = statusCode;
    this.expose = options.expose ?? true;
  }
}
