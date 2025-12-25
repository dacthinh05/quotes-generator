import { useRef, useState } from 'react';
import { X, Instagram, Facebook, Twitter, Copy, Download, Check, Video } from 'lucide-react';
import html2canvas from 'html2canvas';
import { toast } from 'sonner';
import { useLanguage } from '@/contexts/LanguageContext';
import { Quote, ColorScheme, TemplateStyleId, FontId, fontOptions, exportFormats } from '@/types/quote';
import { QuoteCanvas } from './QuoteCanvas';
import {
  Drawer,
  DrawerContent,
  DrawerHeader,
  DrawerTitle,
  DrawerClose,
} from '@/components/ui/drawer';
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from '@/components/ui/dialog';
import { useIsMobile } from '@/hooks/use-mobile';

interface ShareSheetProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  quote: Quote;
  colorScheme: ColorScheme;
  templateStyle: TemplateStyleId;
  fontSize: number;
  fontId: FontId;
  alignment: 'left' | 'center' | 'right';
}

type Platform = 'instagram' | 'instagram-story' | 'facebook' | 'tiktok' | 'twitter' | 'copy-image' | 'copy-text' | 'download';

interface ShareOption {
  id: Platform;
  icon: typeof Instagram;
  label: string;
  sublabel?: string;
  width: number;
  height: number;
}

function ShareContent({
  quote,
  colorScheme,
  templateStyle,
  fontSize,
  fontId,
  alignment,
  onShare,
}: Omit<ShareSheetProps, 'open' | 'onOpenChange'> & { onShare: () => void }) {
  const { t } = useLanguage();
  const canvasRef = useRef<HTMLDivElement>(null);
  const [copied, setCopied] = useState(false);
  const [sharing, setSharing] = useState<Platform | null>(null);
  const selectedFont = fontOptions.find(f => f.id === fontId) || fontOptions[0];

  const shareOptions: ShareOption[] = [
    { id: 'instagram', icon: Instagram, label: t.share.instagram, sublabel: t.share.instagramPost, width: 1080, height: 1080 },
    { id: 'instagram-story', icon: Instagram, label: t.share.instagram, sublabel: t.share.instagramStory, width: 1080, height: 1920 },
    { id: 'facebook', icon: Facebook, label: t.share.facebook, width: 1200, height: 630 },
    { id: 'tiktok', icon: Video, label: t.share.tiktok, width: 1080, height: 1920 },
    { id: 'twitter', icon: Twitter, label: t.share.twitter, width: 1200, height: 675 },
  ];

  const handleExport = async (platform: Platform, width: number, height: number) => {
    if (!canvasRef.current) return;
    setSharing(platform);
    
    try {
      const canvas = await html2canvas(canvasRef.current, {
        scale: width / canvasRef.current.offsetWidth,
        useCORS: true,
      });
      
      canvas.toBlob(async (blob) => {
        if (!blob) return;
        
        const file = new File([blob], `brutal-quote-${platform}.png`, { type: 'image/png' });
        
        // Try native share first
        if (navigator.share && navigator.canShare?.({ files: [file] })) {
          try {
            await navigator.share({
              title: 'Brutal Quote',
              text: `"${quote.text}" — ${quote.author}`,
              files: [file],
            });
            onShare();
            toast.success('Shared successfully!');
          } catch (e) {
            if ((e as Error).name !== 'AbortError') {
              // Fallback to download
              downloadImage(canvas, platform);
            }
          }
        } else {
          // Fallback to download
          downloadImage(canvas, platform);
        }
      });
    } catch {
      toast.error('Failed to create image');
    } finally {
      setSharing(null);
    }
  };

  const downloadImage = (canvas: HTMLCanvasElement, platform: string) => {
    const link = document.createElement('a');
    link.download = `brutal-quote-${platform}-${Date.now()}.png`;
    link.href = canvas.toDataURL('image/png', 1.0);
    link.click();
    onShare();
    toast.success('Downloaded! Share it on your favorite platform 🔥');
  };

  const handleCopyImage = async () => {
    if (!canvasRef.current) return;
    setSharing('copy-image');
    
    try {
      const canvas = await html2canvas(canvasRef.current, { scale: 2, useCORS: true });
      canvas.toBlob(async (blob) => {
        if (blob) {
          await navigator.clipboard.write([new ClipboardItem({ 'image/png': blob })]);
          setCopied(true);
          toast.success(t.share.copied);
          setTimeout(() => setCopied(false), 2000);
        }
      });
    } catch {
      toast.error('Failed to copy image');
    } finally {
      setSharing(null);
    }
  };

  const handleCopyText = async () => {
    const text = `"${quote.text}" — ${quote.author}`;
    await navigator.clipboard.writeText(text);
    toast.success(t.share.copied);
  };

  const handleDownload = async () => {
    if (!canvasRef.current) return;
    setSharing('download');
    
    try {
      const canvas = await html2canvas(canvasRef.current, { scale: 2, useCORS: true });
      const link = document.createElement('a');
      link.download = `brutal-quote-${Date.now()}.png`;
      link.href = canvas.toDataURL('image/png', 1.0);
      link.click();
      toast.success('Downloaded!');
    } catch {
      toast.error('Failed to download');
    } finally {
      setSharing(null);
    }
  };

  return (
    <div className="space-y-4">
      {/* Hidden canvas for export */}
      <div className="hidden">
        <div style={{ width: 400 }}>
          <QuoteCanvas
            ref={canvasRef}
            quote={quote.text}
            author={quote.author}
            colorScheme={colorScheme}
            templateStyle={templateStyle}
            fontSize={fontSize}
            alignment={alignment}
            fontFamily={selectedFont.family}
          />
        </div>
      </div>

      {/* Social platforms */}
      <div className="grid grid-cols-2 gap-2">
        {shareOptions.map((option) => {
          const Icon = option.icon;
          return (
            <button
              key={option.id}
              onClick={() => handleExport(option.id, option.width, option.height)}
              disabled={sharing !== null}
              className={`brutal-btn py-4 px-4 flex flex-col items-center gap-2 ${
                sharing === option.id ? 'bg-accent text-accent-foreground' : ''
              }`}
            >
              <Icon className="w-6 h-6" />
              <div className="text-center">
                <div className="font-bold text-sm">{option.label}</div>
                {option.sublabel && (
                  <div className="text-xs opacity-70">{option.sublabel}</div>
                )}
              </div>
            </button>
          );
        })}
      </div>

      {/* Utility actions */}
      <div className="grid grid-cols-3 gap-2 pt-2 border-t-4 border-muted">
        <button
          onClick={handleCopyImage}
          disabled={sharing !== null}
          className="brutal-btn py-3 flex flex-col items-center gap-1"
        >
          {copied ? <Check className="w-5 h-5" /> : <Copy className="w-5 h-5" />}
          <span className="text-xs">{t.share.copyImage}</span>
        </button>
        <button
          onClick={handleCopyText}
          className="brutal-btn py-3 flex flex-col items-center gap-1"
        >
          <Copy className="w-5 h-5" />
          <span className="text-xs">{t.share.copyText}</span>
        </button>
        <button
          onClick={handleDownload}
          disabled={sharing !== null}
          className="brutal-btn py-3 flex flex-col items-center gap-1 bg-accent text-accent-foreground"
        >
          <Download className="w-5 h-5" />
          <span className="text-xs">{t.share.download}</span>
        </button>
      </div>
    </div>
  );
}

