import { useParams, useNavigate } from 'react-router-dom';
import { useState } from 'react';
import { useAudio } from '@/contexts/AudioContext';
import PhotoViewer from '@/components/viewers/PhotoViewer';
import VideoViewer from '@/components/viewers/VideoViewer';
import MusicViewer from '@/components/viewers/MusicViewer';
import photo1 from '@/assets/photo1.jpg';
import photo2 from '@/assets/photo2.jpg';
import photo3 from '@/assets/photo3.jpg';
import photo4 from '@/assets/photo4.jpg';
import photo5 from '@/assets/photo5.jpg';
import photo6 from '@/assets/photo6.jpg';

const Viewer = () => {
  const { type, id } = useParams();
  const navigate = useNavigate();
  const { playClickSound, playSuccessSound } = useAudio();
  const [isLiked, setIsLiked] = useState(false);
  const [isPlaying, setIsPlaying] = useState(false);
  
  const photos = [photo1, photo2, photo3, photo4, photo5, photo6];
  const currentMedia = photos[(Number(id) - 1) % photos.length];

  const handleBack = () => {
    playClickSound();
    navigate(-1);
  };

  const handleLike = () => {
    setIsLiked(!isLiked);
    if (!isLiked) {
      playSuccessSound();
    } else {
      playClickSound();
    }
  };

  const handleShare = () => {
    playSuccessSound();
    // Share functionality
  };

  const handleDelete = () => {
    playClickSound();
    // Delete functionality
  };

  const togglePlayback = () => {
    playClickSound();
    setIsPlaying(!isPlaying);
  };

  const commonProps = {
    id: id || '1',
    onBack: handleBack,
    onShare: handleShare,
    onDelete: handleDelete,
    isLiked,
    onLike: handleLike,
  };

  // Render different viewers based on media type
  if (type === 'photos') {
    return <PhotoViewer photo={currentMedia} {...commonProps} />;
  }

  if (type === 'videos') {
    return (
      <VideoViewer 
        video={currentMedia} 
        {...commonProps}
        onTogglePlay={togglePlayback}
        isPlaying={isPlaying}
      />
    );
  }

  if (type === 'music') {
    return (
      <MusicViewer 
        albumArt={currentMedia} 
        {...commonProps}
        onTogglePlay={togglePlayback}
        isPlaying={isPlaying}
      />
    );
  }

  // Fallback to photo viewer
  return <PhotoViewer photo={currentMedia} {...commonProps} />;
};

export default Viewer;
