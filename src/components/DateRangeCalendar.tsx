import { ChevronLeft, ChevronRight } from 'lucide-react';
import { useState, useEffect } from 'react';

interface DateRangeCalendarProps {
  startDate: string | null; // YYYY-MM-DD
  endDate: string | null; // YYYY-MM-DD
  onDateRangeSelect: (startDate: string | null, endDate: string | null) => void;
  minDate?: string; // YYYY-MM-DD
}

function DateRangeCalendar({ startDate, endDate, onDateRangeSelect, minDate }: DateRangeCalendarProps) {
  const today = new Date();
  today.setHours(0, 0, 0, 0);
  
  const [currentMonth, setCurrentMonth] = useState(() => {
    if (startDate) {
      const date = new Date(startDate);
      return new Date(date.getFullYear(), date.getMonth(), 1);
    }
    return new Date(today.getFullYear(), today.getMonth(), 1);
  });

  const [selectingStart, setSelectingStart] = useState<boolean>(!startDate);

  const minDateObj = minDate ? new Date(minDate) : today;
  minDateObj.setHours(0, 0, 0, 0);

  const year = currentMonth.getFullYear();
  const month = currentMonth.getMonth();

  const firstDayOfMonth = new Date(year, month, 1);
  const lastDayOfMonth = new Date(year, month + 1, 0);
  const daysInMonth = lastDayOfMonth.getDate();
  const startingDayOfWeek = firstDayOfMonth.getDay();

  const monthNames = [
    '1월', '2월', '3월', '4월', '5월', '6월',
    '7월', '8월', '9월', '10월', '11월', '12월'
  ];

  const dayNames = ['일', '월', '화', '수', '목', '금', '토'];

  const goToPreviousMonth = () => {
    setCurrentMonth(new Date(year, month - 1, 1));
  };

  const goToNextMonth = () => {
    setCurrentMonth(new Date(year, month + 1, 1));
  };

  const isDateDisabled = (date: Date): boolean => {
    const dateCopy = new Date(date);
    dateCopy.setHours(0, 0, 0, 0);
    return dateCopy < minDateObj;
  };

  const isToday = (date: Date): boolean => {
    return (
      date.getFullYear() === today.getFullYear() &&
      date.getMonth() === today.getMonth() &&
      date.getDate() === today.getDate()
    );
  };

  const isStartDate = (date: Date): boolean => {
    if (!startDate) return false;
    const start = new Date(startDate);
    return (
      date.getFullYear() === start.getFullYear() &&
      date.getMonth() === start.getMonth() &&
      date.getDate() === start.getDate()
    );
  };

  const isEndDate = (date: Date): boolean => {
    if (!endDate) return false;
    const end = new Date(endDate);
    return (
      date.getFullYear() === end.getFullYear() &&
      date.getMonth() === end.getMonth() &&
      date.getDate() === end.getDate()
    );
  };

  const isInRange = (date: Date): boolean => {
    if (!startDate || !endDate) return false;
    const dateCopy = new Date(date);
    dateCopy.setHours(0, 0, 0, 0);
    const start = new Date(startDate);
    start.setHours(0, 0, 0, 0);
    const end = new Date(endDate);
    end.setHours(0, 0, 0, 0);
    return dateCopy > start && dateCopy < end;
  };

  const handleDateClick = (day: number) => {
    const date = new Date(year, month, day);
    if (isDateDisabled(date)) return;

    const dateString = `${year}-${String(month + 1).padStart(2, '0')}-${String(day).padStart(2, '0')}`;

    if (selectingStart || !startDate) {
      // 시작 날짜 선택
      if (endDate && dateString > endDate) {
        // 선택한 날짜가 종료 날짜보다 나중이면 새로운 시작 날짜로 설정하고 종료 날짜 초기화
        onDateRangeSelect(dateString, null);
        setSelectingStart(false);
      } else {
        onDateRangeSelect(dateString, endDate);
        setSelectingStart(false);
      }
    } else {
      // 종료 날짜 선택
      if (dateString < startDate!) {
        // 선택한 날짜가 시작 날짜보다 이전이면 새로운 시작 날짜로 설정
        onDateRangeSelect(dateString, null);
        setSelectingStart(false);
      } else {
        onDateRangeSelect(startDate, dateString);
        setSelectingStart(true);
      }
    }
  };

  const renderDays = () => {
    const days = [];
    
    // 이전 달의 마지막 날들
    const prevMonth = new Date(year, month - 1, 0);
    const daysInPrevMonth = prevMonth.getDate();
    
    for (let i = startingDayOfWeek - 1; i >= 0; i--) {
      const day = daysInPrevMonth - i;
      days.push(
        <div
          key={`prev-${day}`}
          className="aspect-square flex items-center justify-center text-gray-300 text-sm"
        >
          {day}
        </div>
      );
    }

    // 현재 달의 날들
    for (let day = 1; day <= daysInMonth; day++) {
      const date = new Date(year, month, day);
      const disabled = isDateDisabled(date);
      const isStart = isStartDate(date);
      const isEnd = isEndDate(date);
      const inRange = isInRange(date);
      const isTodayDate = isToday(date);
      const isWeekend = date.getDay() === 0 || date.getDay() === 6;

      // 범위 스타일 계산 - 연속된 기둥처럼 보이도록
      let rangeClasses = '';
      if (inRange && !isStart && !isEnd) {
        // 이전 날짜 확인
        const prevDate = new Date(year, month, day - 1);
        const prevInRange = startDate && endDate && isInRange(prevDate);
        const prevIsStart = isStartDate(prevDate);
        
        // 다음 날짜 확인
        const nextDate = new Date(year, month, day + 1);
        const nextInRange = startDate && endDate && isInRange(nextDate);
        const nextIsEnd = isEndDate(nextDate);
        
        if (!prevInRange && !prevIsStart && !nextInRange && !nextIsEnd) {
          // 혼자만 범위에 있는 경우 (범위가 하루뿐)
          rangeClasses = 'bg-blue-100 text-blue-700 rounded-lg';
        } else if (!prevInRange && !prevIsStart) {
          // 범위의 시작 부분
          rangeClasses = 'bg-blue-100 text-blue-700 rounded-l-lg';
        } else if (!nextInRange && !nextIsEnd) {
          // 범위의 끝 부분
          rangeClasses = 'bg-blue-100 text-blue-700 rounded-r-lg';
        } else {
          // 범위의 중간 부분
          rangeClasses = 'bg-blue-100 text-blue-700';
        }
      }

      days.push(
        <button
          key={day}
          onClick={() => handleDateClick(day)}
          disabled={disabled}
          className={`aspect-square flex flex-col items-center justify-center text-sm font-medium transition-all relative ${
            disabled
              ? 'text-gray-300 cursor-not-allowed'
              : isStart
              ? 'bg-blue-500 text-white rounded-full z-10 shadow-md'
              : isEnd
              ? 'bg-blue-500 text-white rounded-full z-10 shadow-md'
              : inRange
              ? rangeClasses || 'bg-blue-100 text-blue-700'
              : isTodayDate
              ? 'text-blue-600 font-bold'
              : isWeekend
              ? 'text-red-500 hover:bg-gray-100'
              : 'text-gray-700 hover:bg-gray-100'
          }`}
        >
          {day}
          {isTodayDate && !isStart && !isEnd && (
            <span className="text-[10px] text-blue-600 mt-0.5">오늘</span>
          )}
        </button>
      );
    }

    // 다음 달의 첫 날들
    const remainingDays = 42 - days.length;
    for (let day = 1; day <= remainingDays; day++) {
      days.push(
        <div
          key={`next-${day}`}
          className="aspect-square flex items-center justify-center text-gray-300 text-sm"
        >
          {day}
        </div>
      );
    }

    return days;
  };

  return (
    <div className="bg-white rounded-lg">
      {/* 헤더 */}
      <div className="flex items-center justify-between mb-4 px-1">
        <button
          onClick={goToPreviousMonth}
          className="p-2 hover:bg-gray-100 rounded-lg transition-colors"
        >
          <ChevronLeft className="w-5 h-5 text-gray-600" />
        </button>
        <div className="text-lg font-bold text-gray-800">
          {year}년 {monthNames[month]}
        </div>
        <button
          onClick={goToNextMonth}
          className="p-2 hover:bg-gray-100 rounded-lg transition-colors"
        >
          <ChevronRight className="w-5 h-5 text-gray-600" />
        </button>
      </div>

      {/* 요일 헤더 */}
      <div className="grid grid-cols-7 gap-1 mb-2">
        {dayNames.map((day, index) => (
          <div
            key={day}
            className={`aspect-square flex items-center justify-center text-xs font-medium ${
              index === 0 ? 'text-red-500' : index === 6 ? 'text-blue-500' : 'text-gray-600'
            }`}
          >
            {day}
          </div>
        ))}
      </div>

      {/* 날짜 그리드 */}
      <div className="grid grid-cols-7 gap-0">
        {renderDays()}
      </div>
    </div>
  );
}

export default DateRangeCalendar;

