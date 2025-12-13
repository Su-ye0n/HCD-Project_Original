import { X, Clock, MapPin, Star, Lock } from 'lucide-react';

interface ItineraryComparisonProps {
  itineraries: ItineraryOption[];
  onSelect: (index: number) => void;
  onClose: () => void;
}

export interface ItineraryOption {
  id: string;
  title: string;
  placesCount: number;
  totalTravelTime: number; // 분
  totalDistance: number; // km
  averageRating: number;
  lockedPlaces: number;
  preview: string[];
}

function ItineraryComparison({ itineraries, onSelect, onClose }: ItineraryComparisonProps) {
  return (
    <div className="flex-1 bg-gray-50 flex flex-col overflow-hidden">
      <div className="flex items-center justify-between p-4 bg-white border-b">
        <h2 className="text-xl font-bold">일정 비교</h2>
        <button
          onClick={onClose}
          className="p-2 hover:bg-gray-100 rounded-lg transition-colors"
        >
          <X className="w-6 h-6" />
        </button>
      </div>

      <div className="flex-1 overflow-y-auto p-4">
        <div className="space-y-4 max-w-4xl mx-auto">
          {itineraries.map((itinerary, index) => (
            <div
              key={itinerary.id}
              className="bg-white rounded-2xl shadow-sm border p-6 hover:shadow-md transition-shadow cursor-pointer"
              onClick={() => onSelect(index)}
            >
              <div className="flex items-start justify-between mb-4">
                <div>
                  <h3 className="text-lg font-bold mb-1">{itinerary.title}</h3>
                  <div className="flex flex-wrap gap-2 mt-2">
                    {itinerary.preview.map((place, i) => (
                      <span
                        key={i}
                        className="text-xs bg-gray-100 text-gray-600 px-2 py-1 rounded"
                      >
                        {place}
                      </span>
                    ))}
                  </div>
                </div>
                <div className="flex items-center gap-1 text-yellow-500">
                  <Star className="w-4 h-4 fill-current" />
                  <span className="font-medium">{itinerary.averageRating.toFixed(1)}</span>
                </div>
              </div>

              <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mt-4">
                <div className="flex items-center gap-2">
                  <MapPin className="w-4 h-4 text-gray-400" />
                  <div>
                    <div className="text-xs text-gray-500">장소 수</div>
                    <div className="font-medium">{itinerary.placesCount}개</div>
                  </div>
                </div>
                <div className="flex items-center gap-2">
                  <Clock className="w-4 h-4 text-gray-400" />
                  <div>
                    <div className="text-xs text-gray-500">이동 시간</div>
                    <div className="font-medium">{itinerary.totalTravelTime}분</div>
                  </div>
                </div>
                <div className="flex items-center gap-2">
                  <MapPin className="w-4 h-4 text-gray-400" />
                  <div>
                    <div className="text-xs text-gray-500">총 거리</div>
                    <div className="font-medium">{itinerary.totalDistance.toFixed(1)}km</div>
                  </div>
                </div>
                {itinerary.lockedPlaces > 0 && (
                  <div className="flex items-center gap-2">
                    <Lock className="w-4 h-4 text-orange-400" />
                    <div>
                      <div className="text-xs text-gray-500">고정 장소</div>
                      <div className="font-medium">{itinerary.lockedPlaces}개</div>
                    </div>
                  </div>
                )}
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

export default ItineraryComparison;

