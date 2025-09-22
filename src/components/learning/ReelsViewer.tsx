import React, { useState, useRef, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  Heart, Share2, MessageCircle, BookOpen, Play, Pause,
  Volume2, VolumeX, MoreVertical, Coins, Star, ChevronUp, ChevronDown
} from 'lucide-react';
import { ReelContent } from '../../types';

export const ReelsViewer: React.FC = () => {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isPlaying, setIsPlaying] = useState(true);
  const [isMuted, setIsMuted] = useState(false);
  const [liked, setLiked] = useState<Record<string, boolean>>({});
  const [showComments, setShowComments] = useState(false);
  const videoRef = useRef<HTMLVideoElement>(null);

  const reels: ReelContent[] = [
    {
      id: '1',
      title: 'Quadratic Equations Made Easy',
      description: 'Learn to solve quadratic equations in 60 seconds! Perfect for Grade 10 students. #Math #Algebra #QuickLearning',
      videoUrl: 'https://sample-videos.com/zip/10/mp4/SampleVideo_1280x720_1mb.mp4',
      thumbnail: 'https://images.pexels.com/photos/3862132/pexels-photo-3862132.jpeg?auto=compress&cs=tinysrgb&w=300',
      duration: 58,
      subject: 'Mathematics',
      grade: 10,
      creatorId: 'teacher-1',
      creatorName: 'Dr. Rajesh Kumar',
      creatorAvatar: 'https://images.pexels.com/photos/5212317/pexels-photo-5212317.jpeg?auto=compress&cs=tinysrgb&w=100',
      likes: 234,
      views: 1250,
      shares: 45,
      comments: [
        {
          id: '1',
          userId: 'student-1',
          userName: 'Priya S.',
          userAvatar: 'https://images.pexels.com/photos/3769021/pexels-photo-3769021.jpeg?auto=compress&cs=tinysrgb&w=50',
          content: 'This is so helpful! Finally understood quadratic equations 🎉',
          createdAt: new Date(),
          likes: 12,
          replies: []
        }
      ],
      tags: ['algebra', 'equations', 'math'],
      createdAt: new Date(),
      difficulty: 'medium',
      coins: 25
    },
    {
      id: '2',
      title: 'Photosynthesis in 45 Seconds',
      description: 'Complete photosynthesis process explained with amazing animations! 🌱 #Biology #Science #Plants',
      videoUrl: 'https://sample-videos.com/zip/10/mp4/SampleVideo_1280x720_2mb.mp4',
      thumbnail: 'https://images.pexels.com/photos/1108572/pexels-photo-1108572.jpeg?auto=compress&cs=tinysrgb&w=300',
      duration: 45,
      subject: 'Biology',
      grade: 9,
      creatorId: 'teacher-2',
      creatorName: 'Prof. Meera Singh',
      creatorAvatar: 'https://images.pexels.com/photos/3184291/pexels-photo-3184291.jpeg?auto=compress&cs=tinysrgb&w=100',
      likes: 189,
      views: 890,
      shares: 32,
      comments: [],
      tags: ['biology', 'photosynthesis', 'plants'],
      createdAt: new Date(),
      difficulty: 'easy',
      coins: 20
    },
    {
      id: '3',
      title: 'Python Loops Explained',
      description: 'Master for loops and while loops in Python with fun examples! 🐍 #Programming #Python #Coding',
      videoUrl: 'https://sample-videos.com/zip/10/mp4/SampleVideo_1280x720_1mb.mp4',
      thumbnail: 'https://images.pexels.com/photos/1181671/pexels-photo-1181671.jpeg?auto=compress&cs=tinysrgb&w=300',
      duration: 52,
      subject: 'Computer Science',
      grade: 11,
      creatorId: 'teacher-3',
      creatorName: 'Arjun Patel',
      creatorAvatar: 'https://images.pexels.com/photos/3184338/pexels-photo-3184338.jpeg?auto=compress&cs=tinysrgb&w=100',
      likes: 156,
      views: 678,
      shares: 28,
      comments: [],
      tags: ['programming', 'python', 'loops'],
      createdAt: new Date(),
      difficulty: 'medium',
      coins: 30
    }
  ];

  const currentReel = reels[currentIndex];

  useEffect(() => {
    if (videoRef.current) {
      if (isPlaying) {
        videoRef.current.play();
      } else {
        videoRef.current.pause();
      }
    }
  }, [isPlaying, currentIndex]);

  const handleNext = () => {
    if (currentIndex < reels.length - 1) {
      setCurrentIndex(currentIndex + 1);
      setIsPlaying(true);
    }
  };

  const handlePrevious = () => {
    if (currentIndex > 0) {
      setCurrentIndex(currentIndex - 1);
      setIsPlaying(true);
    }
  };

  const handleLike = () => {
    setLiked(prev => ({
      ...prev,
      [currentReel.id]: !prev[currentReel.id]
    }));
  };

  const handleShare = () => {
    if (navigator.share) {
      navigator.share({
        title: currentReel.title,
        text: currentReel.description,
        url: window.location.href
      });
    } else {
      // Fallback for browsers that don't support Web Share API
      navigator.clipboard.writeText(window.location.href);
      alert('Link copied to clipboard!');
    }
  };

  const togglePlayPause = () => {
    setIsPlaying(!isPlaying);
  };

  const toggleMute = () => {
    setIsMuted(!isMuted);
    if (videoRef.current) {
      videoRef.current.muted = !isMuted;
    }
  };

  return (
    <div className="max-w-md mx-auto bg-black rounded-3xl overflow-hidden relative h-[80vh]">
      {/* Video Container */}
      <div className="relative h-full">
        {/* Background placeholder */}
        <div 
          className="absolute inset-0 bg-cover bg-center blur-sm"
          style={{ backgroundImage: `url(${currentReel.thumbnail})` }}
        />
        
        {/* Video Element */}
        <video
          ref={videoRef}
          className="absolute inset-0 w-full h-full object-cover"
          loop
          muted={isMuted}
          playsInline
          poster={currentReel.thumbnail}
          onEnded={handleNext}
        >
          <source src={currentReel.videoUrl} type="video/mp4" />
        </video>

        {/* Overlay Controls */}
        <div className="absolute inset-0 flex">
          {/* Left side - tap to previous */}
          <div 
            className="flex-1 flex items-center justify-start pl-4"
            onClick={handlePrevious}
          >
            {currentIndex > 0 && (
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                className="text-white"
              >
                <ChevronUp className="h-8 w-8" />
              </motion.div>
            )}
          </div>

          {/* Center - tap to play/pause */}
          <div 
            className="flex-2 flex items-center justify-center"
            onClick={togglePlayPause}
          >
            <AnimatePresence>
              {!isPlaying && (
                <motion.div
                  initial={{ scale: 0 }}
                  animate={{ scale: 1 }}
                  exit={{ scale: 0 }}
                  className="bg-black bg-opacity-50 rounded-full p-4"
                >
                  <Play className="h-12 w-12 text-white" />
                </motion.div>
              )}
            </AnimatePresence>
          </div>

          {/* Right side - tap to next */}
          <div 
            className="flex-1 flex items-center justify-end pr-4"
            onClick={handleNext}
          >
            {currentIndex < reels.length - 1 && (
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                className="text-white"
              >
                <ChevronDown className="h-8 w-8" />
              </motion.div>
            )}
          </div>
        </div>

        {/* Top Controls */}
        <div className="absolute top-4 left-4 right-4 flex justify-between items-center z-10">
          <div className="flex items-center space-x-2">
            <div className="bg-black bg-opacity-50 rounded-full px-3 py-1">
              <span className="text-white text-sm font-medium">{currentReel.subject}</span>
            </div>
            <div className="bg-black bg-opacity-50 rounded-full px-3 py-1">
              <span className="text-white text-sm">Grade {currentReel.grade}</span>
            </div>
          </div>
          
          <div className="flex items-center space-x-2">
            <button 
              onClick={toggleMute}
              className="bg-black bg-opacity-50 rounded-full p-2"
            >
              {isMuted ? (
                <VolumeX className="h-5 w-5 text-white" />
              ) : (
                <Volume2 className="h-5 w-5 text-white" />
              )}
            </button>
            <button className="bg-black bg-opacity-50 rounded-full p-2">
              <MoreVertical className="h-5 w-5 text-white" />
            </button>
          </div>
        </div>

        {/* Bottom Content */}
        <div className="absolute bottom-0 left-0 right-0 p-4 bg-gradient-to-t from-black via-black/50 to-transparent">
          {/* Creator Info */}
          <div className="flex items-center space-x-3 mb-3">
            <img 
              src={currentReel.creatorAvatar} 
              alt={currentReel.creatorName}
              className="w-10 h-10 rounded-full border-2 border-white"
            />
            <div className="flex-1">
              <p className="text-white font-semibold">{currentReel.creatorName}</p>
              <p className="text-gray-300 text-sm">Follow for more content</p>
            </div>
            <button className="bg-blue-500 text-white px-4 py-1 rounded-full text-sm font-medium">
              Follow
            </button>
          </div>

          {/* Content Info */}
          <div className="mb-4">
            <h3 className="text-white font-bold text-lg mb-1">{currentReel.title}</h3>
            <p className="text-gray-300 text-sm line-clamp-2">{currentReel.description}</p>
          </div>

          {/* Tags */}
          <div className="flex flex-wrap gap-2 mb-4">
            {currentReel.tags.map((tag, index) => (
              <span 
                key={index}
                className="bg-blue-500 bg-opacity-20 text-blue-300 px-2 py-1 rounded-full text-xs"
              >
                #{tag}
              </span>
            ))}
          </div>

          {/* Action Buttons */}
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-6">
              <button 
                onClick={handleLike}
                className="flex items-center space-x-2"
              >
                <Heart 
                  className={`h-6 w-6 ${
                    liked[currentReel.id] ? 'text-red-500 fill-current' : 'text-white'
                  }`} 
                />
                <span className="text-white text-sm">
                  {currentReel.likes + (liked[currentReel.id] ? 1 : 0)}
                </span>
              </button>

              <button 
                onClick={() => setShowComments(true)}
                className="flex items-center space-x-2"
              >
                <MessageCircle className="h-6 w-6 text-white" />
                <span className="text-white text-sm">{currentReel.comments.length}</span>
              </button>

              <button 
                onClick={handleShare}
                className="flex items-center space-x-2"
              >
                <Share2 className="h-6 w-6 text-white" />
                <span className="text-white text-sm">{currentReel.shares}</span>
              </button>
            </div>

            <div className="flex items-center space-x-2 bg-yellow-500 bg-opacity-20 rounded-full px-3 py-1">
              <Coins className="h-4 w-4 text-yellow-400" />
              <span className="text-yellow-400 text-sm font-medium">
                +{currentReel.coins}
              </span>
            </div>
          </div>

          {/* Progress Indicator */}
          <div className="flex items-center justify-center mt-4 space-x-1">
            {reels.map((_, index) => (
              <div
                key={index}
                className={`h-1 rounded-full transition-all duration-300 ${
                  index === currentIndex 
                    ? 'bg-white w-8' 
                    : index < currentIndex 
                      ? 'bg-gray-400 w-2' 
                      : 'bg-gray-600 w-2'
                }`}
              />
            ))}
          </div>
        </div>
      </div>

      {/* Comments Modal */}
      <AnimatePresence>
        {showComments && (
          <motion.div
            initial={{ y: '100%' }}
            animate={{ y: 0 }}
            exit={{ y: '100%' }}
            className="absolute inset-0 bg-white rounded-t-3xl z-50"
          >
            <div className="p-4">
              <div className="flex items-center justify-between mb-4">
                <h3 className="text-lg font-semibold">Comments</h3>
                <button 
                  onClick={() => setShowComments(false)}
                  className="text-gray-500 hover:text-gray-700"
                >
                  ✕
                </button>
              </div>
              
              <div className="space-y-4 max-h-96 overflow-y-auto">
                {currentReel.comments.map((comment) => (
                  <div key={comment.id} className="flex space-x-3">
                    <img 
                      src={comment.userAvatar} 
                      alt={comment.userName}
                      className="w-8 h-8 rounded-full"
                    />
                    <div className="flex-1">
                      <p className="font-medium text-sm">{comment.userName}</p>
                      <p className="text-gray-700 text-sm">{comment.content}</p>
                      <div className="flex items-center space-x-4 mt-1">
                        <button className="text-gray-500 text-xs">Like</button>
                        <button className="text-gray-500 text-xs">Reply</button>
                        <span className="text-gray-400 text-xs">2h</span>
                      </div>
                    </div>
                  </div>
                ))}
              </div>

              <div className="mt-4 flex space-x-2">
                <input 
                  type="text" 
                  placeholder="Add a comment..."
                  className="flex-1 border border-gray-300 rounded-full px-4 py-2 text-sm"
                />
                <button className="bg-blue-500 text-white px-4 py-2 rounded-full text-sm">
                  Post
                </button>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};