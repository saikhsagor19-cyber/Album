import { ArrowLeft, Share2, Heart, Trash2, Play, Pause, Volume2, SkipForward, SkipBack } from 'lucide-react';
import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Progress } from '@/components/ui/progress';

interface VideoViewerProps {
  video: string;
  id: string;
  onBack: () => void;
  onShare: () => void;
  onDelete: () => void;
  isLiked: boolean;
  onLike: () => void;
  onTogglePlay: () => void;
  isPlaying: boolean;
}

const VideoViewer = ({ video, id, onBack, onShare, onDelete, isLiked, onLike, onTogglePlay, isPlaying }: VideoViewerProps) => {
  const [progress, setProgress] = useState(35);

  return (
    <div className="min-h-screen bg-background flex flex-col">
      {/* Header */}
      <div className="bg-gradient-to-b from-background/95 to-transparent backdrop-blur-sm px-4 py-4 flex items-center justify-between sticky top-0 z-10">
        <button
          onClick={onBack}
          className="p-2 rounded-full bg-card/80 hover:bg-card shadow-md transition-all"
          aria-label="Go back"
        >
          <ArrowLeft className="w-6 h-6" />
        </button>
        <div className="flex gap-2">
          <button
            onClick={onShare}
            className="p-2 rounded-full bg-card/80 hover:bg-card shadow-md transition-all"
            aria-label="Share"
          >
            <Share2 className="w-5 h-5" />
          </button>
          <button
            onClick={onDelete}
            className="p-2 rounded-full bg-card/80 hover:bg-card shadow-md transition-all"
            aria-label="Delete"
          >
            <Trash2 className="w-5 h-5 text-destructive" />
          </button>
        </div>
      </div>

      {/* Video Display */}
      <div className="flex-1 flex items-center justify-center px-4 relative">
        <div className="w-full max-w-lg aspect-video rounded-3xl overflow-hidden shadow-2xl relative gallery-card">
          <img 
            src={video} 
            alt={`Video ${id}`}
            className="w-full h-full object-cover"
          />

          {/* Play button overlay */}
          <button
            onClick={onTogglePlay}
            className="absolute inset-0 flex items-center justify-center bg-background/0 hover:bg-background/10 backdrop-blur-sm transition-all group"
          >
            {isPlaying ? (
              <div className="relative">
                <Pause className="w-16 h-16 text-white drop-shadow-lg opacity-0 group-hover:opacity-100 transition-opacity" />
                <div className="absolute inset-0 bg-primary/30 rounded-full animate-ping" />
              </div>
            ) : (
              <Play className="w-16 h-16 text-white drop-shadow-lg opacity-0 group-hover:opacity-90 transition-opacity" />
            )}
          </button>
          
          {/* Playing indicator */}
          {isPlaying && (
            <div className="absolute top-4 left-4 flex items-center gap-2 px-3 py-2 bg-background/90 backdrop-blur-sm rounded-full shadow-lg">
              <div className="flex gap-1 items-end">
                <div className="w-1 h-3 bg-primary rounded-full animate-pulse"></div>
                <div className="w-1 h-5 bg-primary rounded-full animate-pulse delay-75"></div>
                <div className="w-1 h-4 bg-primary rounded-full animate-pulse delay-150"></div>
              </div>
              <span className="text-xs font-medium">Playing</span>
            </div>
          )}
        </div>
      </div>

      {/* Video Controls */}
      <div className="px-4 pb-8 max-w-md mx-auto w-full">
        <div className="gallery-card p-4 mb-4 space-y-4">
          {/* Progress bar */}
          <div className="space-y-2">
            <Progress value={progress} className="h-2" />
            <div className="flex justify-between text-xs text-muted-foreground font-medium">
              <span>1:23</span>
              <span>3:45</span>
            </div>
          </div>

          {/* Playback controls */}
          <div className="flex items-center justify-center gap-6">
            <Button variant="ghost" size="icon" className="rounded-full">
              <SkipBack className="w-5 h-5" />
            </Button>
            
            <Button
              variant="default"
              size="icon"
              onClick={onTogglePlay}
              className="rounded-full w-14 h-14"
            >
              {isPlaying ? <Pause className="w-6 h-6" /> : <Play className="w-6 h-6 ml-1" />}
            </Button>
            
            <Button variant="ghost" size="icon" className="rounded-full">
              <SkipForward className="w-5 h-5" />
            </Button>
          </div>
        </div>

        {/* Action buttons */}
        <div className="flex gap-3">
          <Button
            onClick={onLike}
            variant={isLiked ? 'default' : 'outline'}
            className="flex-1 rounded-2xl h-12 font-semibold relative overflow-hidden group"
          >
            <Heart className={`w-5 h-5 mr-2 transition-all ${isLiked ? 'fill-current scale-110' : ''}`} />
            {isLiked ? 'Liked' : 'Like'}
            {isLiked && (
              <div className="absolute inset-0 bg-white/20 animate-ping rounded-2xl" />
            )}
          </Button>
          <Button
            variant="outline"
            className="flex-1 rounded-2xl h-12 font-semibold hover:bg-secondary hover:text-secondary-foreground hover:border-secondary transition-all"
            onClick={onShare}
          >
            <Share2 className="w-5 h-5 mr-2" />
            Share
          </Button>
        </div>
      </div>
    </div>
  );
};

export default VideoViewer;
