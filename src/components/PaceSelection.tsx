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
  // description 필드는 사용하지 않으므로 제거합니다.
};

// ⚠️ 대조군: 2가지 선택지만 남기고, description 필드를 제거합니다.
const paceOptions: PaceOption[] = [
  { label: '널널한 일정 선호', value: 20 },
  { label: '빼곡한 일정 선호', value: 80 },
];

function PaceSelection({ appView = false, onBack, onNext }: PaceSelectionProps) {
  // ⚠️ 초기 선택은 없도록 null로 설정 (선택 강제)
  const [selectedPace, setSelectedPace] = useState<number | null>(null); 

  const handleNext = () => {
    if (selectedPace !== null) {
      onNext(selectedPace);
    }
  };

  const isFormValid = selectedPace !== null;

  // 현재 Task 번호를 5/5로 유지
  const currentStep = 5;
  const totalSteps = 5; 

  return (
    <div className="min-h-screen bg-white flex flex-col">
      <div className="flex items-center justify-between p-4 border-b">
        <button
          onClick={onBack}
          className="p-2 hover:bg-gray-100 rounded-lg transition-colors"
        >
          <ArrowLeft className="w-6 h-6" />
        </button>
        <span className="text-sm font-medium text-blue-500">{currentStep}/{totalSteps}</span>
      </div>

      <div className="flex-1 overflow-y-auto pb-24">
        <div className="text-center py-8">
          <div className="w-20 h-20 bg-blue-100 rounded-full mx-auto mb-4 flex items-center justify-center">
            <Map className="w-10 h-10 text-blue-500" />
          </div>
          <h1 className="text-2xl font-bold mb-2">선호하는 여행 일정은?</h1>
          {/* ⚠️ 안내 문구 수정 및 중앙 정렬 */}
          <p className="text-gray-500 text-center">선택해주신 스타일로 일정을 만들어드려요.</p>
        </div>

        <div className="px-4 space-y-4 max-w-md mx-auto">
          <div className="space-y-3">
            {paceOptions.map((option) => {
                  const isSelected = selectedPace === option.value;
                  return (
                  <button
                    key={option.value}
                    onClick={() => setSelectedPace(option.value)}
                    // ⚠️ 버튼 스타일: 파란 테두리, 중앙 정렬
                    className={`w-full py-6 px-4 rounded-xl text-center transition-all border-2 ${
                      isSelected
                        ? 'bg-gray-100 text-gray-900 border-blue-500 shadow-sm'
                        : 'bg-gray-100 text-gray-700 hover:bg-gray-200 border-gray-100'
                    }`}
                  >
                    <div className="flex items-center justify-center mb-1">
                      <span className={`font-bold text-lg ${
                        isSelected ? 'text-gray-900' : 'text-gray-900'
                      }`}>
                        {option.label}
                      </span>
                    </div>
                  </button>
                );
              })}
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
          disabled={!isFormValid}
          className={`w-full py-4 rounded-xl font-bold transition-all ${
            isFormValid
              ? 'bg-blue-500 text-white hover:bg-blue-600' // 다음 버튼 파란색 유지
              : 'bg-gray-300 text-gray-400 cursor-not-allowed'
          }`}
        >
          다음
        </button>
      </div>
    </div>
  );
}

export default PaceSelection;