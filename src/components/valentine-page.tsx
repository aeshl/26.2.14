
"use client";

import { useState, useRef, useEffect, useCallback } from 'react';
import { ArrowLeft, Camera, CameraOff, Download, Flower, Flower2, Heart, Image as ImageIcon, Mail, Sparkles, Star, Wand2, X, Gift, Coffee, Music, Utensils, Ticket, Gamepad2, MousePointer2, ChevronRight, Trophy, PenTool } from 'lucide-react';
import { toPng } from 'html-to-image';

import { Button, buttonVariants } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { cn } from '@/lib/utils';
import { PlaceHolderImages } from '@/lib/placeholder-images';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from '@/components/ui/dialog';
import { Alert, AlertDescription, AlertTitle } from '@/components/ui/alert';
import { useToast } from '@/hooks/use-toast';
import YesResponse from './yes-response';

const noMessages = [
  "No",
  "Are you sure?",
  "sakit mo na baby",
  "baby ihh please",
  "yes na kasi baby pls pls",
  "Don't do this to me :(",
  "baby naiiyak na ako",
  "I'm gonna cry...",
  "love naman e : (",
  "magdadabog ako rito",
  "wag na nakakaiyak ka",
  "baby di kaba naaawa?",
  "You're breaking my heart",
  "ah ayaw mo talaga ah",
  "😛"
];

const dateIdeas = [
  { id: 1, title: "Ube Zagu", icon: <Coffee className="w-6 h-6" />, color: "bg-purple-100", rotation: "-rotate-2" },
  { id: 2, title: "Breadtalk", icon: <Utensils className="w-6 h-6" />, color: "bg-orange-100", rotation: "rotate-3" },
  { id: 3, title: "Movie Night", icon: <Ticket className="w-6 h-6" />, color: "bg-blue-100", rotation: "rotate-1" },
  { id: 4, title: "Arcade", icon: <Gamepad2 className="w-6 h-6" />, color: "bg-indigo-100", rotation: "-rotate-3" },
  { id: 5, title: "Ice Cream", icon: <Coffee className="w-6 h-6" />, color: "bg-rose-100", rotation: "rotate-2" },
  { id: 6, title: "Anything You Want", icon: <Gift className="w-6 h-6" />, color: "bg-yellow-100", rotation: "-rotate-1" },
];

const CornerPetals = ({ className }: { className?: string }) => (
    <div className={cn("absolute w-32 h-32 text-primary/10 pointer-events-none", className)}>
        <div className="absolute w-16 h-16 -translate-x-1/2 -translate-y-1/2 rounded-full top-1/4 left-1/4 bg-current" />
        <div className="absolute w-12 h-12 -translate-x-1/2 -translate-y-1/2 rounded-full top-3/4 left-1/4 bg-current" />
        <div className="absolute w-14 h-14 -translate-x-1/2 -translate-y-1/2 rounded-full top-1/4 left-3/4 bg-current" />
    </div>
);

const WashiTape = ({ className, color = "bg-primary/20" }: { className?: string, color?: string }) => (
    <div className={cn("absolute w-24 h-8 backdrop-blur-sm shadow-sm z-20 pointer-events-none border-x border-primary/5 opacity-80 transition-transform hover:rotate-1 hover:scale-105", color, className)}>
        <div className="absolute inset-0 opacity-10 bg-[radial-gradient(circle,currentColor_1px,transparent_1px)] bg-[size:4px_4px]" />
    </div>
);

const Sticker = ({ children, className }: { children: React.ReactNode, className?: string }) => (
    <div className={cn("bg-white p-2 rounded-full shadow-md border border-primary/5 flex items-center justify-center transition-all hover:scale-110 active:scale-95 select-none cursor-default", className)}>
        {children}
    </div>
);

const ScratchCard = ({ idea, revealedIds, toggleReveal }: { idea: any, revealedIds: number[], toggleReveal: (id: number) => void }) => {
    const canvasRef = useRef<HTMLCanvasElement>(null);
    const [isPressed, setIsPressed] = useState(false);
    const [isFullyRevealed, setIsFullyRevealed] = useState(revealedIds.includes(idea.id));

    useEffect(() => {
        if (isFullyRevealed) return;
        const canvas = canvasRef.current;
        if (!canvas) return;
        const ctx = canvas.getContext('2d');
        if (!ctx) return;

        ctx.fillStyle = '#d1d5db';
        ctx.fillRect(0, 0, canvas.width, canvas.height);
        
        ctx.fillStyle = '#9ca3af';
        for(let i=0; i<300; i++) {
            ctx.fillRect(Math.random() * canvas.width, Math.random() * canvas.height, 1, 1);
        }
        
        ctx.globalCompositeOperation = 'destination-out';
    }, [isFullyRevealed]);

    const handleScratch = (e: any) => {
        if (!isPressed || isFullyRevealed) return;
        const canvas = canvasRef.current;
        if (!canvas) return;
        const ctx = canvas.getContext('2d', { willReadFrequently: true });
        if (!ctx) return;

        const rect = canvas.getBoundingClientRect();
        const clientX = e.clientX || (e.touches && e.touches[0].clientX);
        const clientY = e.clientY || (e.touches && e.touches[0].clientY);
        
        const x = clientX - rect.left;
        const y = clientY - rect.top;

        ctx.beginPath();
        ctx.arc(x, y, 20, 0, Math.PI * 2);
        ctx.fill();

        const imageData = ctx.getImageData(0, 0, canvas.width, canvas.height);
        const pixels = imageData.data;
        let transparent = 0;
        for (let i = 3; i < pixels.length; i += 4) {
            if (pixels[i] === 0) transparent++;
        }
        
        if (transparent > (canvas.width * canvas.height) * 0.45) {
            setIsFullyRevealed(true);
            toggleReveal(idea.id);
        }
    };

    return (
        <div 
            className={cn(
                "relative aspect-[4/3] rounded-xl border-2 border-dashed border-primary/20 flex flex-col items-center justify-center p-3 cursor-pointer transition-all hover:scale-[1.05] group overflow-hidden bg-white shadow-sm",
                idea.rotation,
                isFullyRevealed && "bg-white shadow-md border-solid border-primary/10"
            )}
            onClick={(e) => e.stopPropagation()}
        >
            <div className="flex flex-col items-center gap-2 text-center w-full h-full justify-center">
                <div className={cn("p-2 rounded-full", idea.color)}>
                    {idea.icon}
                </div>
                <h3 className="text-xs font-body text-foreground leading-tight">{idea.title}</h3>
                <Heart className="absolute bottom-1 right-1 w-2 h-2 text-primary opacity-30" />
            </div>

            {!isFullyRevealed && (
                <canvas 
                    ref={canvasRef} 
                    width={200} 
                    height={150} 
                    className="absolute inset-0 w-full h-full z-20 cursor-crosshair touch-none"
                    onMouseDown={() => setIsPressed(true)}
                    onMouseUp={() => setIsPressed(false)}
                    onMouseMove={handleScratch}
                    onTouchStart={() => setIsPressed(true)}
                    onTouchEnd={() => setIsPressed(false)}
                    onTouchMove={handleScratch}
                />
            )}
            
            {!isFullyRevealed && !isPressed && (
                <div className="absolute inset-0 z-30 flex items-center justify-center pointer-events-none">
                    <span className="text-[10px] uppercase tracking-widest text-gray-500 font-body drop-shadow-sm bg-white/20 px-2 py-1 rounded-full backdrop-blur-sm border border-white/30">Scratch!</span>
                </div>
            )}
        </div>
    );
};

