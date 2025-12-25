/**
 * Error handling utilities
 * Follows code standards: proper error types, logging, and user-friendly messages
 */

export class AppError extends Error {
  constructor(
    message: string,
    public code: string,
    public statusCode?: number,
    public context?: Record<string, unknown>
  ) {
    super(message);
    this.name = 'AppError';
  }
}

export class ValidationError extends AppError {
  constructor(message: string, public field?: string, context?: Record<string, unknown>) {
    super(message, 'VALIDATION_ERROR', 400, context);
    this.name = 'ValidationError';
  }
}

export class NetworkError extends AppError {
  constructor(message: string, context?: Record<string, unknown>) {
    super(message, 'NETWORK_ERROR', 0, context);
    this.name = 'NetworkError';
  }
}

export class APIError extends AppError {
  constructor(
    message: string,
    statusCode: number,
    public response?: unknown,
    context?: Record<string, unknown>
  ) {
    super(message, 'API_ERROR', statusCode, context);
    this.name = 'APIError';
  }
}

/**
 * Handle API errors with proper error types and messages
 */
export function handleApiError(error: unknown): AppError {
  // Handle Supabase errors
  if (error && typeof error === 'object' && 'message' in error && 'status' in error) {
    const status = (error as { status?: number }).status || 500;
    const message = (error as { message?: string }).message || 'API request failed';
    
    if (status === 429) {
      return new APIError('Rate limit exceeded. Please try again in a moment.', status, error);
    }
    if (status === 402) {
      return new APIError('AI credits exhausted. Please add credits to continue.', status, error);
    }
    if (status === 401 || status === 403) {
      return new APIError('Authentication failed. Please sign in again.', status, error);
    }
    
    return new APIError(message, status, error);
  }

  // Handle fetch/network errors
  if (error instanceof TypeError && error.message.includes('fetch')) {
    return new NetworkError('Network error. Please check your connection.');
  }

  // Handle generic errors
  if (error instanceof Error) {
    return new AppError(error.message, 'UNKNOWN_ERROR');
  }

  return new AppError('An unexpected error occurred', 'UNKNOWN_ERROR');
}

/**
 * Log error with context (for debugging)
 */
export function logError(error: Error | AppError, context?: Record<string, unknown>): void {
  const errorInfo = {
    name: error.name,
    message: error.message,
    stack: error.stack,
    ...(error instanceof AppError && {
      code: error.code,
      statusCode: error.statusCode,
      context: error.context
    }),
    ...context
  };

  console.error('Error occurred:', errorInfo);
  
  // In production, you might want to send to error tracking service
  // if (import.meta.env.PROD) {
  //   errorTrackingService.log(errorInfo);
  // }
}

/**
 * Get user-friendly error message
 */
export function getUserErrorMessage(error: unknown): string {
  if (error instanceof AppError) {
    return error.message;
  }
  
  if (error instanceof Error) {
    return error.message;
  }
  
  return 'An unexpected error occurred. Please try again.';
}

/**
 * Validate quote text
 */
export function validateQuote(text: string): void {
  if (!text || text.trim().length === 0) {
    throw new ValidationError('Quote text is required', 'quote');
  }
  
  if (text.length > 500) {
    throw new ValidationError('Quote text must be 500 characters or less', 'quote');
  }
}

/**
 * Validate author name
 */
export function validateAuthor(author: string): void {
  if (author.length > 100) {
    throw new ValidationError('Author name must be 100 characters or less', 'author');
  }
}

/**
 * Sanitize filename for export
 */
export function sanitizeFilename(name: string): string {
  return name
    .replace(/[^a-z0-9]/gi, '-')
    .replace(/-+/g, '-')
    .toLowerCase()
    .slice(0, 100);
}
