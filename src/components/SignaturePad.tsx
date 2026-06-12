import { useRef, useState, useCallback } from 'react';
import { Eraser, Check } from 'lucide-react';

interface SignaturePadProps {
  onSignature: (dataUrl: string) => void;
  onClear: () => void;
  height?: number;
}

export default function SignaturePad({ onSignature, onClear, height = 160 }: SignaturePadProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [isDrawing, setIsDrawing] = useState(false);
  const [hasContent, setHasContent] = useState(false);

  const getCoords = useCallback((e: React.TouchEvent | React.MouseEvent) => {
    const canvas = canvasRef.current;
    if (!canvas) return { x: 0, y: 0 };
    const rect = canvas.getBoundingClientRect();
    const scaleX = canvas.width / rect.width;
    const scaleY = canvas.height / rect.height;

    if ('touches' in e) {
      return {
        x: (e.touches[0].clientX - rect.left) * scaleX,
        y: (e.touches[0].clientY - rect.top) * scaleY,
      };
    }
    return {
      x: (e.clientX - rect.left) * scaleX,
      y: (e.clientY - rect.top) * scaleY,
    };
  }, []);

  const startDrawing = useCallback((e: React.TouchEvent | React.MouseEvent) => {
    e.preventDefault();
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;
    const { x, y } = getCoords(e);
    ctx.beginPath();
    ctx.moveTo(x, y);
    setIsDrawing(true);
    setHasContent(true);
  }, [getCoords]);

  const draw = useCallback((e: React.TouchEvent | React.MouseEvent) => {
    e.preventDefault();
    if (!isDrawing) return;
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;
    const { x, y } = getCoords(e);
    ctx.lineWidth = 2.5;
    ctx.lineCap = 'round';
    ctx.strokeStyle = '#1E3A5F';
    ctx.lineTo(x, y);
    ctx.stroke();
  }, [isDrawing, getCoords]);

  const stopDrawing = useCallback(() => {
    setIsDrawing(false);
  }, []);

  const handleClear = useCallback(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    setHasContent(false);
    onClear();
  }, [onClear]);

  const handleConfirm = useCallback(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    onSignature(canvas.toDataURL('image/png'));
  }, [onSignature]);

  return (
    <div className="space-y-3">
      <div className="relative rounded-xl overflow-hidden border-2 border-dashed border-slate-300 bg-slate-50">
        <canvas
          ref={canvasRef}
          width={600}
          height={height * 2}
          style={{ width: '100%', height: `${height}px`, touchAction: 'none' }}
          onMouseDown={startDrawing}
          onMouseMove={draw}
          onMouseUp={stopDrawing}
          onMouseLeave={stopDrawing}
          onTouchStart={startDrawing}
          onTouchMove={draw}
          onTouchEnd={stopDrawing}
        />
        {!hasContent && (
          <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
            <span className="text-slate-400 text-sm">请在此处签名</span>
          </div>
        )}
      </div>
      <div className="flex gap-2 justify-end">
        <button
          onClick={handleClear}
          className="flex items-center gap-1.5 px-4 py-2 text-sm text-slate-600 bg-slate-100 rounded-full hover:bg-slate-200 transition-colors"
        >
          <Eraser size={14} />
          清除
        </button>
        <button
          onClick={handleConfirm}
          disabled={!hasContent}
          className="flex items-center gap-1.5 px-4 py-2 text-sm text-white bg-[#1E3A5F] rounded-full hover:bg-[#162d4a] transition-colors disabled:opacity-40 disabled:cursor-not-allowed"
        >
          <Check size={14} />
          确认签名
        </button>
      </div>
    </div>
  );
}
