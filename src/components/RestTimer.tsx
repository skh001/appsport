import { useState, useEffect, useRef } from 'react';
import { Timer, Pause, Play, RotateCcw } from 'lucide-react';

export default function RestTimer() {
  const [activeTimer, setActiveTimer] = useState<number | null>(null);
  const [timeLeft, setTimeLeft] = useState<number>(0);
  const [isRunning, setIsRunning] = useState(false);
  const audioRef = useRef<HTMLAudioElement | null>(null);

  useEffect(() => {
    if (!audioRef.current) {
      audioRef.current = new Audio(
        'data:audio/wav;base64,UklGRnoGAABXQVZFZm10IBAAAAABAAEAQB8AAEAfAAABAAgAZGF0YQoGAACBhYqFbF1fdJivrJBhNjVgodDbq2EcBj+a2/LDciUFLIHO8tiJNwgZaLvt559NEAxQp+PwtmMcBjiR1/LMeSwFJHfH8N2QQAoUXrTp66hVFApGn+DyvmwhBTGH0fPTgjMGHm7A7+OZUQ4PVKzn77BnHwU7k9r0xHkqBSh+zPHaizsIGGe58eeXUhALT6Xh8bllHQY9ldb0yXwuBSl/zPHajzsIGWi78OicUQ4PVKzn77BnHwU7k9r0xHkqBSh+zPHaizsIGGe58eeXUhALT6Xh8bllHQY9ldb0yXwuBSl/zPHajzsIGWi78OicUQ4PVKzn77BnHwU7k9r0xHkqBSh+zPHaizsIGGe58eeXUhALT6Xh8bllHQY9ldb0yXwuBSl/zPHajzsIGWi78OicUQ4PVKzn77BnHwU7k9r0xHkqBSh+zPHaizsIGGe58eeXUhALT6Xh8bllHQY9ldb0yXwuBSl/zPHajzsIGWi78OicUQ4PVKzn77BnHwU7k9r0xHkqBSh+zPHaizsIGGe58eeXUhALT6Xh8bllHQY9ldb0yXwuBSl/zPHajzsIGWi78OicUQ4PVKzn77BnHwU7k9r0xHkqBSh+zPHaizsIGGe58eeXUhALT6Xh8bllHQY9ldb0yXwuBSl/zPHajzsIGWi78OicUQ4PVKzn77BnHwU7k9r0xHkqBSh+zPHaizsIGGe58eeXUhALT6Xh8bllHQY9ldb0yXwuBSl/zPHajzsIGWi78OicUQ4PVKzn77BnHwU7k9r0xHkqBSh+zPHaizsIGGe58eeXUhALT6Xh8bllHQY9ldb0yXwuBSl/zPHajzsIGWi78OicUQ4PVKzn77BnHwU7k9r0xHkqBSh+zPHaizsIGGe58eeXUhALT6Xh8bllHQY9ldb0yXwuBSl/zPHajzsIGWi78OicUQ4PVKzn77BnHwU7k9r0xHkqBSh+zPHaizsIGGe58eeXUg=='
      );
      audioRef.current.volume = 1.0;
    }
  }, []);

  useEffect(() => {
    let interval: NodeJS.Timeout;

    if (isRunning && timeLeft > 0) {
      interval = setInterval(() => {
        setTimeLeft((prev) => {
          if (prev <= 1) {
            setIsRunning(false);
            playAlert();
            return 0;
          }
          return prev - 1;
        });
      }, 1000);
    }

    return () => clearInterval(interval);
  }, [isRunning, timeLeft]);

  const playAlert = () => {
    if (audioRef.current) {
      audioRef.current.currentTime = 0;
      audioRef.current.play().catch((e) => console.log('Audio play failed:', e));
    }

    if ('vibrate' in navigator) {
      navigator.vibrate([500, 200, 500, 200, 500]);
    }
  };

  const startTimer = (seconds: number) => {
    setActiveTimer(seconds);
    setTimeLeft(seconds);
    setIsRunning(true);
  };

  const togglePause = () => {
    setIsRunning(!isRunning);
  };

  const resetTimer = () => {
    setIsRunning(false);
    setTimeLeft(activeTimer || 0);
  };

  const formatTime = (seconds: number) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins}:${secs.toString().padStart(2, '0')}`;
  };

  const timerButtons = [
    { seconds: 60, label: '1 Minute', description: 'Light exercises', color: 'from-green-500 to-green-600' },
    { seconds: 120, label: '2 Minutes', description: 'Heavy exercises', color: 'from-blue-500 to-blue-600' },
    { seconds: 300, label: '5 Minutes', description: 'Between circuits', color: 'from-purple-500 to-purple-600' },
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 to-gray-100 pb-20 px-4 pt-6">
      <div className="max-w-md mx-auto">
        <div className="text-center mb-8">
          <div className="inline-flex items-center justify-center w-16 h-16 bg-blue-500 rounded-full mb-4">
            <Timer className="text-white" size={32} />
          </div>
          <h1 className="text-3xl font-bold text-gray-800 mb-2">Rest Timer</h1>
          <p className="text-gray-600">Take your breaks seriously!</p>
        </div>

        {activeTimer === null ? (
          <div className="space-y-4">
            <p className="text-center text-gray-600 mb-6 font-medium">
              Choose your rest period:
            </p>
            {timerButtons.map((btn) => (
              <button
                key={btn.seconds}
                onClick={() => startTimer(btn.seconds)}
                className={`w-full bg-gradient-to-r ${btn.color} text-white rounded-xl p-6 shadow-lg hover:shadow-xl transform hover:scale-105 transition-all`}
              >
                <div className="text-2xl font-bold mb-1">{btn.label}</div>
                <div className="text-sm opacity-90">{btn.description}</div>
              </button>
            ))}
          </div>
        ) : (
          <div className="bg-white rounded-2xl shadow-xl p-8">
            <div className="text-center mb-8">
              <div className="text-7xl font-bold text-gray-800 mb-4 font-mono">
                {formatTime(timeLeft)}
              </div>
              <div
                className={`text-lg font-medium ${
                  isRunning ? 'text-blue-600' : 'text-gray-500'
                }`}
              >
                {isRunning ? 'Rest in progress...' : 'Paused'}
              </div>
            </div>

            <div className="relative mb-6">
              <div className="w-full h-3 bg-gray-200 rounded-full overflow-hidden">
                <div
                  className="h-full bg-gradient-to-r from-blue-500 to-blue-600 transition-all duration-1000 ease-linear"
                  style={{
                    width: `${((activeTimer - timeLeft) / activeTimer) * 100}%`,
                  }}
                />
              </div>
            </div>

            <div className="grid grid-cols-2 gap-4">
              <button
                onClick={togglePause}
                className="flex items-center justify-center gap-2 bg-blue-500 hover:bg-blue-600 text-white font-medium py-4 px-6 rounded-lg transition-colors"
              >
                {isRunning ? (
                  <>
                    <Pause size={20} />
                    Pause
                  </>
                ) : (
                  <>
                    <Play size={20} />
                    Resume
                  </>
                )}
              </button>

              <button
                onClick={resetTimer}
                className="flex items-center justify-center gap-2 bg-gray-500 hover:bg-gray-600 text-white font-medium py-4 px-6 rounded-lg transition-colors"
              >
                <RotateCcw size={20} />
                Reset
              </button>
            </div>

            <button
              onClick={() => {
                setActiveTimer(null);
                setIsRunning(false);
                setTimeLeft(0);
              }}
              className="w-full mt-4 text-gray-600 hover:text-gray-800 font-medium py-3 transition-colors"
            >
              Back to Timer Selection
            </button>
          </div>
        )}

        {timeLeft === 0 && activeTimer !== null && (
          <div className="mt-6 bg-green-100 border-2 border-green-500 rounded-xl p-6 text-center animate-pulse">
            <div className="text-3xl mb-2">🎉</div>
            <div className="text-xl font-bold text-green-800 mb-1">Rest Complete!</div>
            <div className="text-green-700">Time to crush the next set!</div>
          </div>
        )}
      </div>
    </div>
  );
}
