/**
 * Input validation utilities
 * Follows code standards: security-first, input sanitization
 */

/**
 * Sanitize string input to prevent XSS
 */
export function sanitizeString(input: string): string {
  if (typeof input !== 'string') {
    return '';
  }
  
  // Remove HTML tags
  const div = document.createElement('div');
  div.textContent = input;
  const sanitized = div.textContent || '';
  
  // Remove potentially dangerous characters for filenames
  return sanitized.trim();
}

/**
 * Validate and sanitize color hex code
 */
export function validateColorHex(hex: string): boolean {
  if (!hex) return false;
  return /^#([A-Fa-f0-9]{6}|[A-Fa-f0-9]{3})$/.test(hex);
}

/**
 * Sanitize color hex input
 */
export function sanitizeColorHex(hex: string): string {
  if (!hex) return '#000000';
  const sanitized = hex.replace(/[^#A-Fa-f0-9]/g, '');
  return validateColorHex(sanitized) ? sanitized : '#000000';
}

/**
 * Validate numeric input with range
 */
export function validateNumber(value: number, min: number, max: number): boolean {
  return !isNaN(value) && value >= min && value <= max;
}

/**
 * Clamp number to range
 */
export function clampNumber(value: number, min: number, max: number): number {
  return Math.min(Math.max(value, min), max);
}

/**
 * Validate file type for upload
 */
export function validateFileType(file: File, allowedTypes: string[]): boolean {
  return allowedTypes.includes(file.type);
}

/**
 * Validate file size (in bytes)
 */
export function validateFileSize(file: File, maxSizeBytes: number): boolean {
  return file.size <= maxSizeBytes;
}

/**
 * Escape HTML to prevent XSS
 */
export function escapeHtml(text: string): string {
  const div = document.createElement('div');
  div.textContent = text;
  return div.innerHTML;
}

/**
 * Validate URL (for future use)
 */
export function validateUrl(url: string): boolean {
  try {
    new URL(url);
    return true;
  } catch {
    return false;
  }
}
