import { ArrowLeft, Share2, Heart, Trash2, ZoomIn, ZoomOut, RotateCw } from 'lucide-react';
import { useState } from 'react';
import { Button } from '@/components/ui/button';

interface PhotoViewerProps {
  photo: string;
  id: string;
  onBack: () => void;
  onShare: () => void;
  onDelete: () => void;
  isLiked: boolean;
  onLike: () => void;
}

const PhotoViewer = ({ photo, id, onBack, onShare, onDelete, isLiked, onLike }: PhotoViewerProps) => {
  const [zoom, setZoom] = useState(1);
  const [rotation, setRotation] = useState(0);

  const handleZoomIn = () => setZoom(prev => Math.min(prev + 0.5, 3));
  const handleZoomOut = () => setZoom(prev => Math.max(prev - 0.5, 1));
  const handleRotate = () => setRotation(prev => (prev + 90) % 360);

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

      {/* Photo Display */}
      <div className="flex-1 flex items-center justify-center px-4 relative overflow-hidden">
        <div 
          className="w-full max-w-lg aspect-square rounded-3xl overflow-hidden shadow-2xl relative gallery-card"
          style={{
            transform: `scale(${zoom}) rotate(${rotation}deg)`,
            transition: 'transform 0.3s ease'
          }}
        >
          <img 
            src={photo} 
            alt={`Photo ${id}`}
            className="w-full h-full object-cover"
          />
        </div>

        {/* Zoom Controls */}
        <div className="absolute bottom-4 right-4 flex flex-col gap-2">
          <button
            onClick={handleZoomIn}
            className="p-3 rounded-full bg-card/90 hover:bg-card shadow-lg backdrop-blur-sm transition-all"
            aria-label="Zoom in"
          >
            <ZoomIn className="w-5 h-5" />
          </button>
          <button
            onClick={handleZoomOut}
            className="p-3 rounded-full bg-card/90 hover:bg-card shadow-lg backdrop-blur-sm transition-all"
            aria-label="Zoom out"
          >
            <ZoomOut className="w-5 h-5" />
          </button>
          <button
            onClick={handleRotate}
            className="p-3 rounded-full bg-card/90 hover:bg-card shadow-lg backdrop-blur-sm transition-all"
            aria-label="Rotate"
          >
            <RotateCw className="w-5 h-5" />
          </button>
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

export default PhotoViewer;
