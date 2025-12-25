import html2canvas from 'html2canvas';
import { toast } from 'sonner';
import { fileFormats, FileFormat } from '@/types/quote';
import { handleApiError, logError, getUserErrorMessage, sanitizeFilename } from './error-handler';

interface ExportFormat {
  id: string;
  name: string;
  width: number;
  height: number;
}

async function captureElementAtSize(
  element: HTMLElement,
  width: number,
  height: number,
  scale: number
): Promise<HTMLCanvasElement> {
  const container = document.createElement('div');
  container.style.position = 'fixed';
  container.style.left = '-10000px';
  container.style.top = '0';
  container.style.width = `${width}px`;
  container.style.height = `${height}px`;
  container.style.overflow = 'hidden';
  container.style.background = 'transparent';

  const clone = element.cloneNode(true) as HTMLElement;
  clone.style.width = `${width}px`;
  clone.style.height = `${height}px`;
  clone.style.maxWidth = 'none';
  clone.style.maxHeight = 'none';
  clone.style.aspectRatio = 'auto';
  clone.classList.remove('w-full');
  clone.classList.remove('aspect-square');

  container.appendChild(clone);
  document.body.appendChild(container);

  try {
    return await html2canvas(container, {
      scale,
      useCORS: true,
      width,
      height,
      backgroundColor: null,
    });
  } finally {
    document.body.removeChild(container);
  }
}

/**
 * Export quote canvas to specified format
 */
export async function exportQuoteCanvas(
  canvasRef: React.RefObject<HTMLDivElement>,
  format: ExportFormat,
  fileFormat: FileFormat
): Promise<void> {
  try {
    if (!canvasRef.current) {
      toast.error('Canvas not found');
      return;
    }

    const fileFormatConfig = fileFormats.find(f => f.id === fileFormat) || fileFormats[0];
    const scale = 2;

    const captured = await captureElementAtSize(canvasRef.current, format.width, format.height, scale);

    // Create canvas with exact dimensions
    const finalCanvas = document.createElement('canvas');
    finalCanvas.width = format.width;
    finalCanvas.height = format.height;
    const ctx = finalCanvas.getContext('2d');
    if (!ctx) {
      throw new Error('Failed to get canvas context');
    }

    ctx.clearRect(0, 0, format.width, format.height);
    ctx.drawImage(captured, 0, 0, captured.width, captured.height, 0, 0, format.width, format.height);
    
    const link = document.createElement('a');
    link.download = `quote-${format.id}-${Date.now()}.${fileFormat}`;
    link.href = finalCanvas.toDataURL(fileFormatConfig.mime, fileFormatConfig.quality);
    link.click();
    toast.success('📥 Exported!');
  } catch (error) {
    const appError = handleApiError(error);
    logError(appError, { format, fileFormat });
    toast.error(getUserErrorMessage(appError));
    throw appError;
  }
}

/**
 * Export quote canvas with custom dimensions
 */
export async function exportCustomSize(
  canvasRef: React.RefObject<HTMLDivElement>,
  width: number,
  height: number,
  fileFormat: FileFormat
): Promise<void> {
  try {
    if (!canvasRef.current) {
      toast.error('Canvas not found');
      return;
    }

    // Validate dimensions
    if (width < 100 || width > 4096 || height < 100 || height > 4096) {
      throw new Error('Dimensions must be between 100 and 4096 pixels');
    }

    const fileFormatConfig = fileFormats.find(f => f.id === fileFormat) || fileFormats[0];
    const scale = 2;

    const captured = await captureElementAtSize(canvasRef.current, width, height, scale);

    // Create canvas with exact custom dimensions
    const finalCanvas = document.createElement('canvas');
    finalCanvas.width = width;
    finalCanvas.height = height;
    const ctx = finalCanvas.getContext('2d');
    if (!ctx) {
      throw new Error('Failed to get canvas context');
    }

    ctx.clearRect(0, 0, width, height);
    ctx.drawImage(captured, 0, 0, captured.width, captured.height, 0, 0, width, height);
    
    const link = document.createElement('a');
    link.download = `quote-${width}x${height}-${Date.now()}.${fileFormat}`;
    link.href = finalCanvas.toDataURL(fileFormatConfig.mime, fileFormatConfig.quality);
    link.click();
    toast.success('📥 Exported!');
  } catch (error) {
    const appError = handleApiError(error);
    logError(appError, { width, height, fileFormat });
    toast.error(getUserErrorMessage(appError));
    throw appError;
  }
}

