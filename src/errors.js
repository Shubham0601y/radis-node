export class RadisError extends Error {
  constructor(message, { status = null, cause, ...error } = {}) {
    super(message, cause ? { cause } : undefined);

    this.name = "RadisError";
    this.status = status;
    this.message = message;
    Object.assign(this, error);

    if (cause) {
      this.cause = cause;
    }
  }

  toJSON() {
    return {
      // name: this.name,
      // status: this.status,
      // message: this.message,
      ...this,
    };
  }
}

export class RadisNetworkError extends RadisError {
  constructor(message, options = {}) {
    super(message, options);
    this.name = "RadisNetworkError";
  }
}
