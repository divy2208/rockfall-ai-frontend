import { useState, useRef, useEffect } from "react";
import { UploadCloud, Loader2, AlertTriangle, AreaChart, AlertCircle, ScanLine, PlayCircle, StopCircle } from "lucide-react";

interface AnalysisResult {
  processed_image: string;
  crack_percentage: string;
  crack_count: number;
  largest_crack_length: string;
}

// --- Configuration for performance ---
const FPS = 5; // We will process 5 frames per second
const IMAGE_QUALITY = 0.7; // Send JPEG at 70% quality

const VideoPredictor = () => {
  const [videoFile, setVideoFile] = useState<File | null>(null);
  const [videoUrl, setVideoUrl] = useState<string | null>(null);
  const [result, setResult] = useState<AnalysisResult | null>(null);
  const [isProcessing, setIsProcessing] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const videoRef = useRef<HTMLVideoElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const socketRef = useRef<WebSocket | null>(null);
  const intervalRef = useRef<NodeJS.Timeout>();

  // Cleanup WebSocket on component unmount
  useEffect(() => {
    return () => {
      stopProcessing();
    };
  }, []);

  const handleFileChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (file) {
      stopProcessing();
      setVideoFile(file);
      setVideoUrl(URL.createObjectURL(file));
      setError(null);
      setResult(null);
    }
  };

  const captureAndSendFrame = () => {
    if (!videoRef.current || !canvasRef.current || !socketRef.current || socketRef.current.readyState !== WebSocket.OPEN) {
      return;
    }
    const video = videoRef.current;
    const canvas = canvasRef.current;
    canvas.width = video.videoWidth;
    canvas.height = video.videoHeight;
    const ctx = canvas.getContext("2d");
    if (ctx) {
      ctx.drawImage(video, 0, 0, canvas.width, canvas.height);
      const frameData = canvas.toDataURL("image/jpeg", IMAGE_QUALITY);
      socketRef.current.send(frameData);
    }
  };

  const startProcessing = () => {
    if (!videoRef.current) return;

    setIsProcessing(true);
    setError(null);

    socketRef.current = new WebSocket("ws://127.0.0.1:8000/ws/analyze-video");

    socketRef.current.onopen = () => {
      console.log("WebSocket Connected");
      videoRef.current?.play();
      // Use setInterval instead of requestAnimationFrame for frame skipping
      intervalRef.current = setInterval(captureAndSendFrame, 1000 / FPS);
    };

    socketRef.current.onmessage = (event) => {
      const data = JSON.parse(event.data);
      setResult(data);
    };

    socketRef.current.onerror = (err) => {
      console.error("WebSocket Error:", err);
      setError("Connection to the analysis server failed.");
      stopProcessing();
    };

    socketRef.current.onclose = () => {
      console.log("WebSocket Disconnected");
      stopProcessing(false);
    };
  };

  const stopProcessing = (closeSocket = true) => {
    setIsProcessing(false);
    if (intervalRef.current) {
      clearInterval(intervalRef.current);
    }
    videoRef.current?.pause();
    if (closeSocket && socketRef.current && socketRef.current.readyState === WebSocket.OPEN) {
      socketRef.current.close();
    }
    socketRef.current = null;
  };

  return (
    <div className="container mx-auto p-4 md:p-8 animate-fade-in">
      <header className="text-center mb-8">
        <h1 className="text-4xl font-bold text-primary tracking-tight">Real-Time Video Crack Analysis</h1>
        <p className="text-muted-foreground mt-2 text-lg">
          Upload a video and stream it to the AI model for live crack detection.
        </p>
      </header>

      <div className="grid grid-cols-1 lg:grid-cols-5 gap-8 items-start">
        {/* Left Column: Upload and Controls */}
        <div className="lg:col-span-2 bg-card/80 backdrop-blur-sm border border-border/50 rounded-lg p-6 shadow-lg card-glow space-y-6">
          <div>
            <h2 className="text-2xl font-semibold mb-4 text-foreground">1. Upload Video</h2>
            <div className="relative border-2 border-dashed border-border rounded-lg p-8 text-center cursor-pointer hover:border-primary transition-colors">
              <input type="file" accept="video/mp4,video/mov,video/avi" onChange={handleFileChange} className="absolute inset-0 w-full h-full opacity-0 cursor-pointer" />
              <div className="flex flex-col items-center justify-center text-muted-foreground">
                <UploadCloud className="w-12 h-12 mb-4 text-primary" />
                {videoFile ? (
                  <span className="font-semibold text-foreground">{videoFile.name}</span>
                ) : (
                  <span className="font-semibold text-primary">Click to upload a video</span>
                )}
              </div>
            </div>
          </div>

          <div>
            <h2 className="text-2xl font-semibold mb-4 text-foreground">2. Control Analysis</h2>
            <div className="flex flex-col space-y-4">
              <button onClick={startProcessing} disabled={!videoFile || isProcessing} className="inline-flex items-center justify-center px-6 py-3 bg-gradient-primary text-primary-foreground font-bold rounded-md text-lg hover:opacity-90 transition-opacity disabled:opacity-50 disabled:cursor-not-allowed glow-primary">
                <PlayCircle className="mr-2 h-6 w-6" /> Start Processing
              </button>
              <button onClick={() => stopProcessing()} disabled={!isProcessing} className="inline-flex items-center justify-center px-6 py-3 bg-destructive text-destructive-foreground font-bold rounded-md text-lg hover:opacity-90 transition-opacity disabled:opacity-50 disabled:cursor-not-allowed">
                <StopCircle className="mr-2 h-6 w-6" /> Stop Processing
              </button>
            </div>
          </div>
        </div>

        {/* Right Column: Video and Results */}
        <div className="lg:col-span-3 bg-card/80 backdrop-blur-sm border border-border/50 rounded-lg p-6 shadow-lg">
          <h2 className="text-2xl font-semibold mb-4 text-foreground">Live Analysis Feed</h2>
          <div className="bg-black rounded-lg border-2 border-border aspect-video flex items-center justify-center text-muted-foreground overflow-hidden">
            {result?.processed_image ? (
              <img src={result.processed_image} alt="Processed frame" className="w-full h-full object-contain" />
            ) : videoUrl ? (
              <video ref={videoRef} src={videoUrl} muted loop className="w-full h-full object-contain" />
            ) : (
              <span>Video preview will appear here</span>
            )}
          </div>
          <canvas ref={canvasRef} className="hidden"></canvas>

          {error && (
            <div className="mt-4 flex items-center status-critical p-3 rounded-md">
              <AlertTriangle className="w-6 h-6 mr-3" />
              <p className="font-bold">{error}</p>
            </div>
          )}

          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-center mt-6">
            <div className="bg-muted p-4 rounded-md border border-border">
              <p className="text-sm text-muted-foreground">Crack Area</p>
              <div className="flex items-center justify-center mt-1">
                <AreaChart className="w-6 h-6 mr-2 text-warning" />
                <p className="text-2xl font-bold text-warning">{result?.crack_percentage ?? "0.00"}%</p>
              </div>
            </div>
            <div className="bg-muted p-4 rounded-md border border-border">
              <p className="text-sm text-muted-foreground">Crack Count</p>
              <div className="flex items-center justify-center mt-1">
                <AlertCircle className="w-6 h-6 mr-2 text-destructive" />
                <p className="text-2xl font-bold text-destructive">{result?.crack_count ?? 0}</p>
              </div>
            </div>
            <div className="bg-muted p-4 rounded-md border border-border">
              <p className="text-sm text-muted-foreground">Largest Crack</p>
              <div className="flex items-center justify-center mt-1">
                <ScanLine className="w-6 h-6 mr-2 text-info" />
                <p className="text-2xl font-bold text-info">{result?.largest_crack_length ?? "0.0"} px</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default VideoPredictor;