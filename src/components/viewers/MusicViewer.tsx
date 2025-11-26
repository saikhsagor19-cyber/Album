import { ArrowLeft, Share2, Heart, Trash2, Play, Pause, Volume2, Shuffle, Repeat, Music2 } from 'lucide-react';
import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Progress } from '@/components/ui/progress';
import { Slider } from '@/components/ui/slider';

interface MusicViewerProps {
  albumArt: string;
  id: string;
  onBack: () => void;
  onShare: () => void;
  onDelete: () => void;
  isLiked: boolean;
  onLike: () => void;
  onTogglePlay: () => void;
  isPlaying: boolean;
}

const MusicViewer = ({ albumArt, id, onBack, onShare, onDelete, isLiked, onLike, onTogglePlay, isPlaying }: MusicViewerProps) => {
  const [progress, setProgress] = useState(35);
  const [volume, setVolume] = useState([75]);

  return (
    <div className="min-h-screen bg-gradient-to-br from-primary/5 via-background to-secondary/5 flex flex-col">
      {/* Header */}
      <div className="px-4 py-4 flex items-center justify-between">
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

      {/* Album Art & Info */}
      <div className="flex-1 flex flex-col items-center justify-center px-4 py-8">
        <div className="relative mb-8">
          {/* Glow effect */}
          <div className="absolute inset-0 bg-primary/20 rounded-full blur-3xl scale-110" />
          
          {/* Album art */}
          <div className="relative w-72 h-72 rounded-3xl overflow-hidden shadow-2xl gallery-card">
            <img 
              src={albumArt} 
              alt={`Album art ${id}`}
              className="w-full h-full object-cover"
            />
            
            {/* Vinyl record overlay effect */}
            <div className="absolute inset-0 bg-gradient-to-tr from-transparent via-white/5 to-transparent" />
          </div>

          {/* Playing animation */}
          {isPlaying && (
            <div className="absolute -top-2 -right-2 p-3 bg-primary rounded-full shadow-lg animate-pulse">
              <Music2 className="w-5 h-5 text-primary-foreground" />
            </div>
          )}
        </div>

        {/* Song Info */}
        <div className="text-center mb-8 max-w-sm">
          <h1 className="text-2xl font-bold mb-2">Song Title</h1>
          <p className="text-muted-foreground">Artist Name • Album Name</p>
        </div>

        {/* Progress */}
        <div className="w-full max-w-md mb-6 space-y-2">
          <Progress value={progress} className="h-2" />
          <div className="flex justify-between text-xs text-muted-foreground font-medium px-1">
            <span>1:23</span>
            <span>3:45</span>
          </div>
        </div>

        {/* Main Controls */}
        <div className="flex items-center justify-center gap-8 mb-8">
          <Button variant="ghost" size="icon" className="rounded-full">
            <Shuffle className="w-5 h-5" />
          </Button>
          
          <Button
            variant="default"
            size="icon"
            onClick={onTogglePlay}
            className="rounded-full w-16 h-16 shadow-lg"
          >
            {isPlaying ? <Pause className="w-7 h-7" /> : <Play className="w-7 h-7 ml-1" />}
          </Button>
          
          <Button variant="ghost" size="icon" className="rounded-full">
            <Repeat className="w-5 h-5" />
          </Button>
        </div>

        {/* Volume Control */}
        <div className="w-full max-w-xs flex items-center gap-3 px-4">
          <Volume2 className="w-5 h-5 text-muted-foreground" />
          <Slider
            value={volume}
            onValueChange={setVolume}
            max={100}
            step={1}
            className="flex-1"
          />
          <span className="text-sm text-muted-foreground font-medium w-8">{volume}%</span>
        </div>
      </div>

      {/* Action buttons */}
      <div className="px-4 pb-8 max-w-md mx-auto w-full">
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

export default MusicViewer;
