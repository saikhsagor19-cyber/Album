import { Search, Image, Video, Music, FolderOpen } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { Input } from '@/components/ui/input';
import BottomNav from '@/components/BottomNav';
import { useAudio } from '@/contexts/AudioContext';
import photo1 from '@/assets/photo1.jpg';
import photo2 from '@/assets/photo2.jpg';
import photo3 from '@/assets/photo3.jpg';
import photo4 from '@/assets/photo4.jpg';
import photo5 from '@/assets/photo5.jpg';
import photo6 from '@/assets/photo6.jpg';

const Home = () => {
  const navigate = useNavigate();
  const { playClickSound, isMusicEnabled } = useAudio();

  const categories = [
    {
      id: 'photos',
      title: 'Photos',
      icon: Image,
      count: 1234,
      color: 'from-blue-400 to-blue-600',
      path: '/album/photos',
    },
    {
      id: 'videos',
      title: 'Videos',
      icon: Video,
      count: 89,
      color: 'from-purple-400 to-purple-600',
      path: '/album/videos',
    },
    {
      id: 'music',
      title: 'Music',
      icon: Music,
      count: 456,
      color: 'from-teal-400 to-teal-600',
      path: '/album/music',
    },
    {
      id: 'albums',
      title: 'Albums',
      icon: FolderOpen,
      count: 12,
      color: 'from-orange-400 to-orange-600',
      path: '/album/albums',
    },
  ];

  const handleCategoryClick = (path: string) => {
    playClickSound();
    navigate(path);
  };

  return (
    <div className="min-h-screen bg-background pb-24">
      {/* Header */}
      <div className="bg-gradient-to-br from-primary/10 to-secondary/10 px-4 pt-8 pb-6">
        <div className="max-w-md mx-auto">
          <div className="flex items-center justify-between mb-6">
            <div>
              <h1 className="text-3xl font-bold text-foreground">MediaFlow</h1>
              <p className="text-muted-foreground text-sm mt-1">Your media collection</p>
            </div>
            {isMusicEnabled && (
              <div className="flex gap-1 items-end px-3 py-2 bg-card/80 backdrop-blur-sm rounded-full">
                <div className="w-1 h-3 bg-primary rounded-full animate-pulse"></div>
                <div className="w-1 h-5 bg-primary rounded-full animate-pulse delay-75"></div>
                <div className="w-1 h-4 bg-primary rounded-full animate-pulse delay-150"></div>
              </div>
            )}
          </div>

          {/* Search Bar */}
          <div className="relative">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-muted-foreground" />
            <Input
              placeholder="Search photos, videos, music..."
              className="pl-10 bg-card border-none shadow-sm h-12 rounded-2xl"
            />
          </div>
        </div>
      </div>

      {/* Categories Grid */}
      <div className="max-w-md mx-auto px-4 pt-6">
        <div className="grid grid-cols-2 gap-4">
          {categories.map((category) => {
            const Icon = category.icon;
            return (
              <button
                key={category.id}
                onClick={() => handleCategoryClick(category.path)}
                className="gallery-card p-6 text-left group hover:scale-105 active:scale-95 transition-transform"
              >
                <div className={`w-14 h-14 rounded-2xl bg-gradient-to-br ${category.color} flex items-center justify-center mb-4 shadow-md group-hover:shadow-lg transition-shadow`}>
                  <Icon className="w-7 h-7 text-white" />
                </div>
                <h3 className="font-semibold text-lg mb-1">{category.title}</h3>
                <p className="text-muted-foreground text-sm">
                  {category.count.toLocaleString()} items
                </p>
              </button>
            );
          })}
        </div>

        {/* Recent Section */}
        <div className="mt-8">
          <h2 className="text-xl font-semibold mb-4">Recently Added</h2>
          <div className="grid grid-cols-3 gap-2">
            {[photo1, photo2, photo3, photo4, photo5, photo6].map((photo, index) => (
              <button
                key={index}
                className="media-thumbnail gallery-card cursor-pointer hover:scale-105 active:scale-95 transition-transform relative overflow-hidden group"
                onClick={() => {
                  playClickSound();
                  navigate(`/viewer/${index + 1}`);
                }}
              >
                <img 
                  src={photo} 
                  alt={`Recent photo ${index + 1}`}
                  className="w-full h-full object-cover"
                />
                <div className="absolute inset-0 bg-primary/0 group-hover:bg-primary/10 transition-colors" />
                {/* Audio feedback indicator */}
                <div className="absolute top-2 right-2 w-2 h-2 bg-primary rounded-full opacity-0 group-active:opacity-100 group-active:animate-ping" />
              </button>
            ))}
          </div>
        </div>
      </div>

      <BottomNav />
    </div>
  );
};

export default Home;
