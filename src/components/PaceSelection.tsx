import { ArrowLeft, Map } from 'lucide-react';
import { useState } from 'react';

interface PaceSelectionProps {
  appView?: boolean;
  onBack: () => void;
  onNext: (paceValue: number) => void;
}

type PaceOption = {
  label: string;
  value: number;
  description: string;
};

const paceOptions: PaceOption[] = [
  { label: '매우 여유로운', value: 20, description: '하루 2-3개 장소, 충분한 휴식 시간' },
  { label: '조금 여유로운', value: 40, description: '하루 3-4개 장소, 여유로운 이동' },
  { label: '적당한', value: 50, description: '하루 4-5개 장소, 균형잡힌 일정' },
  { label: '조금 빡빡한', value: 70, description: '하루 5-6개 장소, 최적화된 동선' },
  { label: '매우 빡빡한', value: 90, description: '하루 6-8개 장소, 효율적인 일정' },
];

function PaceSelection({ appView = false, onBack, onNext }: PaceSelectionProps) {
  const [selectedPace, setSelectedPace] = useState<number>(50); // 기본값: 적당한

  const handleNext = () => {
    onNext(selectedPace);
  };

  return (
    <div className="min-h-screen bg-white flex flex-col">
      <div className="flex items-center justify-between p-4 border-b">
        <button
          onClick={onBack}
          className="p-2 hover:bg-gray-100 rounded-lg transition-colors"
        >
          <ArrowLeft className="w-6 h-6" />
        </button>
        <span className="text-sm font-medium text-blue-500">6/6</span>
      </div>

      <div className="flex-1 overflow-y-auto pb-24">
        <div className="text-center py-8">
          <div className="w-20 h-20 bg-blue-100 rounded-full mx-auto mb-4 flex items-center justify-center">
            <Map className="w-10 h-10 text-blue-500" />
          </div>
          <h1 className="text-2xl font-bold mb-2">선호하는 여행 일정은?</h1>
          <p className="text-gray-500">원하는 일정의 여유도를 선택해주세요.</p>
        </div>

        <div className="px-4 space-y-4 max-w-md mx-auto">
          <div className="space-y-3">
            {paceOptions.map((option) => (
              <button
                key={option.value}
                onClick={() => setSelectedPace(option.value)}
                className={`w-full p-4 rounded-xl text-left transition-all ${
                  selectedPace === option.value
                    ? 'bg-blue-500 text-white shadow-md'
                    : 'bg-gray-50 text-gray-700 hover:bg-gray-100'
                }`}
              >
                <div className="flex items-center justify-between mb-1">
                  <span className={`font-bold text-lg ${
                    selectedPace === option.value ? 'text-white' : 'text-gray-900'
                  }`}>
                    {option.label}
                  </span>
                  {selectedPace === option.value && (
                    <span className="text-white text-sm">✓</span>
                  )}
                </div>
                <p className={`text-sm ${
                  selectedPace === option.value ? 'text-blue-50' : 'text-gray-500'
                }`}>
                  {option.description}
                </p>
              </button>
            ))}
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

export default PaceSelection;


