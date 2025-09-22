import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { 
  Brain, Heart, Zap, Smile, Target, Clock, 
  Play, Pause, RotateCcw, Trophy, Star
} from 'lucide-react';
import { StressBusterGame } from '../../types';

export const StressBusterGames: React.FC = () => {
  const [selectedGame, setSelectedGame] = useState<string | null>(null);
  const [gameScore, setGameScore] = useState(0);
  const [gameTime, setGameTime] = useState(0);
  const [isPlaying, setIsPlaying] = useState(false);

  const games: StressBusterGame[] = [
    {
      id: 'memory-match',
      name: 'Memory Match',
      description: 'Match pairs of cards to improve memory and focus',
      type: 'memory',
      difficulty: 'easy',
      duration: 300, // 5 minutes
      unlockCondition: 'Complete 1 lesson',
      coins: 50,
      thumbnail: 'https://images.pexels.com/photos/278918/pexels-photo-278918.jpeg?auto=compress&cs=tinysrgb&w=300',
      instructions: [
        'Click on cards to flip them',
        'Find matching pairs',
        'Complete all pairs to win',
        'Fewer moves = higher score'
      ]
    },
    {
      id: 'breathing-exercise',
      name: 'Calm Breathing',
      description: 'Guided breathing exercise to reduce stress',
      type: 'breathing',
      difficulty: 'easy',
      duration: 180, // 3 minutes
      unlockCondition: 'Always available',
      coins: 30,
      thumbnail: 'https://images.pexels.com/photos/3822622/pexels-photo-3822622.jpeg?auto=compress&cs=tinysrgb&w=300',
      instructions: [
        'Follow the breathing guide',
        'Inhale when circle expands',
        'Exhale when circle contracts',
        'Focus on your breath'
      ]
    },
    {
      id: 'puzzle-solver',
      name: 'Quick Puzzle',
      description: 'Solve simple puzzles to refresh your mind',
      type: 'puzzle',
      difficulty: 'medium',
      duration: 240, // 4 minutes
      unlockCondition: 'Complete 3 lessons',
      coins: 75,
      thumbnail: 'https://images.pexels.com/photos/3740393/pexels-photo-3740393.jpeg?auto=compress&cs=tinysrgb&w=300',
      instructions: [
        'Arrange pieces to complete the image',
        'Drag and drop pieces',
        'Use hints if needed',
        'Complete within time limit'
      ]
    },
    {
      id: 'color-therapy',
      name: 'Color Therapy',
      description: 'Create beautiful patterns with colors',
      type: 'creativity',
      difficulty: 'easy',
      duration: 600, // 10 minutes
      unlockCondition: 'Complete 2 lessons',
      coins: 40,
      thumbnail: 'https://images.pexels.com/photos/1509534/pexels-photo-1509534.jpeg?auto=compress&cs=tinysrgb&w=300',
      instructions: [
        'Choose colors from the palette',
        'Paint in the canvas',
        'Create your own patterns',
        'Save your artwork'
      ]
    },
    {
      id: 'reflex-test',
      name: 'Reflex Challenge',
      description: 'Test and improve your reaction time',
      type: 'reflex',
      difficulty: 'hard',
      duration: 120, // 2 minutes
      unlockCondition: 'Complete 5 lessons',
      coins: 100,
      thumbnail: 'https://images.pexels.com/photos/163064/play-stone-network-networked-interactive-163064.jpeg?auto=compress&cs=tinysrgb&w=300',
      instructions: [
        'Click the targets as they appear',
        'Be quick and accurate',
        'Avoid clicking wrong targets',
        'Beat your best time'
      ]
    }
  ];

  useEffect(() => {
    let interval: NodeJS.Timeout;
    if (isPlaying && selectedGame) {
      interval = setInterval(() => {
        setGameTime(prev => prev + 1);
      }, 1000);
    }
    return () => clearInterval(interval);
  }, [isPlaying, selectedGame]);

  const startGame = (gameId: string) => {
    setSelectedGame(gameId);
    setGameScore(0);
    setGameTime(0);
    setIsPlaying(true);
  };

  const pauseGame = () => {
    setIsPlaying(!isPlaying);
  };

  const resetGame = () => {
    setGameScore(0);
    setGameTime(0);
    setIsPlaying(false);
  };

  const endGame = () => {
    setIsPlaying(false);
    setSelectedGame(null);
    // Award coins based on performance
  };

  const formatTime = (seconds: number) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins}:${secs.toString().padStart(2, '0')}`;
  };

  const renderGameInterface = () => {
    const game = games.find(g => g.id === selectedGame);
    if (!game) return null;

    return (
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        className="bg-white rounded-3xl p-6 shadow-lg"
      >
        {/* Game Header */}
        <div className="flex items-center justify-between mb-6">
          <div>
            <h2 className="text-2xl font-bold text-gray-900">{game.name}</h2>
            <p className="text-gray-600">{game.description}</p>
          </div>
          <button
            onClick={endGame}
            className="text-gray-500 hover:text-gray-700 text-2xl"
          >
            ✕
          </button>
        </div>

        {/* Game Stats */}
        <div className="grid grid-cols-3 gap-4 mb-6">
          <div className="bg-blue-50 rounded-2xl p-4 text-center">
            <Clock className="h-6 w-6 text-blue-500 mx-auto mb-2" />
            <p className="text-sm text-gray-600">Time</p>
            <p className="text-xl font-bold text-blue-600">{formatTime(gameTime)}</p>
          </div>
          <div className="bg-green-50 rounded-2xl p-4 text-center">
            <Star className="h-6 w-6 text-green-500 mx-auto mb-2" />
            <p className="text-sm text-gray-600">Score</p>
            <p className="text-xl font-bold text-green-600">{gameScore}</p>
          </div>
          <div className="bg-yellow-50 rounded-2xl p-4 text-center">
            <Trophy className="h-6 w-6 text-yellow-500 mx-auto mb-2" />
            <p className="text-sm text-gray-600">Coins</p>
            <p className="text-xl font-bold text-yellow-600">{game.coins}</p>
          </div>
        </div>

        {/* Game Controls */}
        <div className="flex items-center justify-center space-x-4 mb-6">
          <button
            onClick={pauseGame}
            className="bg-blue-500 text-white p-3 rounded-full hover:bg-blue-600 transition-colors"
          >
            {isPlaying ? <Pause className="h-6 w-6" /> : <Play className="h-6 w-6" />}
          </button>
          <button
            onClick={resetGame}
            className="bg-gray-500 text-white p-3 rounded-full hover:bg-gray-600 transition-colors"
          >
            <RotateCcw className="h-6 w-6" />
          </button>
        </div>

        {/* Game Area */}
        <div className="bg-gray-50 rounded-2xl p-8 min-h-96 flex items-center justify-center">
          {renderGameContent(game)}
        </div>
      </motion.div>
    );
  };

  const renderGameContent = (game: StressBusterGame) => {
    switch (game.type) {
      case 'memory':
        return <MemoryMatchGame isPlaying={isPlaying} onScoreUpdate={setGameScore} />;
      case 'breathing':
        return <BreathingExercise isPlaying={isPlaying} />;
      case 'puzzle':
        return <PuzzleGame isPlaying={isPlaying} onScoreUpdate={setGameScore} />;
      case 'creativity':
        return <ColorTherapy isPlaying={isPlaying} />;
      case 'reflex':
        return <ReflexTest isPlaying={isPlaying} onScoreUpdate={setGameScore} />;
      default:
        return <div>Game not implemented yet</div>;
    }
  };

  if (selectedGame) {
    return (
      <div className="max-w-4xl mx-auto">
        {renderGameInterface()}
      </div>
    );
  }

  return (
    <div className="max-w-6xl mx-auto">
      {/* Header */}
      <div className="text-center mb-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="inline-flex items-center space-x-2 bg-gradient-to-r from-pink-500 to-purple-600 text-white px-6 py-3 rounded-full mb-4"
        >
          <Heart className="h-6 w-6" />
          <span className="font-semibold">Stress Buster Zone</span>
        </motion.div>
        <h1 className="text-3xl font-bold text-gray-900 mb-2">Take a Break & Recharge</h1>
        <p className="text-gray-600 max-w-2xl mx-auto">
          Feeling overwhelmed? These fun mini-games will help you relax, refocus, and return to learning with renewed energy!
        </p>
      </div>

      {/* Games Grid */}
      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
        {games.map((game, index) => (
          <motion.div
            key={game.id}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: index * 0.1 }}
            className="bg-white rounded-3xl overflow-hidden shadow-lg hover:shadow-xl transition-all duration-300 group"
          >
            {/* Game Thumbnail */}
            <div className="relative h-48 overflow-hidden">
              <img 
                src={game.thumbnail} 
                alt={game.name}
                className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-300"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent" />
              
              {/* Game Type Badge */}
              <div className="absolute top-4 left-4">
                <div className="bg-white bg-opacity-90 backdrop-blur-sm rounded-full px-3 py-1 flex items-center space-x-2">
                  {game.type === 'memory' && <Brain className="h-4 w-4 text-purple-500" />}
                  {game.type === 'breathing' && <Heart className="h-4 w-4 text-green-500" />}
                  {game.type === 'puzzle' && <Target className="h-4 w-4 text-blue-500" />}
                  {game.type === 'creativity' && <Smile className="h-4 w-4 text-pink-500" />}
                  {game.type === 'reflex' && <Zap className="h-4 w-4 text-orange-500" />}
                  <span className="text-sm font-medium capitalize">{game.type}</span>
                </div>
              </div>

              {/* Difficulty Badge */}
              <div className="absolute top-4 right-4">
                <div className={`px-3 py-1 rounded-full text-xs font-medium ${
                  game.difficulty === 'easy' ? 'bg-green-100 text-green-700' :
                  game.difficulty === 'medium' ? 'bg-yellow-100 text-yellow-700' :
                  'bg-red-100 text-red-700'
                }`}>
                  {game.difficulty}
                </div>
              </div>

              {/* Play Button */}
              <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                <button
                  onClick={() => startGame(game.id)}
                  className="bg-white text-gray-900 p-4 rounded-full shadow-lg hover:scale-110 transition-transform"
                >
                  <Play className="h-8 w-8" />
                </button>
              </div>
            </div>

            {/* Game Info */}
            <div className="p-6">
              <h3 className="text-xl font-bold text-gray-900 mb-2">{game.name}</h3>
              <p className="text-gray-600 text-sm mb-4">{game.description}</p>
              
              {/* Game Stats */}
              <div className="flex items-center justify-between text-sm text-gray-500 mb-4">
                <div className="flex items-center space-x-1">
                  <Clock className="h-4 w-4" />
                  <span>{Math.floor(game.duration / 60)}m</span>
                </div>
                <div className="flex items-center space-x-1">
                  <Trophy className="h-4 w-4" />
                  <span>{game.coins} coins</span>
                </div>
              </div>

              {/* Unlock Status */}
              <div className="text-xs text-gray-500 mb-4">
                🔓 {game.unlockCondition}
              </div>

              {/* Play Button */}
              <button
                onClick={() => startGame(game.id)}
                className="w-full bg-gradient-to-r from-blue-500 to-purple-600 text-white py-3 rounded-2xl font-semibold hover:from-blue-600 hover:to-purple-700 transition-all duration-300 transform hover:scale-105"
              >
                Start Game
              </button>
            </div>
          </motion.div>
        ))}
      </div>

      {/* Benefits Section */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.5 }}
        className="mt-12 bg-gradient-to-r from-green-50 to-blue-50 rounded-3xl p-8"
      >
        <h2 className="text-2xl font-bold text-gray-900 mb-6 text-center">Why Take Study Breaks?</h2>
        <div className="grid md:grid-cols-3 gap-6">
          <div className="text-center">
            <div className="bg-green-100 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
              <Brain className="h-8 w-8 text-green-600" />
            </div>
            <h3 className="font-semibold text-gray-900 mb-2">Improve Focus</h3>
            <p className="text-gray-600 text-sm">Short breaks help reset your attention and improve concentration</p>
          </div>
          <div className="text-center">
            <div className="bg-blue-100 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
              <Heart className="h-8 w-8 text-blue-600" />
            </div>
            <h3 className="font-semibold text-gray-900 mb-2">Reduce Stress</h3>
            <p className="text-gray-600 text-sm">Fun activities lower cortisol levels and boost mood</p>
          </div>
          <div className="text-center">
            <div className="bg-purple-100 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
              <Zap className="h-8 w-8 text-purple-600" />
            </div>
            <h3 className="font-semibold text-gray-900 mb-2">Boost Energy</h3>
            <p className="text-gray-600 text-sm">Mental breaks restore energy and prevent burnout</p>
          </div>
        </div>
      </motion.div>
    </div>
  );
};

// Individual Game Components
const MemoryMatchGame: React.FC<{ isPlaying: boolean; onScoreUpdate: (score: number) => void }> = ({ isPlaying, onScoreUpdate }) => {
  const [cards, setCards] = useState<Array<{ id: number; value: string; flipped: boolean; matched: boolean }>>([]);
  const [flippedCards, setFlippedCards] = useState<number[]>([]);
  const [moves, setMoves] = useState(0);

  useEffect(() => {
    initializeGame();
  }, []);

  const initializeGame = () => {
    const symbols = ['🎯', '🎨', '🎪', '🎭', '🎸', '🎲', '🎳', '🎮'];
    const gameCards = [...symbols, ...symbols].map((symbol, index) => ({
      id: index,
      value: symbol,
      flipped: false,
      matched: false
    })).sort(() => Math.random() - 0.5);
    
    setCards(gameCards);
    setMoves(0);
    setFlippedCards([]);
  };

  const handleCardClick = (cardId: number) => {
    if (!isPlaying || flippedCards.length >= 2) return;
    
    const card = cards.find(c => c.id === cardId);
    if (!card || card.flipped || card.matched) return;

    const newFlippedCards = [...flippedCards, cardId];
    setFlippedCards(newFlippedCards);
    
    setCards(prev => prev.map(c => 
      c.id === cardId ? { ...c, flipped: true } : c
    ));

    if (newFlippedCards.length === 2) {
      setMoves(prev => prev + 1);
      
      setTimeout(() => {
        const [first, second] = newFlippedCards;
        const firstCard = cards.find(c => c.id === first);
        const secondCard = cards.find(c => c.id === second);
        
        if (firstCard?.value === secondCard?.value) {
          setCards(prev => prev.map(c => 
            c.id === first || c.id === second ? { ...c, matched: true } : c
          ));
          onScoreUpdate(prev => prev + 100);
        } else {
          setCards(prev => prev.map(c => 
            c.id === first || c.id === second ? { ...c, flipped: false } : c
          ));
        }
        
        setFlippedCards([]);
      }, 1000);
    }
  };

  return (
    <div className="w-full">
      <div className="grid grid-cols-4 gap-3 max-w-md mx-auto">
        {cards.map((card) => (
          <motion.div
            key={card.id}
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            onClick={() => handleCardClick(card.id)}
            className={`aspect-square rounded-xl cursor-pointer flex items-center justify-center text-2xl font-bold transition-all duration-300 ${
              card.flipped || card.matched
                ? card.matched 
                  ? 'bg-green-200 text-green-800' 
                  : 'bg-blue-200 text-blue-800'
                : 'bg-gray-200 hover:bg-gray-300'
            }`}
          >
            {card.flipped || card.matched ? card.value : '?'}
          </motion.div>
        ))}
      </div>
      <div className="text-center mt-4">
        <p className="text-gray-600">Moves: {moves}</p>
      </div>
    </div>
  );
};

const BreathingExercise: React.FC<{ isPlaying: boolean }> = ({ isPlaying }) => {
  const [phase, setPhase] = useState<'inhale' | 'hold' | 'exhale'>('inhale');
  const [count, setCount] = useState(4);

  useEffect(() => {
    if (!isPlaying) return;

    const interval = setInterval(() => {
      setCount(prev => {
        if (prev <= 1) {
          setPhase(current => {
            switch (current) {
              case 'inhale': return 'hold';
              case 'hold': return 'exhale';
              case 'exhale': return 'inhale';
            }
          });
          return phase === 'hold' ? 2 : 4;
        }
        return prev - 1;
      });
    }, 1000);

    return () => clearInterval(interval);
  }, [isPlaying, phase]);

  const getPhaseColor = () => {
    switch (phase) {
      case 'inhale': return 'bg-blue-400';
      case 'hold': return 'bg-yellow-400';
      case 'exhale': return 'bg-green-400';
    }
  };

  const getPhaseText = () => {
    switch (phase) {
      case 'inhale': return 'Breathe In';
      case 'hold': return 'Hold';
      case 'exhale': return 'Breathe Out';
    }
  };

  return (
    <div className="text-center">
      <motion.div
        animate={{
          scale: phase === 'inhale' ? 1.5 : phase === 'exhale' ? 0.8 : 1.2
        }}
        transition={{ duration: 1, ease: "easeInOut" }}
        className={`w-32 h-32 rounded-full mx-auto mb-6 ${getPhaseColor()}`}
      />
      <h3 className="text-2xl font-bold text-gray-900 mb-2">{getPhaseText()}</h3>
      <p className="text-4xl font-bold text-gray-600">{count}</p>
      <p className="text-gray-500 mt-4">Follow the circle and breathe deeply</p>
    </div>
  );
};

const PuzzleGame: React.FC<{ isPlaying: boolean; onScoreUpdate: (score: number) => void }> = ({ isPlaying, onScoreUpdate }) => {
  return (
    <div className="text-center">
      <div className="w-64 h-64 bg-gray-200 rounded-2xl mx-auto mb-4 flex items-center justify-center">
        <p className="text-gray-500">Puzzle game will be implemented here</p>
      </div>
      <p className="text-gray-600">Drag pieces to complete the puzzle</p>
    </div>
  );
};

const ColorTherapy: React.FC<{ isPlaying: boolean }> = ({ isPlaying }) => {
  return (
    <div className="text-center">
      <div className="w-64 h-64 bg-white border-2 border-gray-200 rounded-2xl mx-auto mb-4 flex items-center justify-center">
        <p className="text-gray-500">Color therapy canvas will be here</p>
      </div>
      <div className="flex justify-center space-x-2">
        {['red', 'blue', 'green', 'yellow', 'purple', 'orange'].map(color => (
          <div key={color} className={`w-8 h-8 rounded-full bg-${color}-500 cursor-pointer`} />
        ))}
      </div>
    </div>
  );
};

const ReflexTest: React.FC<{ isPlaying: boolean; onScoreUpdate: (score: number) => void }> = ({ isPlaying, onScoreUpdate }) => {
  return (
    <div className="text-center">
      <div className="w-64 h-64 bg-gray-100 rounded-2xl mx-auto mb-4 flex items-center justify-center relative">
        <p className="text-gray-500">Click the targets as they appear!</p>
      </div>
      <p className="text-gray-600">Test your reaction time</p>
    </div>
  );
};