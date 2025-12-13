import { ArrowLeft, Calendar as CalendarIcon } from 'lucide-react';
import { useState } from 'react';
import DateRangeCalendar from './DateRangeCalendar';

interface DurationSelectionProps {
  appView?: boolean;
  onBack: () => void;
  onNext: (data: DurationData) => void;
}

export interface DurationData {
  departureDate: string; // YYYY-MM-DD
  departureTime: string; // HH:mm (호환성을 위해 유지, 기본값 사용)
  arrivalDate: string; // YYYY-MM-DD
  arrivalTime: string; // HH:mm (호환성을 위해 유지, 기본값 사용)
}

function DurationSelection({ appView = false, onBack, onNext }: DurationSelectionProps) {
  const [departureDate, setDepartureDate] = useState<string | null>(null);
  const [arrivalDate, setArrivalDate] = useState<string | null>(null);

  const handleDateRangeSelect = (startDate: string | null, endDate: string | null) => {
    setDepartureDate(startDate);
    setArrivalDate(endDate);
  };

  const handleNext = () => {
    if (departureDate && arrivalDate) {
      const data: DurationData = {
        departureDate,
        departureTime: '00:00', // 기본값
        arrivalDate,
        arrivalTime: '00:00', // 기본값
      };
      onNext(data);
    }
  };

  const isFormValid = departureDate && arrivalDate;

  // 오늘 날짜를 기본값으로 설정
  const today = new Date().toISOString().split('T')[0];
  const minDate = today;

  return (
    <div className="min-h-screen bg-white flex flex-col">
      <div className="flex items-center justify-between p-4 border-b">
        <button
          onClick={onBack}
          className="p-2 hover:bg-gray-100 rounded-lg transition-colors"
        >
          <ArrowLeft className="w-6 h-6" />
        </button>
        <span className="text-sm font-medium text-blue-500">2/6</span>
      </div>

      <div className="flex-1 overflow-y-auto pb-24">
        <div className="text-center py-6">
          <div className="w-20 h-20 bg-blue-100 rounded-full mx-auto mb-4 flex items-center justify-center">
            <CalendarIcon className="w-10 h-10 text-blue-500" />
          </div>
          <h1 className="text-2xl font-bold mb-2">여행 기간은?</h1>
          <p className="text-gray-500">출발과 도착 날짜를 선택해 주세요.</p>
        </div>

        <div className="px-4 max-w-md mx-auto">
          {/* 날짜 범위 선택 달력 */}
          <DateRangeCalendar
            startDate={departureDate}
            endDate={arrivalDate}
            onDateRangeSelect={handleDateRangeSelect}
            minDate={minDate}
          />

          {/* 선택된 정보 요약 */}
          {isFormValid && (
            <div className="mt-6 bg-blue-50 rounded-2xl p-4 border border-blue-200">
              <h3 className="font-bold text-blue-900 mb-2">선택된 여행 기간</h3>
              <div className="text-sm text-blue-700 space-y-1">
                <div>
                  출발: {departureDate}
                </div>
                <div>
                  도착: {arrivalDate}
                </div>
                {departureDate && arrivalDate && (
                  <div className="mt-2 pt-2 border-t border-blue-200">
                    총 {Math.ceil((new Date(arrivalDate).getTime() - new Date(departureDate).getTime()) / (1000 * 60 * 60 * 24)) + 1}일
                  </div>
                )}
              </div>
            </div>
          )}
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
              ? 'bg-blue-500 text-white hover:bg-blue-600'
              : 'bg-gray-200 text-gray-400 cursor-not-allowed'
          }`}
        >
          다음
        </button>
      </div>
    </div>
  );
}

export default DurationSelection;