const BackgroundDecor = () => (
    <div className="fixed inset-0 -z-10 pointer-events-none overflow-hidden select-none">
        <div className="absolute inset-0 bg-[radial-gradient(hsl(var(--primary))_2.5px,transparent_2.5px)] [background-size:60px_60px] opacity-[0.25]" />
        
        <div className="absolute top-[-10%] left-[-10%] w-[50%] h-[50%] bg-primary/15 rounded-full blur-[120px] animate-pulse" />
        <div className="absolute bottom-[-10%] right-[-10%] w-[50%] h-[50%] bg-primary/15 rounded-full blur-[120px] animate-pulse" style={{ animationDelay: '2s' }} />

        <Heart className="absolute top-[10%] left-[5%] w-10 h-10 text-primary/40 rotate-12 animate-bounce" style={{ animationDuration: '3s' }} />
        <Sparkles className="absolute top-[15%] left-[12%] w-8 h-8 text-yellow-500/50" />
        <Flower className="absolute top-[5%] left-[20%] w-12 h-12 text-primary/30 -rotate-12" />

        <Star className="absolute top-[8%] right-[8%] w-10 h-10 text-yellow-600/40 animate-pulse" />
        <Heart className="absolute top-[18%] right-[15%] w-8 h-8 text-primary/35 fill-primary/15 -rotate-12" />
        <Sparkles className="absolute top-[3%] right-[25%] w-12 h-12 text-primary/30" />

        <Flower className="absolute bottom-[10%] left-[8%] w-14 h-14 text-primary/40 rotate-45 animate-bounce" style={{ animationDuration: '4s' }} />
        <Heart className="absolute bottom-[20%] left-[15%] w-8 h-8 text-primary/35" />
        <Star className="absolute bottom-[5%] left-[25%] w-10 h-10 text-yellow-600/35" />

        <Sparkles className="absolute bottom-[12%] right-[10%] w-10 h-10 text-yellow-500/50 animate-pulse" />
        <Heart className="absolute bottom-[5%] right-[20%] w-12 h-12 text-primary/35 fill-primary/15 rotate-12" />
        <Flower className="absolute bottom-[18%] right-[25%] w-10 h-10 text-primary/30" />

        <Heart className="absolute top-1/2 left-[5%] w-6 h-6 text-primary/30" />
        <Heart className="absolute top-1/2 right-[5%] w-6 h-6 text-primary/30" />
    </div>
);

