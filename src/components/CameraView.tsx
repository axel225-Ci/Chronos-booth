import { Camera, RefreshCw, Sparkles } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import { motion } from "motion/react";

interface CameraViewProps {
  onCapture: (image: string) => void;
}

export default function CameraView({ onCapture }: CameraViewProps) {
  const videoRef = useRef<HTMLVideoElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [stream, setStream] = useState<MediaStream | null>(null);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    async function startCamera() {
      try {
        const s = await navigator.mediaDevices.getUserMedia({
          video: { facingMode: "user", width: 1280, height: 720 },
          audio: false,
        });
        setStream(s);
        if (videoRef.current) {
          videoRef.current.srcObject = s;
        }
      } catch (err) {
        console.error("Camera access error:", err);
        setError("Could not access camera. Please check permissions.");
      }
    }
    startCamera();

    return () => {
      stream?.getTracks().forEach((track) => track.stop());
    };
  }, []);

  const capture = () => {
    if (videoRef.current && canvasRef.current) {
      const video = videoRef.current;
      const canvas = canvasRef.current;
      const context = canvas.getContext("2d");
      
      if (context) {
        // Prepare canvas for high-quality capture
        canvas.width = video.videoWidth;
        canvas.height = video.videoHeight;
        
        // Flip horizontally to match mirror preview
        context.translate(canvas.width, 0);
        context.scale(-1, 1);
        context.drawImage(video, 0, 0, canvas.width, canvas.height);
        
        const dataUrl = canvas.toDataURL("image/jpeg", 0.9);
        onCapture(dataUrl);
      }
    }
  };

  return (
    <div className="relative w-full max-w-2xl mx-auto overflow-hidden rounded-2xl bg-zinc-950 border border-zinc-800 shadow-2xl group">
      {error ? (
        <div className="flex flex-col items-center justify-center p-20 text-center">
          <p className="text-red-400 font-mono mb-4">{error}</p>
          <button 
            onClick={() => window.location.reload()}
            className="flex items-center gap-2 px-4 py-2 bg-zinc-800 text-white rounded-lg hover:bg-zinc-700 transition-colors"
          >
            <RefreshCw size={18} /> Retry
          </button>
        </div>
      ) : (
        <>
          <video
            ref={videoRef}
            autoPlay
            playsInline
            muted
            className="w-full h-full object-cover scale-x-[-1]"
          />
          
          {/* Alignment Guide Overlay */}
          <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
            <div className="w-[60%] aspect-[3/4] border-2 border-dashed border-amber-500/50 rounded-[50%] flex items-center justify-center">
              <span className="text-amber-500/50 text-[10px] font-mono uppercase tracking-[0.2em] -mt-20">
                Align Face Here
              </span>
            </div>
          </div>

          {/* Scanner Line */}
          <motion.div
            animate={{ top: ["0%", "100%"] }}
            transition={{ duration: 3, repeat: Infinity, ease: "linear" }}
            className="absolute left-0 right-0 h-1 bg-amber-500/10 shadow-[0_0_15px_#f59e0b] shadow-inner pointer-events-none z-10"
          />

          {/* Controls Hook */}
          <div className="absolute bottom-0 inset-x-0 p-8 flex justify-center bg-gradient-to-t from-black/80 to-transparent opacity-0 group-hover:opacity-100 transition-opacity">
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              onClick={capture}
              className="flex items-center gap-3 px-8 py-4 bg-amber-500 text-black font-bold uppercase tracking-widest rounded-full shadow-[0_0_30px_rgba(245,158,11,0.4)] hover:bg-amber-400 transition-shadow"
            >
              <Camera size={24} />
              Engage Chronos
            </motion.button>
          </div>
        </>
      )}
      <canvas ref={canvasRef} className="hidden" />
    </div>
  );
}
