import { Download, Share2, RefreshCcw } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import { EraId, ERAS } from "./EraSelector";
import { motion } from "motion/react";

interface ResultViewProps {
  capturedImage: string;
  eraId: EraId;
  onReset: () => void;
}

export default function ResultView({ capturedImage, eraId, onReset }: ResultViewProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [finalImage, setFinalImage] = useState<string | null>(null);
  const era = ERAS.find(e => e.id === eraId)!;

  useEffect(() => {
    const compositeImages = async () => {
      const canvas = canvasRef.current;
      if (!canvas) return;
      const ctx = canvas.getContext("2d");
      if (!ctx) return;

      // Set dimensions (Portrait 3:4)
      canvas.width = 1200;
      canvas.height = 1600;

      // 1. Draw Background
      const bgImg = new Image();
      bgImg.crossOrigin = "anonymous";
      bgImg.src = era.background;
      await new Promise(resolve => (bgImg.onload = resolve));
      
      // Cover crop bg
      const bgAspect = bgImg.width / bgImg.height;
      const canvasAspect = canvas.width / canvas.height;
      let drawW, drawH, drawX, drawY;
      if (bgAspect > canvasAspect) {
        drawH = canvas.height;
        drawW = canvas.height * bgAspect;
        drawY = 0;
        drawX = (canvas.width - drawW) / 2;
      } else {
        drawW = canvas.width;
        drawH = canvas.width / bgAspect;
        drawX = 0;
        drawY = (canvas.height - drawH) / 2;
      }
      ctx.drawImage(bgImg, drawX, drawY, drawW, drawH);

      // 2. Draw User Face (Cropped & Processed)
      const userImg = new Image();
      userImg.src = capturedImage;
      await new Promise(resolve => (userImg.onload = resolve));

      // Create an oval clipping path for the face
      ctx.save();
      const faceW = 450;
      const faceH = 600;
      const faceX = canvas.width / 2;
      const faceY = canvas.height / 2 - 50;

      ctx.beginPath();
      ctx.ellipse(faceX, faceY, faceW / 2, faceH / 2, 0, 0, Math.PI * 2);
      ctx.clip();

      // Draw user image centered in the oval
      const uAspect = userImg.width / userImg.height;
      let udW = faceW * 1.5;
      let udH = udW / uAspect;
      ctx.drawImage(userImg, faceX - udW / 2, faceY - udH * 0.45, udW, udH);
      
      // Apply subtle filters to match era
      if (eraId === "egypt") {
        ctx.fillStyle = "rgba(255, 191, 0, 0.1)";
        ctx.fillRect(0, 0, canvas.width, canvas.height);
      } else if (eraId === "renaissance") {
        ctx.fillStyle = "rgba(100, 50, 0, 0.15)";
        ctx.fillRect(0, 0, canvas.width, canvas.height);
        ctx.globalCompositeOperation = "soft-light";
        ctx.fillStyle = "rgba(0, 0, 0, 0.2)";
        ctx.fillRect(0, 0, canvas.width, canvas.height);
        ctx.globalCompositeOperation = "source-over";
      } else if (eraId === "jazz") {
        ctx.globalCompositeOperation = "luminosity";
        ctx.fillStyle = "white";
        ctx.fillRect(0, 0, canvas.width, canvas.height);
        ctx.globalCompositeOperation = "source-over";
      }
      
      ctx.restore();

      // 3. Draw SVG Overlay (The Costume)
      // For now, we'll draw a themed frame to ground the composition
      ctx.strokeStyle = "rgba(255, 255, 255, 0.2)";
      ctx.lineWidth = 40;
      ctx.strokeRect(20, 20, canvas.width - 40, canvas.height - 40);
      
      // Era specific decorative borders
      ctx.strokeStyle = era.id === "egypt" ? "#f59e0b" : era.id === "space" ? "#3b82f6" : "#ffffff";
      ctx.lineWidth = 4;
      ctx.strokeRect(60, 60, canvas.width - 120, canvas.height - 120);

      // Add era text
      ctx.fillStyle = "white";
      ctx.font = "bold 40px monospace";
      ctx.textAlign = "center";
      ctx.fillText(era.name.toUpperCase(), canvas.width / 2, canvas.height - 100);
      ctx.font = "24px monospace";
      ctx.fillText(era.year, canvas.width / 2, canvas.height - 70);

      setFinalImage(canvas.toDataURL("image/png"));
    };

    compositeImages();
  }, [capturedImage, eraId]);

  const download = () => {
    if (!finalImage) return;
    const link = document.createElement("a");
    link.href = finalImage;
    link.download = `chronos_booth_${eraId}.png`;
    link.click();
  };

  return (
    <div className="flex flex-col items-center gap-8 max-w-2xl mx-auto p-4">
      <div className="relative w-full aspect-[3/4] rounded-2xl overflow-hidden shadow-2xl bg-zinc-900 border border-zinc-800">
        {!finalImage ? (
          <div className="absolute inset-0 flex items-center justify-center">
            <motion.div 
              animate={{ rotate: 360 }}
              transition={{ duration: 2, repeat: Infinity, ease: "linear" }}
              className="w-12 h-12 border-4 border-amber-500 border-t-transparent rounded-full"
            />
          </div>
        ) : (
          <motion.img 
            initial={{ opacity: 0, scale: 1.1 }}
            animate={{ opacity: 1, scale: 1 }}
            src={finalImage} 
            alt="Composite" 
            className="w-full h-full object-contain"
          />
        )}
        <canvas ref={canvasRef} className="hidden" />
      </div>

      <div className="flex flex-wrap justify-center gap-4">
        <button
          onClick={onReset}
          className="flex items-center gap-2 px-6 py-3 bg-zinc-800 text-white rounded-xl hover:bg-zinc-700 transition-colors"
        >
          <RefreshCcw size={20} />
          Try Another Era
        </button>
        <button
          onClick={download}
          disabled={!finalImage}
          className="flex items-center gap-2 px-6 py-3 bg-amber-500 text-black font-bold border rounded-xl hover:bg-amber-400 disabled:opacity-50 transition-colors"
        >
          <Download size={20} />
          Save Timeline Artifact
        </button>
      </div>
    </div>
  );
}
