import { ArrowLeft, Users } from 'lucide-react';
import { useState } from 'react';

interface CompanionSelectionProps {
  appView?: boolean;
  onBack: () => void;
  onNext: (companion: string) => void;
}

const companions = ['혼자', '친구와', '연인과', '배우자와', '아이와', '부모님과', '기타'];

function CompanionSelection({ appView = false, onBack, onNext }: CompanionSelectionProps) {
  // ⚠️ 상태를 단일 선택(string | null)에서 다중 선택(string[])으로 변경 (기존 로직 유지)
  const [selectedCompanions, setSelectedCompanions] = useState<string[]>([]);

  // ⚠️ 다중 선택을 처리하는 핸들러로 변경 (기존 로직 유지)
  const handleCompanionToggle = (companion: string) => {
    setSelectedCompanions(prev => 
      prev.includes(companion)
        ? prev.filter(c => c !== companion) // 이미 선택된 경우 제거
        : [...prev, companion] // 새로운 선택 추가
    );
  };

  const handleNext = () => {
    if (selectedCompanions.length > 0) {
      // ⚠️ 다중 선택 결과를 쉼표로 연결된 문자열로 onNext에 전달 (기존 로직 유지)
      onNext(selectedCompanions.join(', '));
    }
  };

  const isFormValid = selectedCompanions.length > 0;

  // 현재 Task 번호를 3/5로 조정
  const currentStep = 3;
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
            <Users className="w-10 h-10 text-blue-500" />
          </div>
          <h1 className="text-2xl font-bold mb-2">누구와 떠나나요?</h1>
          <p className="text-gray-500">다중 선택이 가능합니다.</p>
        </div>

        <div className="px-6 space-y-4">
          <div className="grid grid-cols-2 gap-3 max-w-md mx-auto">
            {companions.map((item) => {
                    const isSelected = selectedCompanions.includes(item);
                    return (
                        <button
                            key={item}
                            onClick={() => handleCompanionToggle(item)}
                            // ⚠️ 선택 시 파란 테두리 적용 (배경은 회색 유지)
                            className={`py-4 px-4 rounded-xl text-center font-medium transition-all border-2 ${
                                isSelected
                                    ? 'bg-gray-100 text-gray-900 border-blue-500 shadow-sm' 
                                    : 'bg-gray-100 text-gray-700 hover:bg-gray-200 border-gray-100' 
                            }`}
                        >
                            {item}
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
              ? 'bg-blue-500 text-white hover:bg-blue-600' // ⚠️ 다음 버튼 파란색 적용
              : 'bg-gray-300 text-gray-400 cursor-not-allowed'
          }`}
        >
          다음
        </button>
      </div>
    </div>
  );
}

export default CompanionSelection;