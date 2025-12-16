import { ArrowLeft, Clock } from 'lucide-react';
import { useState } from 'react';

// 원본 DurationData 인터페이스를 그대로 유지합니다.
export interface DurationData {
  departureDate: string; // YYYY-MM-DD
  departureTime: string; // HH:mm (호환성을 위해 유지, 기본값 사용)
  arrivalDate: string; // YYYY-MM-DD
  arrivalTime: string; // HH:mm (호환성을 위해 유지, 기본값 사용)
}

interface DurationSelectionProps {
  appView?: boolean;
  onBack: () => void;
  onNext: (data: DurationData) => void;
}

// ⚠️ 대조군: 고정된 기간 선택지 목록
const predefinedDurations = [
  { label: '당일치기', days: 1 },
  { label: '1박 2일', days: 2 },
  { label: '2박 3일', days: 3 },
  { label: '3박 4일', days: 4 },
  { label: '4박 5일', days: 5 },
  { label: '5박 6일', days: 6 },
];

function DurationSelection({ appView = false, onBack, onNext }: DurationSelectionProps) {
  const [selectedDays, setSelectedDays] = useState<number | null>(null);

  const handleDurationSelect = (days: number) => {
    setSelectedDays(days);
  };

  const handleNext = () => {
    if (selectedDays !== null) {
      // 대조군: 날짜를 임시로 생성하여 DurationData 형태를 강제로 유지 (Task 측정 호환성 유지)
      const today = new Date().toISOString().split('T')[0];
      const arrivalDateObj = new Date();
      // selectedDays는 (숙박 수 + 1)이므로, 도착 날짜 계산
      arrivalDateObj.setDate(arrivalDateObj.getDate() + selectedDays - 1); 
      const arrivalDate = arrivalDateObj.toISOString().split('T')[0];
      
      const data: DurationData = {
        departureDate: today,
        departureTime: '00:00', // 기본값
        arrivalTime: '00:00', // 기본값
        arrivalDate: arrivalDate,
      };
      onNext(data);
    }
  };

  const isFormValid = selectedDays !== null;

  // 현재 Task 번호를 2/5로 유지
  const currentStep = 2;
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
        <div className="text-center py-6">
          <div className="w-20 h-20 bg-blue-100 rounded-full mx-auto mb-4 flex items-center justify-center">
            <Clock className="w-10 h-10 text-blue-500" />
          </div>
          <h1 className="text-2xl font-bold mb-2">여행 기간은?</h1>
          <p className="text-gray-500">원하는 여행 기간을 선택해 주세요.</p>
        </div>

        <div className="px-6 max-w-md mx-auto"> 
          
          <div className="mt-6"> 
            
            <div className="grid grid-cols-2 gap-3">
              {predefinedDurations.map((duration) => {
                 const isSelected = selectedDays === duration.days;
                 return (
                    <button
                        key={duration.label}
                        onClick={() => handleDurationSelect(duration.days)}
                        // ⚠️ 선택 시 파란 테두리 적용 (배경은 회색 유지)
                        className={`py-4 px-2 rounded-xl text-center font-medium transition-all border-2 ${
                            isSelected
                                ? 'bg-gray-100 text-gray-900 border-blue-500 shadow-sm' 
                                : 'bg-gray-100 text-gray-700 hover:bg-gray-200 border-gray-100' 
                        }`}
                    >
                        {duration.label}
                    </button>
                 )
              })}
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
          disabled={!isFormValid}
          className={`w-full py-4 rounded-xl font-bold transition-all ${
            isFormValid
              ? 'bg-blue-500 text-white hover:bg-blue-600' // ⚠️ 다음 버튼 파란색 적용
              : 'bg-gray-300 text-gray-500 cursor-not-allowed'
          }`}
        >
          다음
        </button>
      </div>
    </div>
  );
}

export default DurationSelection;