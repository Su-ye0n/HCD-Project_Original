import { ArrowLeft, Calendar as CalendarIcon } from 'lucide-react';
import { useState } from 'react';
import Calendar from './Calendar';

interface DurationSelectionProps {
  appView?: boolean;
  onBack: () => void;
  onNext: (data: DurationData) => void;
}

export interface DurationData {
  departureDate: string; // YYYY-MM-DD
  departureTime: string; // HH:mm
  arrivalDate: string; // YYYY-MM-DD
  arrivalTime: string; // HH:mm
}

function DurationSelection({ appView = false, onBack, onNext }: DurationSelectionProps) {
  const [departureDate, setDepartureDate] = useState<string>('');
  const [departureTime, setDepartureTime] = useState<string>('');
  const [arrivalDate, setArrivalDate] = useState<string>('');
  const [arrivalTime, setArrivalTime] = useState<string>('');

  const handleNext = () => {
    if (departureDate && departureTime && arrivalDate && arrivalTime) {
      const data: DurationData = {
        departureDate,
        departureTime,
        arrivalDate,
        arrivalTime,
      };
      onNext(data);
    }
  };

  const isFormValid = departureDate && departureTime && arrivalDate && arrivalTime;

  // 오늘 날짜를 기본값으로 설정
  const today = new Date().toISOString().split('T')[0];
  const minDate = today;

  // 도착 날짜는 출발 날짜 이후여야 함
  const minArrivalDate = departureDate || today;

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

        <div className="px-4 space-y-6 max-w-md mx-auto">
          {/* 출발 날짜 및 시간 */}
          <div className="bg-gray-50 rounded-2xl p-4">
            <div className="flex items-center gap-2 mb-4">
              <CalendarIcon className="w-5 h-5 text-blue-500" />
              <h2 className="text-lg font-bold">출발</h2>
            </div>
            <div className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-3">날짜</label>
                <Calendar
                  selectedDate={departureDate}
                  onDateSelect={setDepartureDate}
                  minDate={minDate}
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">시간</label>
                <input
                  type="time"
                  value={departureTime}
                  onChange={(e) => setDepartureTime(e.target.value)}
                  className="w-full px-4 py-3 rounded-lg border border-gray-300 focus:outline-none focus:ring-2 focus:ring-blue-500 bg-white"
                />
              </div>
            </div>
          </div>

          {/* 도착 날짜 및 시간 */}
          <div className="bg-gray-50 rounded-2xl p-4">
            <div className="flex items-center gap-2 mb-4">
              <CalendarIcon className="w-5 h-5 text-blue-500" />
              <h2 className="text-lg font-bold">도착</h2>
            </div>
            <div className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-3">날짜</label>
                <Calendar
                  selectedDate={arrivalDate}
                  onDateSelect={setArrivalDate}
                  minDate={minArrivalDate}
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">시간</label>
                <input
                  type="time"
                  value={arrivalTime}
                  onChange={(e) => setArrivalTime(e.target.value)}
                  className="w-full px-4 py-3 rounded-lg border border-gray-300 focus:outline-none focus:ring-2 focus:ring-blue-500 bg-white"
                />
              </div>
            </div>
          </div>

          {/* 선택된 정보 요약 */}
          {isFormValid && (
            <div className="bg-green-50 rounded-2xl p-4 border border-green-200">
              <h3 className="font-bold text-green-900 mb-2">선택된 여행 기간</h3>
              <div className="text-sm text-green-700 space-y-1">
                <div>
                  출발: {departureDate} {departureTime}
                </div>
                <div>
                  도착: {arrivalDate} {arrivalTime}
                </div>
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
