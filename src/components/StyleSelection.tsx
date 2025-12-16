import { ArrowLeft, Camera } from 'lucide-react';
import { useState } from 'react';

interface StyleSelectionProps {
  appView?: boolean;
  onBack: () => void;
  onNext: (styles: string[]) => void;
}

// ⚠️ 원본의 메인 스타일만 사용하고, 상세 테마(detailedThemes) 로직은 제거합니다.
const travelStyles = [
  '체험·액티비티',
  'SNS 핫플레이스',
  '자연과 함께',
  '유명 관광지는 필수',
  '여유롭게 힐링',
  '문화·예술·역사',
  '여행지 느낌 물씬',
  '쇼핑은 열정적으로',
  '관광보다 먹방',
];

function StyleSelection({ appView = false, onBack, onNext }: StyleSelectionProps) {
  // ⚠️ 상태를 단순한 string[]으로만 유지
  const [selectedStyles, setSelectedStyles] = useState<string[]>([]); 

  // ⚠️ 단순 토글 로직만 사용 (하위 테마 처리 로직 제거)
  const toggleStyle = (style: string) => {
    setSelectedStyles((prev) =>
      prev.includes(style) ? prev.filter((s) => s !== style) : [...prev, style]
    );
  };

  const handleNext = () => {
    // 선택된 스타일만 있다면 바로 진행 가능
    if (selectedStyles.length > 0) {
      onNext(selectedStyles);
    }
  };

  const isFormValid = selectedStyles.length > 0;

  // 현재 Task 번호를 4/5로 조정
  const currentStep = 4;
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
            <Camera className="w-10 h-10 text-blue-500" />
          </div>
          <h1 className="text-2xl font-bold mb-2">내가 선호하는 여행 스타일은?</h1>
          <p className="text-gray-500">다중 선택이 가능해요.</p> {/* ⚠️ "(세부 분류 제거)" 문구 삭제 */}
        </div>

        <div className="px-6 space-y-4">
          
          <div className="grid grid-cols-2 gap-3 max-w-md mx-auto">
            {travelStyles.map((style) => {
              const isSelected = selectedStyles.includes(style);
              
              return (
                <button
                  key={style}
                  onClick={() => toggleStyle(style)}
                  // ⚠️ 선택 시 파란 테두리 적용 (배경은 회색 유지)
                  className={`py-4 px-4 rounded-xl text-center font-medium transition-all border-2 ${
                    isSelected
                      ? 'bg-gray-100 text-gray-900 border-blue-500 shadow-sm'
                      : 'bg-gray-100 text-gray-700 hover:bg-gray-200 border-gray-100'
                  }`}
                >
                  {style}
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

export default StyleSelection;