"use client"

import type React from "react"

import { useState, useRef, useEffect } from "react"
import { Play, Pause, Download, Volume2, VolumeX, ArrowLeft } from "lucide-react"
import type { Song } from "@/types/song.d"
import Link from "next/link"
import { Public } from "@prisma/client/runtime/library"

interface MusicPlayerProps {
  song: Song
}

export default function MusicPlayer({ song }: MusicPlayerProps) {
  const [isPlaying, setIsPlaying] = useState(false)
  const [currentTime, setCurrentTime] = useState(0)
  const [duration, setDuration] = useState(0)
  const [volume, setVolume] = useState(1)
  const [isMuted, setIsMuted] = useState(false)
  const [isLoading, setIsLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)
  const [debugInfo, setDebugInfo] = useState<string>("")

  const audioRef = useRef<HTMLAudioElement>(null)



  const cover = song.coverImage || song.coverUrl || "/placeholder.svg?height=300&width=300"

  useEffect(() => {
    const audio = audioRef.current;


    if (!audio) {
      console.error("❌ Audio element not found");
      return;
    }

    if (!song?.fileUrl) {
      setError("آدرس فایل صوتی موجود نیست");
      setIsLoading(false);
      return;
    }

    console.log("🎵 Starting audio setup for:", song.fileUrl);


    const fullFileUrl = song.fileUrl.startsWith('/')
      ? `${window.location.origin}${song.fileUrl}`
      : song.fileUrl;

    console.log("🔗 Full file URL:", fullFileUrl);


    audio.src = fullFileUrl;


    setIsLoading(true);
    setError(null);
    setDebugInfo("در حال بارگذاری...");


    const handleLoadStart = () => {
      console.log("🔄 Audio load started");
      setDebugInfo("بارگذاری شروع شد");
    };

    const handleLoadedMetadata = () => {
      console.log("✅ Audio metadata loaded, duration:", audio.duration);
      setDuration(audio.duration);
      setDebugInfo("اطلاعات فایل بارگذاری شد");
    };

    const handleCanPlay = () => {
      console.log("🎵 Audio can play now");
      setIsLoading(false);
      setError(null);
      setDebugInfo("آماده پخش");
    };

    const handleCanPlayThrough = () => {
      console.log("✅ Audio can play through without stopping");
      setDebugInfo("فایل کاملاً بارگذاری شد");
    };

    const handleTimeUpdate = () => {
      setCurrentTime(audio.currentTime);
    };

    const handleEnded = () => {
      console.log("⏹️ Audio ended");
      setIsPlaying(false);
      setCurrentTime(0);
    };

    const handleError = (e: Event) => {
      console.error("❌ Audio error occurred:", audio.error);

      let errorMessage = "خطا در بارگذاری فایل صوتی";
      let debugMessage = "خطای نامشخص";

      if (audio.error) {
        switch (audio.error.code) {
          case 1: 
            errorMessage = "بارگذاری فایل لغو شد";
            debugMessage = "MEDIA_ERR_ABORTED";
            break;
          case 2: 
            errorMessage = "خطای شبکه در بارگذاری فایل";
            debugMessage = "MEDIA_ERR_NETWORK";
            break;
          case 3: 
            errorMessage = "خطا در رمزگشایی فایل صوتی";
            debugMessage = "MEDIA_ERR_DECODE";
            break;
          case 4: 
            errorMessage = "فرمت فایل پشتیبانی نمی‌شود";
            debugMessage = "MEDIA_ERR_SRC_NOT_SUPPORTED";
            break;
          default:
            errorMessage = `خطای صوتی (کد: ${audio.error.code})`;
            debugMessage = `Error code: ${audio.error.code}`;
        }
      } else {
        errorMessage = "فایل صوتی در دسترس نیست";
        debugMessage = "No audio error object available";
      }

      setError(errorMessage);
      setDebugInfo(debugMessage);
      setIsLoading(false);
    };

    const handleWaiting = () => {
      console.log("⏳ Audio waiting for data");
      setDebugInfo("در انتظار داده...");
    };

    const handlePlaying = () => {
      console.log("▶️ Audio started playing");
      setDebugInfo("در حال پخش");
    };

 
    const events = [
      ['loadstart', handleLoadStart],
      ['loadedmetadata', handleLoadedMetadata],
      ['canplay', handleCanPlay],
      ['canplaythrough', handleCanPlayThrough],
      ['timeupdate', handleTimeUpdate],
      ['ended', handleEnded],
      ['error', handleError],
      ['waiting', handleWaiting],
      ['playing', handlePlaying],
    ] as const;

    events.forEach(([event, handler]) => {
      audio.addEventListener(event, handler);
    });


    return () => {
      console.log("🧹 Cleaning up audio event listeners");

      events.forEach(([event, handler]) => {
        audio.removeEventListener(event, handler);
      });


      audio.pause();
      audio.src = '';

      console.log("✅ Audio cleanup completed");
    };
  }, [song.fileUrl]); 
  const togglePlayPause = async () => {
    const audio = audioRef.current
    if (!audio || error) return

    try {
      if (isPlaying) {
        audio.pause()
        setIsPlaying(false)
      } else {
        await audio.play()
        setIsPlaying(true)
      }
    } catch (error) {
      console.error("Error playing audio:", error)
      setError("خطا در پخش فایل صوتی")
    }
  }

  const handleSeek = (e: React.ChangeEvent<HTMLInputElement>) => {
    const audio = audioRef.current
    if (!audio || error) return

    const newTime = (Number.parseFloat(e.target.value) / 100) * duration
    audio.currentTime = newTime
    setCurrentTime(newTime)
  }

  const toggleMute = () => {
    const audio = audioRef.current
    if (!audio) return

    if (isMuted) {
      audio.volume = volume
      setIsMuted(false)
    } else {
      audio.volume = 0
      setIsMuted(true)
    }
  }

  const handleDownload = () => {
    if (!song.fileUrl) {
      setError("آدرس فایل برای دانلود موجود نیست")
      return
    }

    const link = document.createElement("a")
    link.href = song.fileUrl
    link.download = `${song.artist} - ${song.title}.mp3`
    document.body.appendChild(link)
    link.click()
    document.body.removeChild(link)
  }

  const formatTime = (time: number) => {
    if (isNaN(time)) return "0:00"

    const minutes = Math.floor(time / 60)
    const seconds = Math.floor(time % 60)
    return `${minutes}:${seconds.toString().padStart(2, "0")}`
  }

  const progressPercentage = duration > 0 ? (currentTime / duration) * 100 : 0

  return (
    <div className="min-h-screen bg-gradient-to-b from-slate-900 via-slate-800 to-black flex items-center justify-center p-4">
      <div className="bg-black/70 backdrop-blur-md border border-slate-700 rounded-xl w-full max-w-md relative shadow-2xl">
        {/* دکمه بازگشت */}
        <div className="absolute top-4 left-4 z-10">
          <Link href="/">
            <button className="p-2 text-white hover:bg-white/20 rounded-full transition-colors">
              <ArrowLeft className="h-5 w-5" />
            </button>
          </Link>
        </div>

        <div className="p-8">
          {/* تصویر کاور آلبوم */}
          <div className="mb-6 flex justify-center">
            <div className="relative">
              <img
                src={cover || "/placeholder.svg"}
                alt={song.title}
                className="w-64 h-64 object-cover rounded-lg shadow-2xl"
                onError={(e) => {
                  const target = e.target as HTMLImageElement
                  target.src = "/placeholder.svg?height=300&width=300"
                }}
              />
              {isLoading && !error && (
                <div className="absolute inset-0 bg-black/50 rounded-lg flex items-center justify-center">
                  <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-white"></div>
                </div>
              )}
            </div>
          </div>

          {/* اطلاعات آهنگ */}
          <div className="text-center mb-6">
            <h1 className="text-2xl font-bold text-white mb-2">{song.title}</h1>
            <p className="text-slate-300 text-lg">{song.artist}</p>
          </div>

          {/* نمایش خطا */}
          {error && (
            <div className="mb-4 p-3 bg-red-500/20 border border-red-500/30 rounded-lg">
              <p className="text-red-400 text-sm text-center">{error}</p>
              <p className="text-red-300 text-xs text-center mt-1">آدرس فایل: {song.fileUrl || "موجود نیست"}</p>
              {debugInfo && <p className="text-yellow-300 text-xs text-center mt-1">Debug: {debugInfo}</p>}
            </div>
          )}

          {/* نوار پیشرفت و کنترل‌های پخش */}
          <div className="mb-6">
            <div className="flex items-center gap-4 mb-2">
              <button
                onClick={toggleMute}
                disabled={!!error}
                className="p-2 text-white hover:bg-white/20 rounded-full transition-colors flex-shrink-0 disabled:opacity-50"
              >
                {isMuted ? <VolumeX className="h-4 w-4" /> : <Volume2 className="h-4 w-4" />}
              </button>

              
              <div className="flex-1 direction-ltr">
                <input
                  type="range"
                  min="0"
                  max="100"
                  value={progressPercentage}
                  onChange={handleSeek}
                  disabled={isLoading || !!error}
                  className="w-full h-2 bg-slate-600 rounded-lg appearance-none cursor-pointer slider disabled:opacity-50 [direction:ltr]"
                />
              </div>

              <button
                onClick={togglePlayPause}
                disabled={isLoading || !!error}
                className="h-10 w-10 bg-white text-black hover:bg-slate-200 rounded-full flex items-center justify-center transition-colors disabled:opacity-50 flex-shrink-0"
              >
                {isLoading ? (
                  <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-black"></div>
                ) : isPlaying ? (
                  <Pause className="h-5 w-5" />
                ) : (
                  <Play className="h-5 w-5 ml-0.5" />
                )}
              </button>
            </div>

            <div className="flex justify-between text-sm text-slate-400">
              <span>{formatTime(currentTime)}</span>
              <span>{formatTime(duration)}</span>
            </div>
          </div>

          {/* دکمه دانلود */}
          <button
            onClick={handleDownload}
            disabled={isLoading || !!error}
            className="w-full bg-green-600 hover:bg-green-700 text-white py-3 px-4 rounded-lg font-medium transition-colors disabled:opacity-50 flex items-center justify-center gap-2"
          >
            <Download className="h-4 w-4" />
            دانلود آهنگ
          </button>

          {/* المان صوتی */}
          <audio
            ref={audioRef}
            preload="metadata"
          />
        </div>
      </div>

      <style jsx>{`
        .slider::-webkit-slider-thumb {
          appearance: none;
          height: 16px;
          width: 16px;
          border-radius: 50%;
          background: #ffffff;
          cursor: pointer;
          border: 2px solid #000;
        }

        .slider::-moz-range-thumb {
          height: 16px;
          width: 16px;
          border-radius: 50%;
          background: #ffffff;
          cursor: pointer;
          border: 2px solid #000;
        }

        .slider::-webkit-slider-track {
          height: 8px;
          border-radius: 4px;
          background: linear-gradient(to right, #ffffff 0%, #ffffff ${progressPercentage}%, #475569 ${progressPercentage}%, #475569 100%);
        }
      `}</style>
    </div>
  )
}

