import { ArrowLeft, DollarSign, Calendar, Home, Plane, Train } from 'lucide-react';
import { useState } from 'react';

interface AdditionalInputProps {
  appView?: boolean;
  onBack: () => void;
  onNext: (data: AdditionalInputData) => void;
}

export interface AdditionalInputData {
  budget: {
    daily: number | null;
    total: number | null;
    averageMeal: number | null;
  };
  accommodation: {
    hasAccommodation: boolean;
    location: string;
    needsToMove: boolean;
  };
  travelDates: {
    startDate: string;
    endDate: string;
    weekdays: string[];
  };
  transportation: {
    type: 'rental' | 'public' | 'mixed';
    flightDeparture?: string;
    flightArrival?: string;
  };
}

function AdditionalInput({ appView = false, onBack, onNext }: AdditionalInputProps) {
  const [budget, setBudget] = useState({
    daily: null as number | null,
    total: null as number | null,
    averageMeal: null as number | null,
  });
  const [accommodation, setAccommodation] = useState({
    hasAccommodation: false,
    location: '',
    needsToMove: false,
  });
  const [transportation, setTransportation] = useState<{
    type: 'rental' | 'public' | 'mixed';
    flightDeparture?: string;
    flightArrival?: string;
  }>({
    type: 'public',
  });

  const handleNext = () => {
    const data: AdditionalInputData = {
      budget,
      accommodation,
      travelDates: {
        startDate: '',
        endDate: '',
        weekdays: [],
      },
      transportation,
    };
    onNext(data);
  };

  const canProceed = true; // 선택사항이므로 항상 진행 가능

  return (
    <div className="min-h-screen bg-white flex flex-col">
      <div className="flex items-center justify-between p-4 border-b">
        <button
          onClick={onBack}
          className="p-2 hover:bg-gray-100 rounded-lg transition-colors"
        >
          <ArrowLeft className="w-6 h-6" />
        </button>
        <span className="text-sm font-medium text-blue-500">추가 정보 (선택)</span>
      </div>

      <div className="flex-1 overflow-y-auto pb-24">
        <div className="px-4 py-6 space-y-6">
          {/* 예산 입력 */}
          <div>
            <div className="flex items-center gap-2 mb-4">
              <DollarSign className="w-5 h-5 text-blue-500" />
              <h2 className="text-xl font-bold">예산 설정</h2>
            </div>
            <div className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  하루 평균 예산 (원)
                </label>
                <input
                  type="number"
                  value={budget.daily || ''}
                  onChange={(e) =>
                    setBudget({ ...budget, daily: e.target.value ? Number(e.target.value) : null })
                  }
                  placeholder="예: 100000"
                  className="w-full px-4 py-3 rounded-lg border border-gray-300 focus:outline-none focus:ring-2 focus:ring-blue-500"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  총 예산 (원)
                </label>
                <input
                  type="number"
                  value={budget.total || ''}
                  onChange={(e) =>
                    setBudget({ ...budget, total: e.target.value ? Number(e.target.value) : null })
                  }
                  placeholder="예: 500000"
                  className="w-full px-4 py-3 rounded-lg border border-gray-300 focus:outline-none focus:ring-2 focus:ring-blue-500"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  평균 식비 (원)
                </label>
                <input
                  type="number"
                  value={budget.averageMeal || ''}
                  onChange={(e) =>
                    setBudget({
                      ...budget,
                      averageMeal: e.target.value ? Number(e.target.value) : null,
                    })
                  }
                  placeholder="예: 20000"
                  className="w-full px-4 py-3 rounded-lg border border-gray-300 focus:outline-none focus:ring-2 focus:ring-blue-500"
                />
              </div>
            </div>
          </div>

          {/* 숙소 정보 */}
          <div>
            <div className="flex items-center gap-2 mb-4">
              <Home className="w-5 h-5 text-blue-500" />
              <h2 className="text-xl font-bold">숙소 정보</h2>
            </div>
            <div className="space-y-4">
              <div className="flex items-center gap-2">
                <input
                  type="checkbox"
                  id="hasAccommodation"
                  checked={accommodation.hasAccommodation}
                  onChange={(e) =>
                    setAccommodation({ ...accommodation, hasAccommodation: e.target.checked })
                  }
                  className="w-5 h-5"
                />
                <label htmlFor="hasAccommodation" className="text-sm font-medium">
                  숙소 예약 완료
                </label>
              </div>
              {accommodation.hasAccommodation && (
                <>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      숙소 위치
                    </label>
                    <input
                      type="text"
                      value={accommodation.location}
                      onChange={(e) =>
                        setAccommodation({ ...accommodation, location: e.target.value })
                      }
                      placeholder="예: 도심, 공항 근처"
                      className="w-full px-4 py-3 rounded-lg border border-gray-300 focus:outline-none focus:ring-2 focus:ring-blue-500"
                    />
                  </div>
                  <div className="flex items-center gap-2">
                    <input
                      type="checkbox"
                      id="needsToMove"
                      checked={accommodation.needsToMove}
                      onChange={(e) =>
                        setAccommodation({ ...accommodation, needsToMove: e.target.checked })
                      }
                      className="w-5 h-5"
                    />
                    <label htmlFor="needsToMove" className="text-sm font-medium">
                      숙소 이동 예정 (여러 곳 숙박)
                    </label>
                  </div>
                </>
              )}
            </div>
          </div>

          {/* 이동 수단 */}
          <div>
            <div className="flex items-center gap-2 mb-4">
              <Train className="w-5 h-5 text-blue-500" />
              <h2 className="text-xl font-bold">이동 수단</h2>
            </div>
            <div className="space-y-3">
              <button
                onClick={() => setTransportation({ ...transportation, type: 'public' })}
                className={`w-full py-3 px-4 rounded-lg text-left transition-all ${
                  transportation.type === 'public'
                    ? 'bg-blue-500 text-white'
                    : 'bg-gray-50 text-gray-700 hover:bg-gray-100'
                }`}
              >
                대중교통 (지하철, 버스)
              </button>
              <button
                onClick={() => setTransportation({ ...transportation, type: 'rental' })}
                className={`w-full py-3 px-4 rounded-lg text-left transition-all ${
                  transportation.type === 'rental'
                    ? 'bg-blue-500 text-white'
                    : 'bg-gray-50 text-gray-700 hover:bg-gray-100'
                }`}
              >
                렌터카
              </button>
              <button
                onClick={() => setTransportation({ ...transportation, type: 'mixed' })}
                className={`w-full py-3 px-4 rounded-lg text-left transition-all ${
                  transportation.type === 'mixed'
                    ? 'bg-blue-500 text-white'
                    : 'bg-gray-50 text-gray-700 hover:bg-gray-100'
                }`}
              >
                혼합
              </button>
            </div>
            <div className="mt-4 space-y-3">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  비행기 출발 시간
                </label>
                <input
                  type="time"
                  value={transportation.flightDeparture || ''}
                  onChange={(e) =>
                    setTransportation({ ...transportation, flightDeparture: e.target.value })
                  }
                  className="w-full px-4 py-3 rounded-lg border border-gray-300 focus:outline-none focus:ring-2 focus:ring-blue-500"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  비행기 도착 시간
                </label>
                <input
                  type="time"
                  value={transportation.flightArrival || ''}
                  onChange={(e) =>
                    setTransportation({ ...transportation, flightArrival: e.target.value })
                  }
                  className="w-full px-4 py-3 rounded-lg border border-gray-300 focus:outline-none focus:ring-2 focus:ring-blue-500"
                />
              </div>
            </div>
          </div>
        </div>
      </div>

      <div
        className={`p-4 bg-white border-t fixed bottom-0 ${
          appView ? 'left-1/2 -translate-x-1/2 w-full max-w-md' : 'left-0 right-0'
        }`}
      >
        <button
          onClick={handleNext}
          className="w-full py-4 rounded-xl font-bold transition-all bg-blue-500 text-white hover:bg-blue-600"
        >
          다음
        </button>
      </div>
    </div>
  );
}

export default AdditionalInput;