export function ShareSheet({
  open,
  onOpenChange,
  quote,
  colorScheme,
  templateStyle,
  fontSize,
  fontId,
  alignment,
}: ShareSheetProps) {
  const { t } = useLanguage();
  const isMobile = useIsMobile();

  const handleShare = () => {
    // Could track shares here
  };

  if (isMobile) {
    return (
      <Drawer open={open} onOpenChange={onOpenChange}>
        <DrawerContent>
          <DrawerHeader className="border-b-4 border-foreground">
            <div className="flex items-center justify-between">
              <DrawerTitle className="font-display text-xl uppercase">
                {t.share.title}
              </DrawerTitle>
              <DrawerClose asChild>
                <button className="brutal-btn p-2">
                  <X className="w-5 h-5" />
                </button>
              </DrawerClose>
            </div>
          </DrawerHeader>
          <div className="p-4">
            <ShareContent
              quote={quote}
              colorScheme={colorScheme}
              templateStyle={templateStyle}
              fontSize={fontSize}
              fontId={fontId}
              alignment={alignment}
              onShare={handleShare}
            />
          </div>
        </DrawerContent>
      </Drawer>
    );
  }

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-w-md border-4 border-foreground rounded-none p-0">
        <DialogHeader className="border-b-4 border-foreground p-4">
          <DialogTitle className="font-display text-xl uppercase">
            {t.share.title}
          </DialogTitle>
        </DialogHeader>
        <div className="p-6">
          <ShareContent
            quote={quote}
            colorScheme={colorScheme}
            templateStyle={templateStyle}
            fontSize={fontSize}
            fontId={fontId}
            alignment={alignment}
            onShare={handleShare}
          />
        </div>
      </DialogContent>
    </Dialog>
  );
}