/**
 * Copy quote canvas to clipboard
 */
export async function copyToClipboard(canvasRef: React.RefObject<HTMLDivElement>): Promise<void> {
  try {
    if (!canvasRef.current) {
      toast.error('Canvas not found');
      return;
    }

    if (!navigator.clipboard || !navigator.clipboard.write) {
      throw new Error('Clipboard API not supported');
    }

    const canvas = await html2canvas(canvasRef.current, { scale: 2, useCORS: true });
    
    return new Promise<void>((resolve, reject) => {
      canvas.toBlob(async (blob) => {
        try {
          if (!blob) {
            throw new Error('Failed to create image blob');
          }
          await navigator.clipboard.write([new ClipboardItem({ 'image/png': blob })]);
          toast.success('📋 Copied to clipboard!');
          resolve();
        } catch (error) {
          const appError = handleApiError(error);
          logError(appError, { action: 'copyToClipboard' });
          toast.error(getUserErrorMessage(appError));
          reject(appError);
        }
      });
    });
  } catch (error) {
    const appError = handleApiError(error);
    logError(appError, { action: 'copyToClipboard' });
    toast.error(getUserErrorMessage(appError));
    throw appError;
  }
}

/**
 * Share quote canvas using Web Share API
 */
export async function shareQuote(canvasRef: React.RefObject<HTMLDivElement>): Promise<void> {
  try {
    if (!canvasRef.current) {
      toast.error('Canvas not found');
      return;
    }

    if (!navigator.share) {
      toast.error('Sharing not supported on this device');
      return;
    }

    const canvas = await html2canvas(canvasRef.current, { scale: 2, useCORS: true });
    
    return new Promise<void>((resolve, reject) => {
      canvas.toBlob(async (blob) => {
        try {
          if (!blob) {
            throw new Error('Failed to create image blob');
          }
          const file = new File([blob], 'brutal-quote.png', { type: 'image/png' });
          await navigator.share({ title: 'Brutal Quote', files: [file] });
          resolve();
        } catch (error) {
          // Don't show error for user cancellation
          if ((error as Error).name === 'AbortError') {
            resolve();
            return;
          }
          const appError = handleApiError(error);
          logError(appError, { action: 'shareQuote' });
          toast.error(getUserErrorMessage(appError));
          reject(appError);
        }
      });
    });
  } catch (error) {
    const appError = handleApiError(error);
    logError(appError, { action: 'shareQuote' });
    toast.error(getUserErrorMessage(appError));
    throw appError;
  }
}

/**
 * Export all bulk quotes
 */
export async function exportBulkQuotes(
  canvasRef: React.RefObject<HTMLDivElement>,
  quotes: Array<{ text: string; author: string }>,
  fileFormat: FileFormat,
  onProgress: (progress: number) => void,
  setCurrentQuote: (quote: string, author: string) => void,
  maxExport: number
): Promise<void> {
  if (!canvasRef.current || quotes.length === 0) return;
  
  const fileFormatConfig = fileFormats.find(f => f.id === fileFormat) || fileFormats[0];
  
  for (let i = 0; i < maxExport; i++) {
    const q = quotes[i];
    setCurrentQuote(q.text, q.author);
    
    // Wait for render
    await new Promise(resolve => setTimeout(resolve, 200));
    
    onProgress(Math.round(((i + 1) / maxExport) * 100));
    
    try {
      const canvas = await html2canvas(canvasRef.current!, { scale: 2, useCORS: true });
      const link = document.createElement('a');
      const safeAuthor = sanitizeFilename(q.author || 'unknown');
      link.download = `quote-${i + 1}-${safeAuthor}.${fileFormat}`;
      link.href = canvas.toDataURL(fileFormatConfig.mime, fileFormatConfig.quality);
      link.click();
      
      await new Promise(resolve => setTimeout(resolve, 300));
    } catch (err) {
      const appError = handleApiError(err);
      logError(appError, { quoteIndex: i, totalQuotes: maxExport });
      // Continue with next quote instead of stopping
    }
  }
  
  toast.success(`${maxExport} quotes exported!`);
}