export default function ValentinePage() {
  const [imagePreview, setImagePreview] = useState<string | null>(null);
  const [noCount, setNoCount] = useState(0);
  const [isEnvelopeOpen, setIsEnvelopeOpen] = useState(false);
  const [isFleeing, setIsFleeing] = useState(false);
  const [noPosition, setNoPosition] = useState({ top: '50%', left: '75%' });
  const [isShaking, setIsShaking] = useState(false);
  const [isQuestionDialogOpen, setIsQuestionDialogOpen] = useState(false);
  const [showYesResponse, setShowYesResponse] = useState(false);
  const [isCardFlipped, setIsCardFlipped] = useState(false);
  const [isSecondFlipped, setIsSecondFlipped] = useState(false);
  const [isThirdFlipped, setIsThirdFlipped] = useState(false);
  const [isFourthFlipped, setIsFourthFlipped] = useState(false);
  const [isFifthFlipped, setIsFifthFlipped] = useState(false);
    const [isClosing, setIsClosing] = useState(false);
    const [isClosed, setIsClosed] = useState(false);
    const [isReopening, setIsReopening] = useState(false);
  const [isLetterOpen, setIsLetterOpen] = useState(false);
  const [snaps, setSnaps] = useState<string[]>([]);
  const [isFlashing, setIsFlashing] = useState(false);
  const [isCameraManualOff, setIsCameraManualOff] = useState(false);
  const [selectedSnap, setSelectedSnap] = useState<string | null>(null);
  const [revealedIds, setRevealedIds] = useState<number[]>([]);
  
  const videoRef = useRef<HTMLVideoElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const stripRef = useRef<HTMLDivElement>(null);
  const [hasCameraPermission, setHasCameraPermission] = useState(false);
  const [stream, setStream] = useState<MediaStream | null>(null);
  const { toast } = useToast();

  const placeholderImage = PlaceHolderImages.find(p => p.id === 'valentine-photo');

  useEffect(() => {
    let currentStream: MediaStream | null = null;

    const getCameraPermission = async () => {
      try {
        const s = await navigator.mediaDevices.getUserMedia({ video: true });
        setHasCameraPermission(true);
        setStream(s);
        currentStream = s;
        if (videoRef.current) {
          videoRef.current.srcObject = s;
        }
      } catch (error) {
        console.error('Error accessing camera:', error);
        setHasCameraPermission(false);
        toast({
          variant: 'destructive',
          title: 'Camera Access Denied',
          description: 'Please enable camera permissions in your browser settings to use the photobooth.',
        });
      }
    };

    if (isSecondFlipped && !isCameraManualOff) {
      getCameraPermission();
    } else {
      if (stream) {
        stream.getTracks().forEach(track => track.stop());
        setStream(null);
      }
    }

    return () => {
      if (currentStream) {
        currentStream.getTracks().forEach(track => track.stop());
      }
    };
  }, [isSecondFlipped, isCameraManualOff, toast]);

  const handleImageChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        setImagePreview(reader.result as string);
      };
      reader.readAsDataURL(file);
    }
  };

  const handleNoClick = () => {
    if (noCount >= noMessages.length - 1) {
      return;
    }

    setNoCount(c => c + 1);
    setIsShaking(true);
    setTimeout(() => setIsShaking(false), 820);
    handleNoEvade();
  };

  const handleYes = (e?: React.MouseEvent) => {
    e?.stopPropagation(); 
    setShowYesResponse(true);
    setIsQuestionDialogOpen(false);
    setIsFleeing(false);
    setNoCount(0);
  };

  const handleNoEvade = () => {
    if (!isFleeing) {
        setIsFleeing(true);
    }
    const newTop = `${Math.random() * 80 + 10}%`;
    const newLeft = `${Math.random() * 80 + 10}%`;
    setNoPosition({ top: newTop, left: newLeft });
  };

    const handleCloseBook = useCallback(() => {
        if (isClosing || isClosed) return;
        setIsClosing(true);
        setIsReopening(false);
        setIsClosed(false);
        setIsLetterOpen(false);
        setIsFifthFlipped(true);
        setTimeout(() => {
            setIsClosed(true);
        }, 1000);
    }, [isClosing, isClosed]);

  const handleSnap = () => {
    if (videoRef.current && canvasRef.current && stream) {
        setIsFlashing(true);
        setTimeout(() => setIsFlashing(false), 300);

        const video = videoRef.current;
        const canvas = canvasRef.current;
        
        canvas.width = video.videoWidth;
        canvas.height = video.videoHeight;
        
        const ctx = canvas.getContext('2d');
        if (ctx) {
            ctx.translate(canvas.width, 0);
            ctx.scale(-1, 1);
            ctx.drawImage(video, 0, 0, canvas.width, canvas.height);
            
            const dataUrl = canvas.toDataURL('image/jpeg');
            setSnaps(prev => [dataUrl, ...prev].slice(0, 3));
        }
    }
  };

  const handleDeleteSnap = (index: number) => {
    setSnaps(prev => prev.filter((_, i) => i !== index));
  };

  const toggleCamera = () => {
    setIsCameraManualOff(prev => !prev);
  };

  const onDownloadStrip = useCallback(() => {
    if (stripRef.current === null) {
      return;
    }

    toPng(stripRef.current, { cacheBust: true, pixelRatio: 2 })
      .then((dataUrl) => {
        const link = document.createElement('a');
        link.download = `photostrip-${new Date().getTime()}.png`;
        link.href = dataUrl;
        link.click();
      })
      .catch((err) => {
        console.error('oops, something went wrong!', err);
      });
  }, [stripRef]);

  const toggleReveal = (id: number) => {
    if (revealedIds.includes(id)) return;
    setRevealedIds(prev => [...prev, id]);
  };

  const yesButtonSize = 1 + noCount * 0.2;

  return (
    <>
      {showYesResponse && <YesResponse onFinished={() => setShowYesResponse(false)} />}
      
      {isFlashing && (
        <div className="fixed inset-0 bg-white z-[100] camera-flash pointer-events-none" />
      )}

      <BackgroundDecor />

      <Dialog open={!!selectedSnap} onOpenChange={() => setSelectedSnap(null)}>
        <DialogContent className="max-w-[340px] bg-transparent border-none shadow-none flex flex-col items-center justify-center p-0 overflow-visible">
          <div ref={stripRef} className="relative bg-white p-5 shadow-2xl rounded-sm flex flex-col items-center gap-3 animate-in zoom-in-95 duration-500 w-[270px] overflow-hidden">
            <div className="absolute inset-0 opacity-[0.05] pointer-events-none bg-[radial-gradient(#e11d48_1.5px,transparent_1.5px)] [background-size:20px_20px]" />
            <WashiTape color="bg-primary/40" className="-top-3 left-1/2 -translate-x-1/2 rotate-1 w-24 h-7 z-30 opacity-90 shadow-sm" />
            
            <div className="absolute top-[5%] right-2 rotate-12 scale-110 z-20">
                <Sticker className="bg-rose-50 border-rose-100">
                    <Heart className="w-5 h-5 text-primary/80 fill-primary/40" />
                </Sticker>
            </div>
            <div className="absolute top-[25%] left-1 -rotate-12 scale-90 z-20 opacity-95">
                <Sticker className="bg-yellow-50 border-yellow-100">
                    <Sparkles className="w-6 h-6 text-yellow-500/60" />
                </Sticker>
            </div>
            <div className="absolute top-1/2 right-0 rotate-[-15deg] scale-100 z-20">
                <Sticker className="bg-blue-50 border-blue-100">
                    <Star className="w-6 h-6 text-blue-400/50" />
                </Sticker>
            </div>
            <div className="absolute bottom-[15%] left-2 rotate-[8deg] scale-110 z-20">
                <Sticker className="bg-pink-50 border-pink-100">
                    <Flower className="w-5 h-5 text-primary/60" />
                </Sticker>
            </div>
            <div className="absolute bottom-[35%] right-2 rotate-[25deg] scale-90 z-20">
                <Sticker className="bg-orange-50 border-orange-100">
                    <Heart className="w-4 h-4 text-orange-400/60 fill-orange-400/20" />
                </Sticker>
            </div>

            <Sparkles className="absolute top-4 left-4 w-7 h-7 text-yellow-400/40 animate-pulse" />
            <Heart className="absolute bottom-32 right-4 w-5 h-5 text-primary/30 fill-primary/10" />
            <Star className="absolute top-1/3 left-2 w-4 h-4 text-primary/20" />
            
            <div className="flex flex-col gap-3.5 w-full relative pt-4 z-10">
               {[0, 1, 2].map((i) => (
                 <div key={i} className="relative w-full aspect-[4/3] bg-slate-50 overflow-hidden rounded-xs border-2 border-slate-100 shadow-sm flex items-center justify-center group/item transition-transform hover:scale-[1.01]">
                    <div className="absolute top-2 left-2 opacity-50 z-20 group-hover/item:opacity-100 transition-opacity">
                        <Heart className="w-3.5 h-3.5 text-primary" />
                    </div>
                    <div className="absolute top-2 right-2 opacity-40 z-20">
                        <Sparkles className="w-3.5 h-3.5 text-yellow-400" />
                    </div>
                    <div className="absolute bottom-2 left-2 opacity-30 z-20">
                        <Star className="w-3.5 h-3.5 text-primary/60" />
                    </div>
                    <div className="absolute bottom-2 right-2 opacity-45 z-20">
                        <Heart className="w-3.5 h-3.5 text-primary fill-primary/20" />
                    </div>
                   {snaps[i] ? (
                     <img src={snaps[i]} alt={`Snap ${i}`} className="w-full h-full object-cover animate-in fade-in duration-1000" />
                   ) : (
                     <div className="flex flex-col items-center gap-1.5">
                        <Heart className="w-8 h-8 text-primary/20 animate-pulse" />
                        <span className="text-[10px] text-primary/30 font-body uppercase tracking-[0.2em]">Capture {i+1}</span>
                     </div>
                   )}
                 </div>
               ))}
            </div>
            
            <div className="w-full flex flex-col items-center gap-3 mt-4 pb-4 relative z-10">
               <div className="flex items-center gap-5">
                  <div className="relative">
                      <Heart className="w-4 h-4 text-primary fill-primary animate-pulse" />
                      <Sparkles className="absolute -top-4 -right-4 w-4 h-4 text-yellow-400/80" />
                  </div>
                  <div className="h-0.5 w-12 bg-primary/20 rounded-full" />
                  <div className="relative">
                      <Heart className="w-4 h-4 text-primary fill-primary animate-pulse" />
                      <Sparkles className="absolute -top-4 -left-4 w-4 h-4 text-yellow-400/80" />
                  </div>
               </div>
               <div className="flex flex-col items-center">
                   <div className="flex gap-2 mt-1.5">
                      <div className="w-1.5 h-1.5 rounded-full bg-primary/30" />
                      <div className="w-1.5 h-1.5 rounded-full bg-primary/30" />
                      <div className="w-1.5 h-1.5 rounded-full bg-primary/30" />
                   </div>
               </div>
            </div>
          </div>
          <div className="flex gap-5 mt-10 z-[101]">
            <Button 
                variant="ghost" 
                size="icon"
                className="w-14 h-14 rounded-full bg-white/10 hover:bg-white/20 text-white/70 hover:text-white transition-all shadow-md border border-white/10 backdrop-blur-sm"
                onClick={onDownloadStrip}
            >
                <Download className="w-6.5 h-6.5" />
            </Button>
            <Button 
                variant="ghost" 
                size="icon" 
                className="w-14 h-14 rounded-full bg-white/10 hover:bg-white/20 text-white/70 hover:text-white transition-all shadow-md border border-white/10 backdrop-blur-sm"
                onClick={() => setSelectedSnap(null)}
            >
                <X className="w-8 h-8" />
            </Button>
          </div>
        </DialogContent>
      </Dialog>

      <main className={cn(
          "flex min-h-screen w-full flex-col items-center justify-center p-4 lg:p-8 bg-transparent transition-colors duration-300 overflow-hidden relative",
          showYesResponse && "pointer-events-none"
      )}>
        
        <BackgroundDecor />

        <div className={cn(
            "w-full h-full flex items-center justify-center transition-all duration-700 ease-in-out [perspective:1000px]",
            isEnvelopeOpen ? "opacity-0 -translate-y-10 scale-95 pointer-events-none" : "opacity-100 translate-y-0 scale-100"
        )}>
            <div
                className="flex flex-col items-center justify-center w-full text-center cursor-pointer group"
                onClick={() => {
                  setIsEnvelopeOpen(true);
                  setIsCardFlipped(false);
                  setIsSecondFlipped(false);
                  setIsThirdFlipped(false);
                  setIsFourthFlipped(false);
                  setIsFifthFlipped(false);
                  setIsLetterOpen(false);
                                    setIsClosing(false);
                                    setIsClosed(false);
                                    setIsReopening(false);
                }}
            >
                <div className="relative">
                    <Mail className="w-56 h-56 text-primary/60 transition-all duration-300 md:w-72 md:h-72 group-hover:text-primary/90 group-hover:scale-110" />
                    <Heart className="absolute w-16 h-16 text-primary transition-all duration-300 -translate-x-1/2 -translate-y-1/2 fill-primary md:w-20 md:h-20 top-1/2 left-1/2 group-hover:scale-125 heart-beat" />
                </div>
                <p className="mt-4 text-xl tracking-wider text-primary/80 transition-all duration-300 md:text-2xl font-body group-hover:text-primary">
                    4 my valentine
                </p>
            </div>
        </div>

        <div className={cn(
            "absolute w-full max-w-lg transition-all duration-1000 ease-in-out",
            isEnvelopeOpen ? "opacity-100" : "opacity-0 pointer-events-none"
        )}>
           <div className="relative w-full h-[75vh] max-h-[750px] min-h-[650px] [perspective:2000px]">
                <div className={cn(
                    "relative w-full h-full transition-all duration-1000 ease-in-out [transform-style:preserve-3d] origin-left will-change-transform",
                    isClosed ? '[transform:translateX(0)]' : isClosing ? '[transform:translateX(50%)]' : isReopening ? '[transform:translateX(0)]' : (isCardFlipped || isSecondFlipped || isThirdFlipped || isFourthFlipped || isFifthFlipped) ? '[transform:translateX(50%)]' : '[transform:translateX(0)]',
                    isShaking && 'animate-shake'
                )}>
                    
                    {/* Stage 6 Base: Final End / Back Cover */}
                                        <div
                                                className={cn(
                                                        "absolute inset-0 w-full h-full bg-card rounded-2xl shadow-xl p-8 border border-primary/20 flex flex-col items-center justify-center text-center text-primary overflow-hidden z-0 [transform-style:preserve-3d]",
                                                        isClosed && "cursor-pointer"
                                                )}
                                                onClick={() => {
                                                    if (!isClosed) return;
                                                    setIsClosed(false);
                                                    setIsClosing(false);
                                                    setIsFifthFlipped(false);
                                                    setIsReopening(true);
                                                    setTimeout(() => {
                                                        setIsReopening(false);
                                                    }, 1000);
                                                }}
                                        >
                        <div className="flex flex-col items-center gap-6">
                            <h2 className="font-headline text-5xl text-foreground">Until Forever...</h2>
                            <div className="animate-bounce">
                                <Heart className="w-16 h-16 text-primary fill-primary/40" />
                            </div>
                            <p className="font-body text-sm text-primary/60 max-w-[240px]">You and me, always. Happy Valentine's Day, my love.</p>
                        </div>
                        <Sparkles className="absolute top-12 right-12 w-10 h-10 text-primary/10 animate-pulse" />
                        <Flower className="absolute bottom-12 left-12 w-12 h-12 text-primary/10 rotate-45" />
                        <CornerPetals className="-top-10 -left-10" />
                        <CornerPetals className="-bottom-10 -right-10 rotate-180" />
                        <div className="absolute top-4 right-4 flex gap-1 opacity-20">
                            <div className="w-1 h-1 rounded-full bg-primary" />
                            <div className="w-1 h-1 rounded-full bg-primary" />
                            <div className="w-1 h-1 rounded-full bg-primary" />
                        </div>
                    </div>

                                        <div
                                                className={cn(
                                                        "absolute inset-0 w-full h-full [transform-style:preserve-3d] origin-left",
                                                        isClosed && "opacity-0 pointer-events-none"
                                                )}
                                                onTransitionEnd={(e) => {
                                                    if (e.target !== e.currentTarget || e.propertyName !== 'transform') return;
                                                    if (isClosing && isFifthFlipped) setIsClosed(true);
                                                }}
                                        >
                    {/* Stage 5 Sheet: Love Letter */}
                    <div className={cn(
                        "absolute inset-0 w-full h-full transition-transform duration-1000 ease-in-out [transform-style:preserve-3d] origin-left will-change-transform",
                        isFifthFlipped ? "z-[55] [transform:rotateY(-180deg)]" : "z-[10] [transform:rotateY(0deg)]"
                    )}>
                                                {/* Front: The Love Letter Pop-Up Container */}
                                                <div 
                          className="absolute inset-0 w-full h-full [backface-visibility:hidden] [-webkit-backface-visibility:hidden] bg-card rounded-2xl shadow-xl p-8 border border-primary/20 flex flex-col items-center justify-start text-center text-primary overflow-hidden [transform-style:preserve-3d] cursor-pointer"
                          onClick={handleCloseBook}
                                                >
                            <div className="absolute inset-0 opacity-70 bg-[radial-gradient(circle_at_20%_20%,rgba(255,255,255,0.7),transparent_45%),radial-gradient(circle_at_80%_30%,rgba(255,235,235,0.7),transparent_40%),radial-gradient(circle_at_50%_90%,rgba(255,255,255,0.8),transparent_50%)]" />
                            <Sparkles className="absolute top-6 left-6 w-6 h-6 text-yellow-500/30" />
                            <Heart className="absolute bottom-8 right-8 w-6 h-6 text-primary/20 fill-primary/10" />
                            <WashiTape color="bg-rose-100/50" className="top-10 right-16 rotate-6 w-16 h-5" />
                            <WashiTape color="bg-yellow-100/40" className="bottom-12 left-16 -rotate-6 w-14 h-5" />
                            <Sticker className="absolute top-12 right-10 bg-white/80 border-primary/10 shadow-sm">
                                <Heart className="w-4 h-4 text-primary/50 fill-primary/20" />
                            </Sticker>
                            <div className="relative z-10 flex flex-col items-center w-full pt-8 [transform-style:preserve-3d] h-full">
                                <div className="flex flex-col items-center gap-2 mb-6">
                                    <h2 className="font-headline text-5xl text-foreground drop-shadow-sm">A Secret Letter</h2>
                                    <p className="font-body text-[10px] tracking-[0.26em] uppercase text-primary/50">Click the seal to read</p>
                                </div>
                                
                                <div className="relative w-full max-w-[320px] h-[400px] flex flex-col items-center">
                                    {/* Wax Seal Interaction */}
                                    <div 
                                      className="flex flex-col items-center gap-8 mt-12 animate-in fade-in zoom-in duration-700"
                                      onClick={(e) => { e.stopPropagation(); setIsLetterOpen(true); }}
                                    >
                                        <div className="relative group">
                                            <div className="absolute inset-0 bg-primary/20 rounded-full animate-ping opacity-40 group-hover:animate-none" />
                                            <div className="w-24 h-24 bg-primary rounded-full flex items-center justify-center shadow-2xl relative z-10 border-4 border-white transform transition-transform group-hover:scale-110 active:scale-95">
                                                <Heart className="w-12 h-12 text-white fill-white" />
                                            </div>
                                        </div>
                                        <p className="text-xs font-body tracking-[0.3em] uppercase text-primary/40 animate-pulse">Open Seal</p>
                                    </div>

                                    {/* The Pop-Up Letter Dialog */}
                                                                        <Dialog open={isLetterOpen} onOpenChange={setIsLetterOpen}>
                                                                            <DialogContent className="max-w-[95vw] md:max-w-[720px] lg:max-w-[840px] h-[85vh] max-h-[85vh] bg-[#fdfcf5] border-2 border-[#e5e1c9] p-0 overflow-hidden shadow-2xl rounded-sm">
                                                                                <div className="relative p-8 md:p-14 lg:p-16 h-full overflow-y-auto letter-scrollbar scroll-smooth">
                                           
                                           {/* Letter Header */}
                                           <div className="font-headline text-5xl text-foreground mb-10 border-b border-primary/10 pb-4">My Dearest Love,</div>
                                           
                                           {/* Long Letter Body */}
                                                         <div className="font-body text-sm md:text-base leading-relaxed text-slate-700 italic space-y-6 pb-28">
                                                             <p>I've been thinking a lot about what to say because I want this letter to be more than just words. I want it to be something you can read whenever you feel scared, sad, or unsure. I want it to remind you how much you mean to me and how serious I am about loving you.</p>
                                                             <p>First, thank you. Thank you for coming into my life and making everything brighter. Before you, life felt heavy and uncertain, but with you, everything feels lighter, warmer, and happier. Even the smallest moments with you, your laugh, your smile, your voice, the way you care about people, mean so much to me. Every day with you is a day I treasure. Every little thing you do stays in my heart, and I cannot imagine my life without you.</p>
                                                             <p>I want you to know how precious you are to me. You are not just someone I love. You are someone I respect, someone I value, someone I want to protect with all my heart. Please do not worry too much about us or about me leaving. I am here, and I am staying. I will always choose you. I will always fight for us and for your happiness because you are worth everything to me. You are worth every effort, every moment, every bit of love I have to give.</p>
                                                             <p>I promise I will do anything and everything to protect you and your heart. I know sometimes it might be hard for you to trust me completely, and that is okay. You do not have to rush it. I understand you, and I will be patient with you. I will show you every single day that your heart is safe with me. I will be gentle with you, gentle with your feelings, gentle with your past, and gentle with everything you are still healing from. You deserve a love that feels safe, and I want to give you that love every single day. I will never take your heart for granted. I will always treat it as the most precious thing in the world because it belongs to you, and it belongs to me to protect.</p>
                                                             <p>You do not have to carry your fears alone. You do not have to be strong all the time. You can be vulnerable with me. You can tell me your doubts, your worries, and your fears, and I will listen. I will understand. I will hold your heart carefully and protect it because I love it, and I love you more than words could ever show. I want to be the person you turn to when things get hard. I want to be your safe place, your peace, the one you can always count on.</p>
                                                             <p>Loving you is not a burden. Taking care of you is not something I have to do. It is something I want to do with all my heart. I want to be the person who makes you feel loved every single day. I want to be the reason you smile, the reason your heart feels full, the reason you know that someone is always here for you no matter what. I want to be your shoulder, your comfort, your happiness, your home.</p>
                                                             <p>I love you more than I can ever fully explain. I will keep choosing you every day, in every little thing, in every moment we share. You are my heart, my safe place, my favorite person in the world. I want to spend all my days showing you how much I love you because loving you feels like the most natural and right thing in the world. You make me the happiest I have ever been, and I will never stop loving you.</p>
                                                             <p>I only want a future if you are in it. I only want a life that has you by my side, a life where we can grow together, laugh together, and hold each other through everything. Every dream I have, every hope I carry, feels brighter because you are part of it. No matter what comes our way, as long as you are there, I know everything will be better and happy. You are my forever, my safe place, and the reason I look forward to every tomorrow. Everything I hope for is tied to you, and I cannot imagine any future that does not have you in it.</p>
                                                             <p>Happy Valentine's Day, my love. Always you, always us, always my heart with yours. You are everything to me, and I hope you always feel how deeply I love you.</p>
                                              
                                              {/* Letter Footer */}
                                              <div className="mt-12 pt-8 border-t border-primary/10 font-headline text-5xl text-primary text-right">
                                                With all my love,<br/>
                                                <span className="text-4xl text-foreground mt-2 inline-block">Always Yours</span>
                                              </div>
                                           </div>
                                           
                                           {/* Decorative Elements inside letter */}
                                           <div className="absolute bottom-0 left-0 right-0 h-0 pointer-events-none z-20" />
                                           <Sparkles className="absolute bottom-6 left-6 w-8 h-8 text-yellow-400/30" />
                                           <Heart className="absolute top-1/2 -right-4 w-12 h-12 text-primary/5" />
                                        </div>
                                      </DialogContent>
                                    </Dialog>
                                </div>

                                                                {isLetterOpen && (
                                                                        <button
                                                                            type="button"
                                                                            className="mt-6 text-[10px] font-body text-primary/50 uppercase tracking-[0.3em] animate-pulse"
                                                                            onClick={(e) => {
                                                                                e.stopPropagation();
                                                                                handleCloseBook();
                                                                            }}
                                                                        >
                                                                            Next
                                                                        </button>
                                                                )}

                                <WashiTape color="bg-primary/10" className="top-8 left-8 -rotate-12" />
                                <WashiTape color="bg-yellow-100/30" className="bottom-8 right-8 rotate-12" />
                            </div>
                        </div>
                        {/* Back: Blank Page for Natural Flip */}
                        <div className="absolute inset-0 w-full h-full [backface-visibility:hidden] [-webkit-backface-visibility:hidden] [transform:rotateY(180deg)] bg-card rounded-2xl shadow-xl p-8 border border-primary/20" />
                    </div>

                    {/* Stage 4 Sheet: Love Coupons */}
                    <div className={cn(
                        "absolute inset-0 w-full h-full transition-transform duration-1000 ease-in-out [transform-style:preserve-3d] origin-left will-change-transform",
                        isFourthFlipped ? "z-[45] [transform:rotateY(-180deg)]" : "z-[20] [transform:rotateY(0deg)]"
                    )}>
                        {/* Front: Love Coupons */}
                        <div 
                          className="absolute inset-0 w-full h-full [backface-visibility:hidden] [-webkit-backface-visibility:hidden] bg-card rounded-2xl shadow-xl p-8 border border-primary/20 flex flex-col items-center justify-start text-center text-primary overflow-hidden cursor-pointer [transform-style:preserve-3d]"
                          onClick={() => setIsFourthFlipped(true)}
                        >
                            <div className="absolute inset-0 w-full h-full p-8 flex flex-col items-center justify-start [transform-style:preserve-3d]">
                                 <WashiTape color="bg-blue-100/30" className="top-2 left-1/4 -rotate-12 w-16 h-5" />
                                 <WashiTape color="bg-yellow-100/20" className="bottom-4 right-8 rotate-[15deg] w-24 h-6" />
                                 
                                 <div className="absolute top-4 left-6 rotate-[-15deg] z-20">
                                    <Sticker className="bg-rose-50 border-rose-100">
                                        <Heart className="w-4 h-4 text-primary/60 fill-primary/20" />
                                    </Sticker>
                                 </div>
                                 
                                 <div className="absolute top-1/2 -right-2 rotate-[12deg] z-20">
                                    <Sticker className="bg-yellow-50 border-yellow-100">
                                        <Sparkles className="w-5 h-5 text-yellow-600/40" />
                                    </Sticker>
                                 </div>

                                 <div className="absolute bottom-20 -left-2 rotate-[-8deg] z-20">
                                    <Sticker className="bg-blue-50 border-blue-100">
                                        <Star className="w-4 h-4 text-blue-400/40" />
                                    </Sticker>
                                 </div>

                                 <Sparkles className="absolute top-1/3 left-4 w-6 h-6 text-primary/10 animate-pulse" />
                                 <Heart className="absolute bottom-1/4 right-6 w-5 h-5 text-primary/15" />

                                 <div className="relative z-10 flex flex-col items-center w-full pt-2 [transform:translate3d(0,0,1px)]">
                                    <h2 className="font-headline text-5xl text-foreground mb-1 drop-shadow-sm">Love Coupons</h2>
                                    <p className="font-body text-[10px] tracking-[0.2em] text-primary/60 mb-4 uppercase">Scratch to reveal a date! ✨</p>
                                    
                                    <div className="grid grid-cols-2 gap-x-4 gap-y-3 w-full max-w-md px-4 mt-1">
                                        {dateIdeas.map((idea) => (
                                            <ScratchCard 
                                                key={idea.id}
                                                idea={idea}
                                                revealedIds={revealedIds}
                                                toggleReveal={toggleReveal}
                                            />
                                        ))}
                                    </div>
                                    <div className="mt-6 relative flex gap-4">
                                        <Sticker className="bg-pink-50 -rotate-6">
                                            <Heart className="w-5 h-5 text-primary fill-primary/30" />
                                        </Sticker>
                                        <Sticker className="bg-yellow-50 rotate-6">
                                            <Sparkles className="w-5 h-5 text-yellow-500/50" />
                                        </Sticker>
                                        <Sticker className="bg-blue-50 rotate-12 scale-90">
                                            <Star className="w-4 h-4 text-blue-500/40" />
                                        </Sticker>
                                    </div>
                                 </div>
                                 <Flower className="absolute -bottom-10 -left-10 w-40 h-40 text-primary/5 rotate-12" />
                                 <WashiTape color="bg-primary/10" className="top-8 right-8 rotate-12 w-20" />
                            </div>
                        </div>
                        {/* Back: Greeting */}
                        <div 
                          className="absolute inset-0 w-full h-full [backface-visibility:hidden] [-webkit-backface-visibility:hidden] [transform:rotateY(180deg)] bg-card rounded-2xl shadow-xl p-8 border border-primary/20 flex flex-col items-center justify-center text-center text-primary overflow-hidden cursor-pointer"
                          onClick={(e) => {
                                e.stopPropagation();
                                setIsFourthFlipped(false);
                          }}
                        >
                            <div className="absolute inset-0 opacity-80 bg-[radial-gradient(circle_at_15%_20%,rgba(255,235,235,0.6),transparent_45%),radial-gradient(circle_at_85%_30%,rgba(255,255,255,0.7),transparent_40%),radial-gradient(circle_at_50%_85%,rgba(255,255,255,0.8),transparent_50%)]" />
                            <div className="absolute inset-8 rounded-2xl border border-dashed border-primary/15 pointer-events-none" />
                            <WashiTape color="bg-rose-100/60" className="top-6 left-12 -rotate-12 w-20 h-6" />
                            <WashiTape color="bg-blue-100/40" className="bottom-8 right-12 rotate-12 w-16 h-5" />
                            <div className="absolute left-8 top-20 flex flex-col items-center gap-3 text-primary/40">
                                <Sticker className="bg-white/80 border-primary/10 shadow-sm">
                                    <Heart className="w-4 h-4 text-primary/60 fill-primary/25" />
                                </Sticker>
                                <div className="w-10 h-10 rounded-full border border-dashed border-primary/20 flex items-center justify-center bg-white/70">
                                    <Sparkles className="w-4 h-4 text-yellow-500/50" />
                                </div>
                            </div>
                            <div className="absolute right-8 bottom-24 flex flex-col items-center gap-3 text-primary/40">
                                <Sticker className="bg-yellow-50 border-yellow-100">
                                    <Star className="w-4 h-4 text-yellow-500/60" />
                                </Sticker>
                            </div>
                            <CornerPetals className="-top-10 -left-10 text-primary/10" />
                            <CornerPetals className="-bottom-10 -right-10 rotate-180 text-primary/10" />
                            <div className="relative z-10 flex flex-col items-center gap-6">
                                <h2 className="font-headline text-5xl text-foreground">One last thing...</h2>
                                <div className="p-6 border-2 border-dashed border-primary/20 rounded-2xl bg-white/40 backdrop-blur-sm shadow-sm max-w-[280px]">
                                    <p className="font-body text-base italic leading-relaxed text-primary/80">
                                        I saved the most special part for the end. Turn the page to read my letter.
                                    </p>
                                </div>
                                <div className="animate-bounce">
                                    <Heart className="w-10 h-10 text-primary fill-primary/40" />
                                </div>
                            </div>
                        </div>
                    </div>

                    {/* Stage 3 Sheet: Photobooth */}
                    <div className={cn(
                        "absolute inset-0 w-full h-full transition-transform duration-1000 ease-in-out [transform-style:preserve-3d] origin-left will-change-transform",
                        isThirdFlipped ? "z-[35] [transform:rotateY(-180deg)]" : "z-[30] [transform:rotateY(0deg)]"
                    )}>
                        {/* Front: Photobooth */}
                        <div 
                          className="absolute inset-0 w-full h-full [backface-visibility:hidden] [-webkit-backface-visibility:hidden] bg-card rounded-2xl shadow-xl p-8 border border-primary/20 flex flex-col items-center justify-center text-center text-primary overflow-hidden cursor-pointer [transform-style:preserve-3d]"
                          onClick={() => setIsThirdFlipped(true)}
                        >
                            <div className="absolute right-0 top-0 w-full h-full bg-card p-8 flex flex-col items-center justify-start gap-4 [transform-style:preserve-3d]">
                                <Sparkles className="absolute top-6 left-6 w-8 h-8 text-primary/20 animate-pulse pointer-events-none" />
                                <Star className="absolute bottom-32 right-8 w-6 h-6 text-primary/15 rotate-12 pointer-events-none" />
                                <Sticker className="absolute top-4 right-12 rotate-[-8deg] bg-pink-50 border-pink-100">
                                    <Heart className="w-5 h-5 text-primary fill-primary/40" />
                                </Sticker>
                                <Sticker className="absolute bottom-24 left-4 rotate-[15deg] bg-yellow-50 border-yellow-100">
                                    <Sparkles className="w-4 h-4 text-yellow-600/40" />
                                </Sticker>
                                <WashiTape color="bg-primary/10" className="top-1/2 -left-6 rotate-90 w-16" />
                                <WashiTape color="bg-pink-200/20" className="bottom-12 -right-6 rotate-90 w-14" />
                                <Flower className="absolute top-1/2 right-4 w-6 h-6 text-primary/10 animate-bounce" />

                                <div className="relative z-10 w-full flex flex-col items-center [transform:translate3d(0,0,1px)]">
                                    <h2 className="font-headline text-6xl text-foreground mt-4 mb-2 drop-shadow-sm">Photobooth</h2>
                                    <p className="font-body text-xs tracking-widest text-primary/60 mb-6 uppercase">Smile, baby! 📸</p>
                                    
                                    <div className="relative w-full max-w-[280px] aspect-video rounded-xl overflow-hidden border-4 border-white shadow-2xl bg-slate-900 group [transform:translate3d(0,0,2px)]">
                                        <video 
                                            ref={videoRef} 
                                            className={cn("w-full h-full object-cover scale-x-[-1]", (isCameraManualOff || !stream) && "hidden")} 
                                            autoPlay 
                                            muted 
                                            playsInline
                                        />
                                        <canvas ref={canvasRef} className="hidden" />
                                        <div className="absolute top-2 left-2 z-[70] opacity-0 group-hover:opacity-100 transition-opacity">
                                            <Button 
                                                size="icon" 
                                                variant="ghost" 
                                                className="w-8 h-8 rounded-full bg-black/40 hover:bg-black/60 text-white border-none"
                                                onClick={(e) => { e.stopPropagation(); toggleCamera(); }}
                                            >
                                                {isCameraManualOff ? <Camera className="w-4 h-4" /> : <CameraOff className="w-4 h-4" />}
                                            </Button>
                                        </div>
                                        {(isCameraManualOff || !stream) && (
                                            <div className="absolute inset-0 flex flex-col items-center justify-center p-4 bg-slate-800/90 backdrop-blur-sm gap-4">
                                                <CameraOff className="w-12 h-12 text-white/40" />
                                                <p className="text-white/60 text-[10px] font-body uppercase tracking-widest">Camera is off</p>
                                            </div>
                                        )}
                                        {!hasCameraPermission && !isCameraManualOff && (
                                            <div className="absolute inset-0 flex items-center justify-center p-4 bg-slate-900/80 backdrop-blur-sm">
                                                <Alert variant="destructive" className="bg-transparent border-none">
                                                    <AlertTitle className="text-white text-xs">Camera Access Required</AlertTitle>
                                                    <AlertDescription className="text-white/70 text-[10px]">
                                                        Please allow camera access to take snaps.
                                                    </AlertDescription>
                                                </Alert>
                                            </div>
                                        )}
                                        {stream && !isCameraManualOff && (
                                            <div className="absolute top-2 right-2 flex gap-1">
                                                <div className="w-2 h-2 rounded-full bg-red-500 animate-pulse" />
                                                <span className="text-[10px] text-white font-mono">REC</span>
                                            </div>
                                        )}
                                    </div>

                                    <div className="relative flex gap-4 mt-6">
                                        <div className="relative">
                                            <Button 
                                                size="icon" 
                                                variant="outline" 
                                                className="w-16 h-16 rounded-full border-4 border-primary/10 hover:scale-110 active:scale-95 transition-all bg-white shadow-xl relative group"
                                                onClick={(e) => { e.stopPropagation(); handleSnap(); }}
                                                disabled={!stream || isCameraManualOff}
                                            >
                                                <div className="absolute inset-0 rounded-full bg-primary/5 animate-ping group-hover:animate-none opacity-50" />
                                                <Camera className="w-8 h-8 text-primary group-hover:rotate-12 transition-transform" />
                                            </Button>
                                            <Sparkles className="absolute -top-3 -right-3 w-6 h-6 text-yellow-400 animate-pulse pointer-events-none" />
                                        </div>
                                    </div>

                                    <div className="flex gap-2 items-start justify-center w-full min-h-[140px] relative pb-12 mt-6">
                                        {snaps.length === 0 ? (
                                            <div className="w-32 h-36 border-2 border-dashed border-primary/10 rounded-xl flex flex-col items-center justify-center text-primary/30 italic text-[10px] gap-2">
                                                <ImageIcon className="w-6 h-6 opacity-20" />
                                                <span>No snaps yet...</span>
                                            </div>
                                        ) : (
                                            snaps.map((snap, i) => (
                                                <div 
                                                    key={i} 
                                                    className="snap-item relative w-24 h-36 p-1 bg-white shadow-2xl border border-primary/5 rounded-sm rotate-[4deg] odd:rotate-[-5deg] transition-all hover:rotate-0 hover:z-50 hover:scale-110 group/snap cursor-pointer"
                                                    style={{ animationDelay: `${i * 0.15}s` }}
                                                    onClick={(e) => { e.stopPropagation(); setSelectedSnap(snap); }}
                                                >
                                                    <Button 
                                                        variant="destructive" 
                                                        size="icon" 
                                                        className="absolute -top-2 -right-2 w-5 h-5 rounded-full opacity-0 group-hover/snap:opacity-100 transition-opacity z-[60] shadow-sm"
                                                        onClick={(e) => { e.stopPropagation(); handleDeleteSnap(i); }}
                                                    >
                                                        <X className="w-3 h-3" />
                                                    </Button>
                                                    <div className="absolute top-0 left-1/2 -translate-x-1/2 -translate-y-1/2 z-20">
                                                        <WashiTape color="bg-primary/40" className="w-8 h-3 rotate-0" />
                                                    </div>
                                                    <div className="relative w-full h-[80%] overflow-hidden rounded-xs bg-slate-100">
                                                        <img src={snap} alt="Snap" className="w-full h-full object-cover animate-in fade-in zoom-in duration-700" />
                                                        <div className="absolute inset-0 bg-white/40 animate-out fade-out duration-[1500ms] pointer-events-none" />
                                                    </div>
                                                    <div className="h-[20%] flex items-center justify-center">
                                                        <Heart className="w-3 h-3 text-primary/40 fill-primary/10" />
                                                    </div>
                                                </div>
                                            ))
                                        )}
                                    </div>
                                </div>
                            </div>
                        </div>
                        {/* Back: Greeting */}
                        <div 
                            className="absolute inset-0 w-full h-full [backface-visibility:hidden] [-webkit-backface-visibility:hidden] [transform:rotateY(180deg)] bg-card rounded-2xl shadow-xl p-8 border border-primary/20 flex flex-col items-center justify-center text-center text-primary overflow-hidden cursor-pointer"
                            onClick={(e) => {
                                e.stopPropagation();
                                setIsThirdFlipped(false);
                            }}
                        >
                            <WashiTape color="bg-rose-100/50" className="top-6 left-10 -rotate-12 w-16 h-5" />
                            <WashiTape color="bg-yellow-100/40" className="bottom-8 right-10 rotate-12 w-14 h-5" />
                            <Sparkles className="absolute top-10 right-12 w-6 h-6 text-yellow-500/30" />
                            <Heart className="absolute bottom-10 left-12 w-6 h-6 text-primary/20 fill-primary/10" />
                            <CornerPetals className="-top-10 -left-10" />
                            <div className="relative z-10 flex flex-col items-center gap-6">
                                <h2 className="font-headline text-5xl text-foreground">But wait, there's more...</h2>
                                <div className="p-6 border-2 border-dashed border-primary/20 rounded-2xl bg-white/40 backdrop-blur-sm shadow-sm max-w-[280px]">
                                    <p className="font-body text-base italic leading-relaxed text-primary/80">
                                        I prepared some special coupons for our next dates. Check them out on the next page!
                                    </p>
                                </div>
                                <div className="animate-bounce">
                                    <Heart className="w-10 h-10 text-primary fill-primary/40" />
                                </div>
                            </div>
                        </div>
                    </div>

                    {/* Stage 2 Sheet: Question / Memories */}
                    <div className={cn(
                        "absolute inset-0 w-full h-full transition-transform duration-1000 ease-in-out [transform-style:preserve-3d] origin-left will-change-transform",
                        isSecondFlipped ? "z-[25] [transform:rotateY(-180deg)]" : "z-[40] [transform:rotateY(0deg)]"
                    )}>
                        {/* Front: Question */}
                        <div 
                          className="absolute inset-0 w-full h-full bg-card rounded-2xl shadow-xl p-8 border border-primary/20 flex flex-col items-center justify-center text-center text-primary overflow-hidden cursor-pointer [backface-visibility:hidden] [-webkit-backface-visibility:hidden] [transform-style:preserve-3d]"
                          onClick={() => setIsSecondFlipped(true)}
                        >
                            <Flower2 className="absolute -bottom-10 -right-6 w-40 h-40 text-primary/5 rotate-[-15deg]"/>
                            <Sparkles className="absolute top-12 right-12 w-8 h-8 text-primary/15 animate-pulse" />
                            <Star className="absolute bottom-24 left-8 w-6 h-6 text-primary/10 rotate-12" />
                            <WashiTape color="bg-pink-300/30" className="top-4 right-4 rotate-[-10deg] w-16 h-6" />
                            <WashiTape color="bg-primary/10" className="bottom-4 left-4 rotate-[15deg] w-20 h-5" />
                            <div className="relative z-10 flex flex-col items-center w-full [transform-style:preserve-3d]">
                                <div 
                                    className="relative w-48 h-48 md:w-56 md:h-56 p-2 bg-white shadow-lg transition-all hover:scale-105 group rounded-lg border-2 border-primary/10 rotate-[2deg]"
                                    style={{ 
                                      transform: 'translate3d(0,0,10px)', 
                                      WebkitTransform: 'translate3d(0,0,10px)',
                                      backfaceVisibility: 'hidden', 
                                      transformStyle: 'preserve-3d',
                                      WebkitBackfaceVisibility: 'hidden',
                                      WebkitTransformStyle: 'preserve-3d',
                                      willChange: 'transform'
                                    }}
                                >
                                    <WashiTape color="bg-primary/30" className="-top-3 -left-3 rotate-[-45deg] w-10 h-6 z-20" />
                                    <WashiTape color="bg-primary/30" className="-bottom-3 -right-3 rotate-[-45deg] w-10 h-6 z-20" />
                                    <div 
                                      className="relative w-full h-full rounded-md overflow-hidden border-4 border-white shadow-inner"
                                      style={{ 
                                        transform: 'translate3d(0,0,1px)',
                                        WebkitTransform: 'translate3d(0,0,1px)',
                                        backfaceVisibility: 'hidden',
                                        WebkitBackfaceVisibility: 'hidden',
                                        transformStyle: 'preserve-3d',
                                        WebkitTransformStyle: 'preserve-3d'
                                      }}
                                    >
                                        <img
                                          src={imagePreview || placeholderImage?.imageUrl || ''}
                                          alt={imagePreview ? "Valentine's photo" : placeholderImage?.description || ''}
                                          className="absolute inset-0 w-full h-full object-cover"
                                          style={{ 
                                            transform: 'translate3d(0,0,1px)',
                                            WebkitTransform: 'translate3d(0,0,1px)',
                                            WebkitBackfaceVisibility: 'hidden',
                                            backfaceVisibility: 'hidden',
                                            willChange: 'transform'
                                          }}
                                        />
                                    </div>
                                </div>
                                <div className="mt-8" style={{ transform: 'translate3d(0,0,10px)' }}>
                                    <Dialog open={isQuestionDialogOpen} onOpenChange={setIsQuestionDialogOpen}>
                                    <DialogTrigger asChild>
                                    <Button variant="ghost" className="text-primary hover:bg-primary/10 hover:text-primary animate-pulse relative" onClick={(e) => e.stopPropagation()}>
                                        <Heart className="mr-2 h-4 w-4" /> A question for you...
                                        <Sparkles className="absolute -top-4 -right-4 w-6 h-6 text-primary/20" />
                                    </Button>
                                    </DialogTrigger>
                                    <DialogContent 
                                        className="sm:max-w-lg bg-card border-primary/20 overflow-hidden"
                                        onPointerDown={(e) => e.stopPropagation()} 
                                        onClick={(e) => e.stopPropagation()} 
                                    >
                                        <CornerPetals className="-top-10 -left-10" />
                                        <CornerPetals className="-bottom-10 -right-10 rotate-180" />
                                        <div className="relative z-10 flex flex-col items-center justify-center text-center gap-6 py-12" onClick={(e) => e.stopPropagation()}>
                                            <DialogHeader>
                                                <DialogTitle className="font-headline text-4xl text-primary">Will you be my Valentine?</DialogTitle>
                                            </DialogHeader>
                                            <div className="relative h-32 w-full">
                                                <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2" style={{ zIndex: 10 }}>
                                                    <Button
                                                        onClick={handleYes}
                                                        style={{ transform: `scale(${yesButtonSize})` }}
                                                        className="transition-transform duration-300 ease-in-out"
                                                    >
                                                        Of course!
                                                    </Button>
                                                </div>
                                                <Button
                                                    variant="secondary"
                                                    onClick={(e) => { e.stopPropagation(); handleNoClick(); }}
                                                    onMouseEnter={() => {
                                                        if (noCount >= noMessages.length - 1) {
                                                            handleNoEvade();
                                                        }
                                                    }}
                                                    className="transition-all duration-300 absolute"
                                                    style={isFleeing 
                                                        ? { position: 'absolute', top: noPosition.top, left: noPosition.left, transform: 'translate(-50%, -50%)', zIndex: 20 } 
                                                        : { position: 'absolute', top: '50%', left: '75%', transform: 'translate(-50%, -50%)', zIndex: 20 }
                                                    }
                                                >
                                                    {noMessages[noCount]}
                                                </Button>
                                            </div>
                                        </div>
                                    </DialogContent>
                                </Dialog>
                                </div>
                            </div>
                        </div>

                        {/* Back: Memories / Message */}
                        <div 
                            className="absolute inset-0 w-full h-full [backface-visibility:hidden] [-webkit-backface-visibility:hidden] [transform:rotateY(180deg)] bg-card rounded-2xl shadow-xl p-8 border border-primary/20 flex flex-col items-center justify-start text-center text-primary overflow-hidden cursor-pointer"
                            onClick={(e) => {
                                e.stopPropagation();
                                setIsSecondFlipped(false);
                            }}
                        >
                             <div className="relative z-10 flex flex-col items-center w-full px-4 pt-12">
                                <h2 className="font-headline text-6xl text-foreground mb-8 drop-shadow-sm">Our Memories</h2>
                                <div className="w-24 h-1 bg-primary/20 rounded-full mb-10" />
                                <div className="relative p-8 border-2 border-dashed border-primary/20 rounded-2xl bg-white/40 backdrop-blur-sm w-full max-w-[320px] shadow-sm group hover:scale-[1.02] transition-transform">
                                    <div className="space-y-6 font-body text-base md:text-lg text-primary/80 leading-relaxed italic text-center">
                                        <p>You said you love doing life with me.</p>
                                        <p>I learned how to love it more.</p>
                                        <p>With you, life became something I wanted to keep.</p>
                                    </div>
                                    <Sticker className="absolute -top-6 -right-6 rotate-12 bg-pink-100 shadow-md">
                                        <Heart className="w-6 h-6 text-primary fill-primary" />
                                    </Sticker>
                                    <WashiTape color="bg-yellow-200/40" className="-bottom-3 -left-4 rotate-[-5deg] w-16" />
                                </div>
                                <div className="mt-12 flex gap-6">
                                    <Sticker className="hover:rotate-[-10deg] transition-transform">
                                        <Flower className="w-5 h-5 text-primary/40" />
                                    </Sticker>
                                    <Sticker className="hover:rotate-[10deg] transition-transform bg-yellow-50">
                                        <Star className="w-5 h-5 text-yellow-500/50" />
                                    </Sticker>
                                    <Sticker className="hover:scale-110 transition-transform bg-pink-50">
                                        <Sparkles className="w-5 h-5 text-primary/30" />
                                    </Sticker>
                                </div>
                             </div>
                             <Flower className="absolute -bottom-10 -right-10 w-48 h-48 text-primary/5 rotate-12" />
                             <WashiTape color="bg-primary/15" className="top-12 left-8 rotate-[-15deg] w-24" />
                             <WashiTape color="bg-pink-100/50" className="bottom-12 right-6 rotate-[10deg] w-20 h-6" />
                        </div>
                    </div>

                    {/* Stage 1 Sheet: Cover */}
                    <div className={cn(
                        "absolute inset-0 w-full h-full transition-transform duration-1000 ease-in-out [transform-style:preserve-3d] origin-left will-change-transform",
                        isCardFlipped ? "z-[15] [transform:rotateY(-180deg)]" : "z-[50] [transform:rotateY(0deg)]"
                    )}>
                        {/* Front: Cover Title */}
                        <div 
                          className="absolute inset-0 w-full h-full [backface-visibility:hidden] [-webkit-backface-visibility:hidden] bg-card rounded-2xl shadow-xl p-8 border border-primary/20 flex flex-col items-center justify-center text-center text-primary overflow-hidden cursor-pointer"
                          onClick={() => setIsCardFlipped(true)}
                        >
                            <WashiTape className="-top-1 right-12 rotate-[15deg] bg-primary/30 w-16" />
                            <WashiTape className="top-12 -left-4 rotate-[-35deg] bg-pink-100/50 w-24 h-6" />
                            <WashiTape className="bottom-4 right-4 rotate-[-10deg] bg-primary/10 w-20" />
                            <WashiTape className="top-1/4 -right-6 rotate-[75deg] bg-pink-200/40 w-12 h-4" />
                            <WashiTape className="bottom-12 -left-3 rotate-[15deg] bg-primary/5 w-16 h-5" />
                            <Sparkles className="absolute top-12 left-12 w-10 h-10 text-primary/20 animate-pulse pointer-events-none" />
                            <Sparkles className="absolute bottom-20 right-16 w-8 h-8 text-primary/15 animate-pulse pointer-events-none" />
                            <Sparkles className="absolute top-1/2 right-8 w-6 h-6 text-primary/10 pointer-events-none" />
                            <Sticker className="absolute top-10 right-24 rotate-[12deg]">
                                <Heart className="w-6 h-6 text-primary fill-primary" />
                            </Sticker>
                            <Sticker className="absolute bottom-16 left-12 -rotate-[15deg] bg-pink-50">
                                <Star className="w-5 h-5 text-primary/40 fill-primary/10" />
                            </Sticker>
                            <Sticker className="absolute top-32 left-8 rotate-[5deg] bg-yellow-50/50 border-yellow-100">
                                <Flower className="w-4 h-4 text-yellow-500/30" />
                            </Sticker>
                            <Button 
                              variant="ghost" 
                              size="icon" 
                              className="absolute top-4 left-4 text-primary/50 hover:text-primary hover:bg-primary/10 z-30" 
                              onClick={(e) => { 
                                e.stopPropagation(); 
                                setIsEnvelopeOpen(false); 
                              }}
                            >
                                <ArrowLeft className="h-5 w-5" />
                            </Button>
                            <div className="relative z-10 space-y-4">
                                <h1 className="font-headline text-5xl md:text-6xl my-6 text-foreground leading-relaxed drop-shadow-sm">
                                  Happy Valentine's Day, Baby!
                                </h1>
                            </div>
                        </div>
                        {/* Back: Hello Greeting */}
                        <div 
                            className="absolute inset-0 w-full h-full [backface-visibility:hidden] [-webkit-backface-visibility:hidden] [transform:rotateY(180deg)] bg-card rounded-2xl shadow-xl p-8 border border-primary/20 flex flex-col items-center justify-center text-center text-primary overflow-hidden cursor-pointer"
                            onClick={(e) => {
                              e.stopPropagation();
                              if (!isSecondFlipped) {
                                setIsCardFlipped(false);
                              }
                            }}
                        >
                             <h2 className="font-headline text-5xl md:text-6xl text-foreground z-10 leading-relaxed">Hello my valentine</h2>
                             <CornerPetals className="-top-4 -right-4 rotate-[-30deg] opacity-60" />
                             <Flower className="absolute -bottom-8 -left-4 w-32 h-32 text-primary/10 rotate-[45deg]"/>
                             <Sticker className="absolute bottom-16 right-12 -rotate-[8deg] bg-pink-50 border-pink-100 shadow-sm">
                                <Heart className="w-8 h-8 text-primary/40 fill-primary/10" />
                             </Sticker>
                             <WashiTape className="top-8 left-12 rotate-[-5deg] bg-primary/15 w-24 h-6" />
                             <WashiTape className="bottom-8 right-1/4 rotate-[15deg] bg-pink-200/20 w-16" />
                        </div>
                    </div>
                    </div>
                </div>
           </div>
        </div>
      </main>
    </>
  );
}
