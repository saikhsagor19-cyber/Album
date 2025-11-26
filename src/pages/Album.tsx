import { useParams, useNavigate } from 'react-router-dom';
import { ArrowLeft, Image, Video, Music, MoreVertical } from 'lucide-react';
import BottomNav from '@/components/BottomNav';
import { useAudio } from '@/contexts/AudioContext';
import photo1 from '@/assets/photo1.jpg';
import photo2 from '@/assets/photo2.jpg';
import photo3 from '@/assets/photo3.jpg';
import photo4 from '@/assets/photo4.jpg';
import photo5 from '@/assets/photo5.jpg';
import photo6 from '@/assets/photo6.jpg';

const Album = () => {
  const { type } = useParams();
  const navigate = useNavigate();
  const { playClickSound } = useAudio();

  const getIcon = () => {
    switch (type) {
      case 'photos':
        return Image;
      case 'videos':
        return Video;
      case 'music':
        return Music;
      default:
        return Image;
    }
  };

  const Icon = getIcon();
  const title = type ? type.charAt(0).toUpperCase() + type.slice(1) : 'Album';

  // Mock data - in real app, this would come from a database
  const photos = [photo1, photo2, photo3, photo4, photo5, photo6];
  const mediaItems = Array.from({ length: 24 }, (_, i) => ({
    id: i + 1,
    type: type || 'photo',
    thumbnail: photos[i % photos.length],
  }));

  const handleBack = () => {
    playClickSound();
    navigate(-1);
  };

  const handleItemClick = (id: number) => {
    playClickSound();
    navigate(`/viewer/${type}/${id}`);
  };

  return (
    <div className="min-h-screen bg-background pb-24">
      {/* Header */}
      <div className="bg-gradient-to-br from-primary/10 to-secondary/10 px-4 pt-8 pb-6 sticky top-0 z-10 backdrop-blur-sm">
        <div className="max-w-md mx-auto">
          <div className="flex items-center gap-3 mb-4">
            <button
              onClick={handleBack}
              className="p-2 rounded-full hover:bg-card/50 transition-colors"
              aria-label="Go back"
            >
              <ArrowLeft className="w-6 h-6" />
            </button>
            <div className="flex-1">
              <h1 className="text-2xl font-bold text-foreground flex items-center gap-2">
                <Icon className="w-7 h-7 text-primary" />
                {title}
              </h1>
              <p className="text-muted-foreground text-sm mt-1">
                {mediaItems.length} items
              </p>
            </div>
            <button className="p-2 rounded-full hover:bg-card/50 transition-colors">
              <MoreVertical className="w-6 h-6" />
            </button>
          </div>
        </div>
      </div>

      {/* Media Grid */}
      <div className="max-w-md mx-auto px-4 pt-4">
        <div className="grid grid-cols-3 gap-2">
          {mediaItems.map((item) => (
            <button
              key={item.id}
              onClick={() => handleItemClick(item.id)}
              className="relative media-thumbnail gallery-card group hover:scale-105 active:scale-95 transition-transform overflow-hidden"
            >
              <img 
                src={item.thumbnail} 
                alt={`Media item ${item.id}`}
                className="w-full h-full object-cover"
              />
              
              {/* Overlay on hover */}
              <div className="absolute inset-0 bg-gradient-to-t from-background/60 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />
              
              {/* Type indicator */}
              <div className="absolute top-2 right-2 p-1.5 rounded-full bg-background/90 backdrop-blur-sm shadow-lg">
                <Icon className="w-3 h-3 text-primary" />
              </div>

              {/* Duration for videos/music */}
              {(type === 'videos' || type === 'music') && (
                <div className="absolute bottom-2 right-2 px-2 py-0.5 rounded-md bg-background/90 backdrop-blur-sm text-xs font-semibold shadow-lg">
                  {Math.floor(Math.random() * 5) + 1}:
                  {String(Math.floor(Math.random() * 60)).padStart(2, '0')}
                </div>
              )}
              
              {/* Audio feedback indicator */}
              <div className="absolute inset-0 border-2 border-primary opacity-0 group-active:opacity-100 rounded-xl pointer-events-none" />
              <div className="absolute top-2 left-2 w-2 h-2 bg-primary rounded-full opacity-0 group-active:opacity-100 group-active:animate-ping" />
            </button>
          ))}
        </div>
      </div>

      <BottomNav />
    </div>
  );
};

export default Album;
