import { X, Share2 } from 'lucide-react';

interface RecommendationIntroProps {
  onClose: () => void;
  onStartRecommendation: () => void;
}

function RecommendationIntro({ onClose, onStartRecommendation }: RecommendationIntroProps) {
  return (
    <div className="min-h-screen bg-gray-50 flex flex-col">
      <div className="flex items-center justify-between p-4">
        <button
          onClick={onClose}
          className="p-2 hover:bg-gray-100 rounded-lg transition-colors"
        >
          <X className="w-6 h-6" />
        </button>
        <button className="p-2 hover:bg-gray-100 rounded-lg transition-colors">
          <Share2 className="w-6 h-6" />
        </button>
      </div>

      <div className="flex-1 flex flex-col items-center justify-center px-6">
        <h1 className="text-3xl font-bold text-center mb-4">
          취향에 맞게 일정을
          <br />
          추천해 드려요!
        </h1>
        <p className="text-gray-500 text-center mb-12">손쉽간에 여행 준비 끝</p>

        <div className="relative w-full max-w-md h-96 flex items-center justify-center">
          <div className="absolute top-1/4 left-1/4 transform -translate-x-1/2 bg-white rounded-2xl px-6 py-3 shadow-lg flex items-center gap-2">
            <div className="flex items-center gap-2">
              <div className="w-8 h-8 bg-green-100 rounded-full flex items-center justify-center">
                <span className="text-green-600">🌳</span>
              </div>
              <span className="font-medium">뷰가 좋아요</span>
            </div>
          </div>

          <div className="absolute top-1/3 right-1/4 bg-white rounded-2xl px-6 py-3 shadow-lg">
            <div className="flex items-center gap-2">
              <img
                src="https://images.pexels.com/photos/2901209/pexels-photo-2901209.jpeg?auto=compress&cs=tinysrgb&w=100"
                alt="지브리 파크"
                className="w-10 h-10 rounded-lg object-cover"
              />
              <div>
                <p className="font-medium text-sm">지브리 파크</p>
                <p className="text-xs text-gray-500 flex items-center gap-1">
                  <span className="text-yellow-500">⭐</span> 4.5 <span className="text-gray-400">150m</span>
                </p>
              </div>
              <span className="text-red-500 text-xl ml-2">❤️</span>
            </div>
          </div>

          <div className="w-24 h-24 bg-blue-500 rounded-full flex items-center justify-center text-white text-3xl font-bold absolute left-1/4 top-1/2">
            1
          </div>

          <div className="w-20 h-20 bg-purple-500 rounded-full flex items-center justify-center text-white text-2xl font-bold absolute left-1/3 bottom-1/4">
            2
          </div>

          <div className="w-20 h-20 bg-cyan-400 rounded-full flex items-center justify-center text-white text-2xl font-bold absolute left-1/2 top-1/3">
            3
          </div>

          <div className="w-20 h-20 bg-purple-400 rounded-full flex items-center justify-center text-white text-2xl font-bold absolute right-1/3 top-1/4">
            4
          </div>

          <div className="w-20 h-20 bg-pink-500 rounded-full flex items-center justify-center text-white text-2xl font-bold absolute right-1/4 bottom-1/3">
            6
          </div>

          <div className="absolute bottom-1/4 right-1/3 bg-white rounded-2xl px-6 py-3 shadow-lg">
            <p className="text-sm flex items-center gap-1">
              <span className="text-yellow-500">⭐</span>
              <span className="font-bold text-lg">4.8</span>
            </p>
          </div>

          <svg className="absolute inset-0 w-full h-full pointer-events-none" style={{ zIndex: -1 }}>
            <line x1="25%" y1="50%" x2="33%" y2="60%" stroke="#E0E0E0" strokeWidth="2" strokeDasharray="5,5" />
            <line x1="33%" y1="60%" x2="50%" y2="40%" stroke="#E0E0E0" strokeWidth="2" strokeDasharray="5,5" />
            <line x1="50%" y1="40%" x2="66%" y2="30%" stroke="#E0E0E0" strokeWidth="2" strokeDasharray="5,5" />
          </svg>
        </div>
      </div>

      <div className="p-6">
        <button
          onClick={onStartRecommendation}
          className="w-full bg-blue-500 hover:bg-blue-600 text-white font-bold py-4 rounded-xl transition-colors"
        >
          바로 추천받기
        </button>
      </div>
    </div>
  );
}

export default RecommendationIntro;
