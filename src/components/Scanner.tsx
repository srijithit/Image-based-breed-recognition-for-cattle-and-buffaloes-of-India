import React, { useState, useRef, useCallback } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Upload, Camera, CheckCircle, Info, Sparkles, AlertCircle, X, RefreshCcw } from 'lucide-react';
import Webcam from 'react-webcam';
import { classifyImage } from '../utils/classifier';
import { CATTLE_BREEDS, type BreedInfo } from '../types';

export const Scanner = () => {
  const [image, setImage] = useState<string | null>(null);
  const [isCameraOpen, setIsCameraOpen] = useState(false);
  const [scanning, setScanning] = useState(false);
  const [result, setResult] = useState<BreedInfo & { confidence: number } | null>(null);
  const [logs, setLogs] = useState<string[]>([]);
  
  const fileInputRef = useRef<HTMLInputElement>(null);
  const imgRef = useRef<HTMLImageElement>(null);
  const webcamRef = useRef<Webcam>(null);

  const addLog = (msg: string) => {
    setLogs(prev => [...prev.slice(-4), msg]);
  };

  const handleUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onload = (e) => {
        setImage(e.target?.result as string);
        setResult(null);
        setLogs([]);
        setIsCameraOpen(false);
      };
      reader.readAsDataURL(file);
    }
  };

  const capture = useCallback(() => {
    const imageSrc = webcamRef.current?.getScreenshot();
    if (imageSrc) {
      setImage(imageSrc);
      setIsCameraOpen(false);
      setResult(null);
      setLogs([]);
    }
  }, [webcamRef]);

  const startScan = async () => {
    if (!imgRef.current) return;
    
    setScanning(true);
    setLogs(['Initializing Neural Engine...', 'Loading MobileNet V2...', 'Extracting visual features...']);
    
    await new Promise(r => setTimeout(r, 1500));
    addLog('Analyzing cranial structure...');
    await new Promise(r => setTimeout(r, 1000));
    addLog('Detecting pigmentation patterns...');
    
    try {
      const prediction = await classifyImage(imgRef.current);
      
      await new Promise(r => setTimeout(r, 1000));
      
      if (prediction.breedId === 'not_found') {
        setResult({
          id: 'not_found',
          name: 'Invalid Image',
          scientificName: 'Cattle Not Detected',
          origin: 'N/A',
          characteristics: ['No matches found'],
          description: 'The AI vision system could not detect any cattle or livestock in this image. Please ensure the animal is well-lit and clearly visible in the frame.',
          confidence: 0
        });
        addLog('Result: No livestock signatures found.');
      } else {
        const breed = CATTLE_BREEDS[prediction.breedId] || CATTLE_BREEDS['gir'];
        setResult({ ...breed, confidence: prediction.confidence });
        addLog(`Result: Match found - ${breed.name}`);
      }
    } catch (err) {
      console.error(err);
      addLog('Error: Model failed to process image. Invalid format or subject.');
      setResult({
        id: 'invalid',
        name: 'Invalid Image',
        scientificName: 'Processing Error',
        origin: 'N/A',
        characteristics: ['Cannot process'],
        description: 'The uploaded file could not be processed by the neural engine. Please ensure you upload a clear photo of a cow or buffalo in a standard image format.',
        confidence: 0
      });
    } finally {
      setScanning(false);
    }
  };

  const reset = () => {
    setImage(null);
    setResult(null);
    setLogs([]);
    setIsCameraOpen(false);
  };

  return (
    <div className="max-w-4xl mx-auto p-4 md:p-8 mt-12">
      <div className="grid md:grid-cols-2 gap-8">
        {/* Left: Input Area */}
        <motion.div 
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          className="glass-panel p-6 flex flex-col gap-6"
        >
          <div className="relative aspect-square rounded-xl overflow-hidden bg-black/40 border border-white/10 scanner-overlay">
            {isCameraOpen ? (
              <div className="relative w-full h-full">
                <Webcam
                  audio={false}
                  ref={webcamRef}
                  screenshotFormat="image/jpeg"
                  className="w-full h-full object-cover"
                  videoConstraints={{ facingMode: "environment" }}
                />
                <div className="absolute inset-x-0 bottom-4 flex justify-center">
                  <button 
                    onClick={capture}
                    className="w-16 h-16 bg-white border-4 border-primary/50 rounded-full flex items-center justify-center shadow-lg active:scale-95 transition-transform"
                  >
                    <div className="w-12 h-12 bg-white border-2 border-black/20 rounded-full" />
                  </button>
                </div>
                <button 
                  onClick={() => setIsCameraOpen(false)}
                  className="absolute top-4 right-4 p-2 bg-black/40 rounded-full hover:bg-black/60"
                >
                  <X size={20} />
                </button>
              </div>
            ) : image ? (
              <>
                <img ref={imgRef} src={image} alt="Target" className="w-full h-full object-cover" />
                {scanning && <div className="scanner-line" />}
                {!scanning && result && (
                  <div className="absolute inset-0 border-2 border-primary/50 pointer-events-none">
                    <div className="absolute top-0 left-0 p-2 bg-primary text-black text-[10px] font-bold uppercase">Cattle Detected</div>
                  </div>
                )}
              </>
            ) : (
              <div className="w-full h-full flex flex-col items-center justify-center text-text-muted">
                <Upload className="w-12 h-12 mb-4 animate-pulse" />
                <p>Upload or Take a Photo</p>
                <p className="text-xs mt-2 opacity-60 italic text-center px-4">Supports all Indian breeds of Cows & Buffaloes</p>
              </div>
            )}
          </div>

          <div className="flex flex-wrap gap-4">
            {!image && !isCameraOpen && (
              <>
                <button 
                  onClick={() => setIsCameraOpen(true)}
                  className="flex-1 glow-btn flex items-center justify-center gap-2"
                >
                  <Camera size={18} />
                  Take Photo
                </button>
                <button 
                  onClick={() => fileInputRef.current?.click()}
                  className="flex-1 bg-white/10 hover:bg-white/20 border border-white/20 flex items-center justify-center gap-2 py-3 px-6 rounded-lg font-semibold"
                >
                  <Upload size={18} />
                  Upload
                </button>
              </>
            )}

            {image && !scanning && !result && (
              <>
                <button 
                  onClick={startScan}
                  className="flex-1 glow-btn flex items-center justify-center gap-2"
                >
                  <Sparkles size={18} />
                  Analyze Breed
                </button>
                <button 
                  onClick={reset}
                  className="p-3 bg-white/5 hover:bg-white/10 border border-white/10 rounded-lg"
                >
                  <RefreshCcw size={18} />
                </button>
              </>
            )}

            {result && (
              <button 
                onClick={reset}
                className="w-full bg-white/10 hover:bg-white/20 border border-white/20 flex items-center justify-center gap-2 py-3 px-6 rounded-lg font-semibold"
              >
                Scan Another
              </button>
            )}

            <input 
              type="file" 
              ref={fileInputRef} 
              className="hidden" 
              accept="image/*" 
              onChange={handleUpload} 
            />
          </div>

          {/* Neural Logs */}
          <div className="bg-black/40 rounded-lg p-4 font-mono text-xs text-primary/70 h-32 overflow-hidden border border-white/5 shadow-inner">
            <p className="text-white/30 mb-2">// Vision System Output</p>
            {logs.length === 0 && <p className="opacity-30 italic">Waiting for input...</p>}
            {logs.map((log, i) => (
              <motion.p 
                initial={{ opacity: 0, x: -5 }} 
                animate={{ opacity: 1, x: 0 }} 
                key={i}
              >
                {`> ${log}`}
              </motion.p>
            ))}
            {scanning && <motion.p animate={{ opacity: [0, 1] }} transition={{ repeat: Infinity }}>{'> Decoding morphological markers...'}</motion.p>}
          </div>
        </motion.div>

        {/* Right: Results / Info */}
        <div className="flex flex-col gap-6">
          <AnimatePresence mode="wait">
            {result ? (
              <motion.div
                key="result"
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.95 }}
                className="glass-panel p-6 border-primary/30 relative"
              >
                <div className="absolute -top-3 -right-3">
                  <div className="bg-accent text-black p-2 rounded-lg shadow-xl animate-bounce">
                    <Sparkles size={16} />
                  </div>
                </div>

                <div className="flex justify-between items-start mb-6">
                  <div>
                    <h2 className="text-4xl font-bold text-primary">{result.name}</h2>
                    <p className="text-text-muted italic text-sm">{result.scientificName}</p>
                  </div>
                  <div className="bg-primary/20 px-4 py-2 rounded-full border border-primary/30">
                    <span className="text-primary font-bold text-lg">{Math.round(result.confidence * 100)}%</span>
                  </div>
                </div>

                <div className="space-y-6">
                  <div className="flex items-center gap-2 text-accent bg-accent/10 px-3 py-1 rounded w-fit">
                    <Info size={14} />
                    <span className="text-xs font-bold uppercase tracking-widest">Origin: {result.origin}</span>
                  </div>
                  
                  <p className="text-text-muted text-sm leading-relaxed border-l-2 border-primary/20 pl-4 py-1">
                    {result.description}
                  </p>

                  <div className="space-y-3">
                    <h4 className="text-xs font-bold uppercase tracking-tighter text-white/40">Key Markers Detected:</h4>
                    <div className="grid grid-cols-2 gap-3">
                      {result.characteristics.map((c, i) => (
                        <motion.div 
                          initial={{ opacity: 0, y: 10 }}
                          animate={{ opacity: 1, y: 0 }}
                          transition={{ delay: i * 0.1 }}
                          key={i} 
                          className="flex items-center gap-2 bg-white/5 p-3 rounded-xl border border-white/5"
                        >
                          <CheckCircle size={14} className="text-primary" />
                          <span className="text-[10px] uppercase font-bold tracking-tight">{c}</span>
                        </motion.div>
                      ))}
                    </div>
                  </div>
                </div>
              </motion.div>
            ) : (
              <motion.div
                key="empty"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                className="glass-panel p-10 flex flex-col items-center justify-center text-center h-full border-dashed"
              >
                <div className="w-24 h-24 bg-primary/5 rounded-full flex items-center justify-center mb-6 relative">
                  <div className="absolute inset-0 bg-primary/20 rounded-full animate-ping opacity-20" />
                  <Camera className="text-primary/40 w-10 h-10" />
                </div>
                <h3 className="text-2xl font-semibold mb-3">Vision Engine Standby</h3>
                <p className="text-text-muted text-sm max-w-xs mx-auto">
                  Awaiting image source. Use the camera or upload a file to start the automated breed identification process.
                </p>
                
                <div className="mt-12 w-full space-y-4">
                   <div className="flex justify-between text-[10px] uppercase font-bold text-white/20">
                      <span>Neural Load</span>
                      <span>0.0%</span>
                   </div>
                   <div className="h-1 bg-white/5 rounded-full overflow-hidden">
                      <motion.div 
                        animate={{ width: isCameraOpen ? '100%' : '0%' }}
                        className="h-full bg-primary"
                      />
                   </div>
                </div>
              </motion.div>
            )}
          </AnimatePresence>

          <div className="glass-panel p-4 flex items-start gap-4">
            <AlertCircle className="text-accent shrink-0" />
            <p className="text-[10px] text-text-muted uppercase font-medium leading-tight">
              AI Vision Notice: Performance varies by livestock posture and lighting. For best results, capture a lateral or frontal profile of the specimen.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};
