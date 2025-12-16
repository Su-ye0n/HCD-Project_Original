import { X, Share2, MapPin, Clock, Users, Settings, CheckCircle, Heart, RotateCcw } from 'lucide-react';
import { useState, useEffect, useRef, useCallback } from 'react';
import ItineraryComparison, { ItineraryOption } from './ItineraryComparison';
import { DurationData } from './DurationSelection';
import { BudgetData } from './BudgetSelection';

// App.tsx에서 전달하는 새로운 props를 반영하도록 인터페이스 확장
interface ItineraryResultProps {
  city: string;
  duration: DurationData | null;
  budget: BudgetData | null;
  companion: string;
  styles: string[];
  pace: number;
  onClose: () => void;
  onBackToOptions?: () => void;
  onTaskComplete: (taskName: string, clicks: number) => void;
  taskTimes: Map<string, number>;
  taskClicks: Map<string, number>;
}

interface Place {
  id: string;
  order: number;
  title: string;
  category: string;
  description: string; // 추천 이유(설명)로 사용
  recommend: string; // 카드에 표시되는 파란색 추천 텍스트로 고정 ('추천')
  image?: string;
  thumbnail?: string;
  transportation?: {
    type: 'walk' | 'subway' | 'bus' | 'taxi' | 'rental';
    duration?: number;
  };
  travelTime?: number; // 분 단위
  distance?: number; // km
  locked?: boolean;
  aiReason?: string;
  stats?: {
    ageGroup?: string;
    satisfaction?: number;
    savedCount?: number;
  };
}

function ItineraryResult({
  city = '',
  duration,
  budget,
  companion = '',
  styles = [],
  pace = 50,
  onClose,
  onBackToOptions,
  onTaskComplete, // App.tsx에서 받음
  taskTimes, 
  taskClicks, 
}: ItineraryResultProps) {
  
  // -----------------------------------------------------------
  // 1. Task 측정 상태 및 핸들러 정의 (Task 측정 로직은 유지)
  // -----------------------------------------------------------
  const [currentTaskPhase, setCurrentTaskPhase] = useState<'Task 2' | 'Task 3-1' | 'Task 3-2'>('Task 2');
  const [task2ClickCount, setTask2ClickCount] = useState<number>(0);
  const [task3_1ClickCount, setTask3_1ClickCount] = useState<number>(0);
  const [task3_2ClickCount, setTask3_2ClickCount] = useState<number>(0);
  const [editingMode, setEditingMode] = useState<boolean>(false); 
  
  // Task 4: 새로운 추천 인덱스 (0: 초기 추천, 1: 변경된 추천)
  const [currentRecommendationIndex, setCurrentRecommendationIndex] = useState<number>(0); 
  
  // 클릭 이벤트 추적 함수 (Task 2 및 Task 3 진행 중 발생하는 모든 클릭)
  const handleAnyClick = useCallback((event: MouseEvent) => {
    const target = event.target as HTMLElement;
    if (target.closest('.task-button-control')) return;

    if (currentTaskPhase === 'Task 2') {
      setTask2ClickCount(prev => prev + 1);
    } else if (currentTaskPhase === 'Task 3-1') {
      setTask3_1ClickCount(prev => prev + 1);
    } else if (currentTaskPhase === 'Task 3-2') {
      setTask3_2ClickCount(prev => prev + 1);
    }
  }, [currentTaskPhase]);

  // Task 2 완료 및 Task 3 시작 버튼 핸들러
  const handleTask2Complete = () => {
    if (currentTaskPhase === 'Task 2') {
      onTaskComplete('Task 2', task2ClickCount + 1); // Task 2 완료 (상단 버튼 클릭 포함)
      setCurrentTaskPhase('Task 3-1'); // Task 3-1 단계로 진입하여 Task 3 측정 시작
      alert('Task 2가 완료되고 Task 3이 시작됩니다. 일정을 편집한 후 [Task 3 최종 완료] 버튼을 누르세요.');
    }
  };

  // ⚠️ Task 3 최종 완료 버튼 핸들러 (T3-1과 T3-2 데이터를 한 번에 기록)
  const handleTask3Complete = () => {
      // T3-1 데이터 기록 (재추천 기능이 없으므로, T3-1 클릭 횟수만 기록)
      const t3_clicks = currentTaskPhase === 'Task 3-1' ? task3_1ClickCount + 1 : (taskClicks.get('Task 3-1 (재추천 전)') || 0) + 1;
      onTaskComplete('Task 3-1 (재추천 전)', t3_clicks); 
      
      // T3-2 데이터는 T3-1과 동일하게 기록하여 Task 3 최종 완료 시간으로 활용
      onTaskComplete('Task 3-2 (최종)', t3_clicks); 
      
      setCurrentTaskPhase('Task 2'); 
      alert('모든 Task가 최종 완료되었습니다. 실험을 종료하려면 [X] 버튼을 누르세요.');
  };
  
  // -----------------------------------------------------------
  // 2. Task 완료 결과 계산 로직 (Task 3 결과 요약 변경)
  // -----------------------------------------------------------
  const T1_NAME = 'Task 1'; 
  const T2_NAME = 'Task 2';
  const T3_FINAL_NAME = 'Task 3-2 (최종)'; // Task 3 결과를 이 이름으로 통합하여 사용
  const isTask3_2Completed = taskTimes.has(T3_FINAL_NAME); 

  const formatDuration = (ms: number) => {
    const totalSeconds = Math.floor(ms / 1000);
    const minutes = Math.floor(totalSeconds / 60);
    const seconds = totalSeconds % 60;
    if (minutes === 0) return `${seconds}초`;
    return `${minutes}분 ${seconds}초`;
  };

  const getTaskResult = (taskName: string) => {
    const durationMs = taskTimes.get(taskName) || 0; 
    const clicks = taskClicks.get(taskName) || 0;
    return { 
        time: formatDuration(durationMs), 
        clicks: clicks.toLocaleString(),
        isCompleted: taskTimes.has(taskName)
    };
  };

  // ⚠️ Task 3 결과를 Task 3 (최종)으로 단일화
  const taskResults = [
    { name: 'Task 1', key: T1_NAME },
    { name: 'Task 2', key: T2_NAME },
    { name: 'Task 3', key: T3_FINAL_NAME }, 
  ].map(task => ({
      displayName: task.name,
      ...getTaskResult(task.key)
  }));
  
  // -----------------------------------------------------------
  // 3. UI 로직 및 데이터
  // -----------------------------------------------------------
  
  useEffect(() => {
    if (currentTaskPhase === 'Task 2' || currentTaskPhase === 'Task 3-1' || currentTaskPhase === 'Task 3-2') {
      document.addEventListener('click', handleAnyClick);
    } else {
      document.removeEventListener('click', handleAnyClick);
    }
    return () => {
      document.removeEventListener('click', handleAnyClick);
    };
  }, [currentTaskPhase, handleAnyClick]);

  const getDurationDisplay = () => {
    if (!duration) return '';
    const depDate = new Date(duration.departureDate);
    const arrDate = new Date(duration.arrivalDate);
    const diffTime = arrDate.getTime() - depDate.getTime();
    const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24)); 
    
    if (diffDays === 0) return '당일치기';
    if (diffDays === 1) return '1박 2일';
    if (diffDays === 2) return '2박 3일';
    if (diffDays === 3) return '3박 4일';
    if (diffDays === 4) return '4박 5일';
    if (diffDays === 5) return '5박 6일';
    return `${diffDays - 1}박 ${diffDays}일`;
  };

  const durationDisplay = getDurationDisplay();
  
  const getTotalDays = () => {
    if (!duration) return 2; 
    const depDate = new Date(duration.departureDate);
    const arrDate = new Date(duration.arrivalDate);
    const diffTime = arrDate.getTime() - depDate.getTime();
    const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24)); 
    return Math.max(1, diffDays + 1); 
  };

  const totalDays = getTotalDays();
  
  const [selectedDay, setSelectedDay] = useState<number>(1);
  const [dayOrder, setDayOrder] = useState<number[]>(() => { return Array.from({ length: totalDays }, (_, i) => i + 1); });
  
  useEffect(() => {
    const newTotalDays = getTotalDays();
    if (newTotalDays !== dayOrder.length) {
      const newDayOrder = Array.from({ length: newTotalDays }, (_, i) => i + 1);
      setDayOrder(newDayOrder);
      if (selectedDay > newTotalDays) { setSelectedDay(1); }
    }
  }, [duration, dayOrder.length, selectedDay]);
  
  const [showMapOnly, setShowMapOnly] = useState<boolean>(false);
  const [mapExpanded, setMapExpanded] = useState<boolean>(false);

  // 새로운 추천 및 설명 문구를 매핑하는 함수 (요구사항 반영)
  const getRecommendationDetails = (placeTitle: string) => {
    const countryName = city; // '00'을 city 값으로 대체

    if (placeTitle.includes('공항')) {
      return {
        recommend: '추천', 
        description: `한국과 ${countryName}을 잇는 주요 국제공항으로 다양한 노선이 운행되고 있어요`,
      };
    } else if (placeTitle.includes('도심 쇼핑 거리')) {
      return {
        recommend: '추천',
        description: '여행 첫날, 도심의 분위기를 느끼며 가볍게 쇼핑과 산책을 즐겨보세요',
      };
    } else if (placeTitle.includes('지역 맛집')) {
      return {
        recommend: '추천',
        description: '현지인에게 사랑받는 맛집에서 여행의 피로를 풀어보세요.',
      };
    } else if (placeTitle.includes('유명 관광지')) {
      return {
        recommend: '추천',
        description: '도시의 대표적인 관광 명소를 방문해보세요',
      };
    } else if (placeTitle.includes('액티비티 체험')) {
      return {
        recommend: '추천',
        description: '현지에서만 경험할 수 있는 특별한 액티비티를 즐겨보세요.',
      };
    } else if (placeTitle.includes('저녁 식사 장소')) {
      return {
        recommend: '추천',
        description: '현지 맛을 제대로 느낄 수 있는 저녁 식사 장소입니다.',
      };
    } else if (placeTitle.includes('역사 문화 탐방')) {
      return {
        recommend: '추천',
        description: '도시의 역사와 문화를 느낄 수 있습니다.',
      };
    } else if (placeTitle.includes('자연 힐링 스팟')) {
      return {
        recommend: '추천',
        description: '자연과 함께하는 힐링 스팟에서 쉬어보세요.', // 기타 테마의 기본값 혹은 예시
      };
    } else if (placeTitle.includes('SNS 핫플레이스')) {
      return {
        recommend: '추천',
        description: '인생샷을 남길 수 있는 트렌디한 장소입니다.', // 기타 테마의 기본값 혹은 예시
      };
    } else if (placeTitle.includes('쇼핑 명소')) {
      return {
        recommend: '추천',
        description: '다양한 쇼핑을 즐길 수 있는 명소입니다.', // 기타 테마의 기본값 혹은 예시
      };
    } else if (placeTitle.includes('맛집 투어')) {
      return {
        recommend: '추천',
        description: '놓칠 수 없는 현지 음식을 맛볼 수 있습니다.', // 기타 테마의 기본값 혹은 예시
      };
    }

    return { 
      recommend: '추천', 
      description: `${placeTitle}에 대한 간단한 설명` // 기본값
    };
  };


  const generateDayItinerary = useCallback((dayNum: number, index: number): Place[] => { 
    const baseId = dayNum * 100;
    
    const createPlace = (order: number, title: string, category: string, travelTime: number = 0, distance: number = 0, type?: 'walk' | 'subway' | 'bus' | 'taxi' | 'rental', durationTime?: number): Place => {
      // 여기서 새로운 추천 문구와 설명을 가져옵니다.
      const { recommend, description } = getRecommendationDetails(title);
      return {
        id: `${baseId + order}`, order, title, category, description, recommend, 
        travelTime, distance, locked: false, 
        thumbnail: 'https://images.pexels.com/photos/208745/pexels-photo-208745.jpeg?auto=compress&cs=tinysrgb&w=200', 
        transportation: type ? { type, duration: durationTime } : undefined,
        aiReason: undefined, 
        stats: undefined, 
      };
    };
    
    // --- 📌 새로운 추천 로직 (index에 따른 장소 변경) ---
    // index 0: 초기 추천
    // index 1: 변경된 추천
    if (index === 0) {
      if (dayNum === 1) {
        return [
          createPlace(1, `${city} 공항`, '관광 명소'),
          createPlace(2, '도심 쇼핑 거리', '쇼핑 · 거리 산책', 25, 8.5, 'subway', 25),
          createPlace(3, '지역 맛집', '식당 · 카페', 10, 1.2, 'walk', 10),
        ];
      } else if (dayNum === 2) {
        return [
          createPlace(1, '유명 관광지', '관광 명소'),
          createPlace(2, '액티비티 체험', '체험 · 액티비티', 30, 12.5, 'subway', 30),
          createPlace(3, '저녁 식사 장소', '식당 · 카페', 15, 3.2, 'taxi', 15),
        ];
      }
    } else if (index === 1) {
        if (dayNum === 1) {
        return [
          createPlace(1, `${city} 공항`, '관광 명소'),
            // Day 1, 2번 항목 변경: 도심 쇼핑 거리 -> 유명 관광지
          createPlace(2, '유명 관광지', '관광 명소', 25, 8.5, 'subway', 25), 
          createPlace(3, '지역 맛집', '식당 · 카페', 10, 1.2, 'walk', 10),
        ];
      } else if (dayNum === 2) {
        return [
          createPlace(1, '유명 관광지', '관광 명소'),
            // Day 2, 2번 항목 변경: 액티비티 체험 -> 도심 쇼핑 거리
          createPlace(2, '도심 쇼핑 거리', '쇼핑 · 거리 산책', 30, 12.5, 'subway', 30),
          createPlace(3, '저녁 식사 장소', '식당 · 카페', 15, 3.2, 'taxi', 15),
        ];
      }
    }
    // --- 📌 새로운 추천 로직 끝 ---

    // Day 3 이후 로직 (변경 사항 없음)
    if (dayNum >= 3) {
      const dayThemes = [
        { title: '역사 문화 탐방', category: '문화·예술·역사' },
        { title: '자연 힐링 스팟', category: '자연과 함께' },
        { title: 'SNS 핫플레이스', category: 'SNS 핫플레이스' },
        { title: '쇼핑 명소', category: '쇼핑은 열정적으로' },
        { title: '맛집 투어', category: '관광보다 먹방' },
      ];
      
      const theme = dayThemes[(dayNum - 3) % dayThemes.length];
      const placeCount = pace < 50 ? 3 : 4; 
      
      return Array.from({ length: placeCount }, (_, i) => 
        createPlace(
          i + 1, 
          `${theme.title}`,
          theme.category, 
          i === 0 ? 0 : (pace < 50 ? 20 : 15),
          i === 0 ? 0 : (pace < 50 ? 5 : 3),
          i === 0 ? undefined : (i % 2 === 0 ? 'subway' : 'walk'),
          i === 0 ? undefined : (pace < 50 ? 20 : 15)
        )
      );
    }
    return []; // 모든 경로가 아닌 경우 빈 배열 반환
  }, [city, pace]);
  
  const [allDaysPlaces, setAllDaysPlaces] = useState<Map<number, Place[]>>(new Map());

  // currentRecommendationIndex 상태가 변경될 때마다 일정을 새로 생성하고 상태를 업데이트합니다.
  useEffect(() => {
    const map = new Map<number, Place[]>();
    for (let i = 1; i <= totalDays; i++) {
      map.set(i, generateDayItinerary(i, currentRecommendationIndex));
    }
    setAllDaysPlaces(map);
  }, [totalDays, generateDayItinerary, currentRecommendationIndex]); // currentRecommendationIndex를 의존성 배열에 추가

  const getCurrentDayNumber = () => {
    const dayIndex = dayOrder.indexOf(selectedDay);
    return dayIndex >= 0 ? dayOrder[dayIndex] : selectedDay;
  };

  const currentDayNumber = getCurrentDayNumber();
  const currentPlaces = allDaysPlaces.get(currentDayNumber) || [];
  
  const getPaceLabel = (value: number) => {
    if (value <= 20) return '널널한 일정';
    if (value >= 80) return '빼곡한 일정';
    return '적당한 일정';
  };

  const totalTravelTime = currentPlaces.reduce((sum, p) => sum + (p.travelTime || 0), 0);
  const totalDistance = currentPlaces.reduce((sum, p) => sum + (p.distance || 0), 0);
  
  const prevDayOrderRef = useRef<number[]>([]);
  useEffect(() => { if (prevDayOrderRef.current.length === 0) { prevDayOrderRef.current = [...dayOrder]; } }, []);
  useEffect(() => {
    const prevOrder = prevDayOrderRef.current;
    const currentOrder = dayOrder;
    if (prevOrder.length > 0 && prevOrder.length === currentOrder.length) {
      for (let i = 0; i < currentOrder.length; i++) {
        if (prevOrder[i] !== currentOrder[i]) {
          break;
        }
      }
    }
    prevDayOrderRef.current = [...currentOrder];
  }, [dayOrder]);

  // "새로운 추천 받기" 버튼 클릭 핸들러
  const handleNewRecommendation = () => {
    // 인덱스를 0과 1 사이에서 토글합니다. (0 -> 1, 1 -> 0)
    setCurrentRecommendationIndex(prevIndex => (prevIndex === 0 ? 1 : 0));
    alert('새로운 추천을 받았습니다. Day 1과 Day 2의 일부 일정이 변경되었습니다.');
  };


  return (
    <div className="min-h-screen bg-white flex flex-col">
      <div className="flex items-center justify-between p-4 border-b">
        <div className="flex items-center gap-2">
          <button
            onClick={onClose}
            className="p-2 hover:bg-gray-100 rounded-lg transition-colors"
          >
            <X className="w-6 h-6" />
          </button>
          {onBackToOptions && (
            <button
              onClick={onBackToOptions}
              className="p-2 hover:bg-gray-100 rounded-lg transition-colors"
              title="옵션 선택"
            >
              <Settings className="w-6 h-6" />
            </button>
          )}
        </div>
        <div className="flex items-center gap-2">
          {/* Task 완료 버튼 (Task 2 / Task 3 최종 완료) - T3-1, T3-2 구분 제거 */}
          {(currentTaskPhase === 'Task 2' || currentTaskPhase === 'Task 3-1' || currentTaskPhase === 'Task 3-2') && (
            <button
                onClick={
                    currentTaskPhase === 'Task 2'
                        ? handleTask2Complete
                        : handleTask3Complete 
                }
                className={`task-button-control px-3 py-2 text-xs rounded-lg font-medium transition-colors ${
                    currentTaskPhase === 'Task 2'
                        ? 'bg-orange-500 text-white hover:bg-orange-600'
                        : 'bg-green-500 text-white hover:bg-green-600' 
                }`}
                title={
                    currentTaskPhase === 'Task 2'
                        ? 'Task 2 완료 및 Task 3 시작'
                        : 'Task 3 최종 완료 및 실험 종료'
                }
            >
                {currentTaskPhase === 'Task 2' ? 'Task 2 완료' : 'Task 3 최종 완료'}
            </button>
          )}
          
          <button className="p-2 hover:bg-gray-100 rounded-lg transition-colors">
            <Share2 className="w-6 h-6" />
          </button>
        </div>
      </div>

      <div className={`flex-1 overflow-y-auto`}> 
        <div className="px-4">
          
          {/* 헤더 정보 */}
          <div className="text-center mb-6 pt-4">
            <div className="w-20 h-20 rounded-full overflow-hidden mx-auto mb-4">
              <img
                src="https://images.pexels.com/photos/208745/pexels-photo-208745.jpeg?auto=compress&cs=tinysrgb&w=400"
                alt={city}
                className="w-full h-full object-cover"
              />
            </div>
            {/* 제목 수정: '추천일정'만 파란색, '입니다.'는 기본색 */}
            <h1 className="text-3xl font-bold mb-1"> 
              {city} {durationDisplay && `, ${durationDisplay}`}
              <br />
              <span className="text-blue-500">추천일정</span>입니다.
            </h1>
            <p className="text-gray-500 text-sm mt-2 mb-4">
                트리플이 알려준 맞춤일정으로 여행을 떠나보세요.
            </p>
          </div>

          {/* ----------------------------------------------------------- */}
          {/* Task 완료 결과 요약 (실험 데이터 기록을 위해 유지) */}
          {/* ----------------------------------------------------------- */}
          {isTask3_2Completed && (
            <div className="bg-green-50 border border-green-200 rounded-2xl p-5 mb-6 shadow-md">
              <h3 className="text-xl font-bold text-green-800 mb-4 flex items-center gap-2">
                  <CheckCircle className="w-6 h-6" />
                  실험 최종 완료 결과 요약
              </h3>
              {/* ⚠️ Task 3 요약을 Task 3 (최종) 하나로만 표시 */}
              <div className="grid grid-cols-3 md:grid-cols-3 gap-4"> 
                  {taskResults.map((result, index) => (
                      <div key={index} className="bg-white rounded-xl p-4 shadow-sm border border-green-100">
                          <p className="text-sm font-semibold text-gray-700 mb-2">{result.displayName}</p>
                          <div className="space-y-1">
                              <div className="flex items-center justify-between text-sm">
                                  <span className="text-gray-500">소요 시간:</span>
                                  <span className="font-bold text-green-600">{result.time}</span>
                              </div>
                              <div className="flex items-center justify-between text-sm">
                                  <span className="text-gray-500">클릭 횟수:</span>
                                  <span className="font-bold text-blue-600">{result.clicks}회</span>
                              </div>
                          </div>
                      </div>
                  ))}
              </div>
              <p className="text-sm text-center text-gray-500 mt-4">
                  데이터가 성공적으로 기록되었습니다. [X] 버튼을 눌러 실험을 종료하세요.
              </p>
            </div>
          )}
          {/* ----------------------------------------------------------- */}
          
          {/* 지도 */}
          <div className="rounded-3xl overflow-hidden mb-4 border relative">
            <div className="relative h-60 w-full bg-gray-200">
              <img
                src="https://tile.openstreetmap.org/13/6827/2981.png"
                alt="지도"
                className="w-full h-full object-cover"
                onError={(e) => {
                  (e.target as HTMLImageElement).src = 'https://images.unsplash.com/photo-1524661135-423995f22d0b?w=800&h=300&fit=crop';
                }}
              />
            </div>
          </div>

          {/* Day 탭 */}
          <div className="flex gap-2 mb-4 items-center overflow-x-auto whitespace-nowrap">
            {dayOrder.map((dayNum) => (
              <button
                key={dayNum}
                onClick={() => { setSelectedDay(dayNum); }}
                className={`px-4 py-2 rounded-full text-sm font-medium transition-all flex-shrink-0 ${
                  selectedDay === dayNum
                    ? 'bg-blue-500 text-white'
                    : 'bg-gray-100 text-gray-500 hover:bg-gray-200'
                }`}
              >
                Day {dayNum}
              </button>
            ))}
          </div>

          {/* 일정 리스트 */}
          <div className="space-y-4">
            {currentPlaces.map((place) => (
              <div key={place.id}>
                <ItineraryCardControl
                  place={place}
                  day={currentDayNumber}
                />
              </div>
            ))}
          </div>
          
        </div>
        
        {/* ----------------------------------------------------------- */}
        {/* 푸터 (스크롤 가능) */}
        {/* ----------------------------------------------------------- */}
        <div className="mt-8 pt-6 border-t bg-white p-4"> 
            <div className='max-w-md mx-auto'>
                <div className='text-center mb-3'>
                    <Heart className='w-5 h-5 text-red-500 mx-auto mb-1'/>
                    <p className='font-bold text-gray-900'>추천일정이 마음에 드세요?</p>
                    <p className='text-xs text-gray-500 mt-0.5'>추천받은 일정을 내 일정으로 담으면 언제든 확인하고 편집할 수 있어요.</p>
                </div>

                <button
                    className={`w-full py-4 rounded-xl font-bold transition-all bg-blue-500 text-white hover:bg-blue-600 mb-2`}
                    onClick={() => alert('일정이 저장되었습니다!')}
                >
                    내 일정으로 담기
                </button>
                <div className="flex gap-3">
                    <button
                        className={`flex-1 py-4 rounded-xl font-bold transition-all bg-gray-100 text-gray-700 hover:bg-gray-200`}
                        onClick={handleNewRecommendation} // ⭐ 이 부분을 수정했습니다.
                    >
                        <RotateCcw className='w-4 h-4 inline-block mr-1'/> 새로운 추천 받기
                    </button>
                    <button
                        className={`flex-1 py-4 rounded-xl font-bold transition-all bg-gray-100 text-gray-700 hover:bg-gray-200`}
                        onClick={() => onBackToOptions && onBackToOptions()}
                    >
                        <Users className='w-4 h-4 inline-block mr-1'/> 다시하기
                    </button>
                </div>
            </div>
        </div>
        {/* ----------------------------------------------------------- */}
      </div>

    </div>
  );
}

// -----------------------------------------------------------
// 장소 카드 컴포넌트 (Control 버전) - 추천 텍스트 및 이유 표시
// -----------------------------------------------------------

interface ItineraryCardControlProps {
  place: Place;
  day: number;
}

function ItineraryCardControl({ place, day }: ItineraryCardControlProps) {
  return (
    <div className="bg-white rounded-2xl shadow-sm border p-4">
      <div className="flex gap-3">
        <div className="flex flex-col items-center gap-2">
          {/* 순서 마커 */}
          <div
            className={`w-7 h-7 rounded-full text-white text-sm flex items-center justify-center bg-purple-500`}
          >
            {place.order}
          </div>
          {/* 이동 시간/거리 표시 섹션 최종 제거됨 */}
        </div>

        <div className="flex-1 flex gap-3">
          {place.thumbnail && (
            <img
              src={place.thumbnail}
              alt={place.title}
              className="w-20 h-20 object-cover rounded-lg flex-shrink-0"
            />
          )}
          <div className="flex-1">
            {/* 제목 (해당 지역 이름) */}
            <p className="font-bold mb-1 text-lg">{place.title}</p>
            {/* 카테고리 표시 (회색 텍스트) */}
            <p className="text-xs text-gray-500 mb-2">{place.category}</p>
            
            {/* 추천 텍스트와 추천 이유 표시 (수정 반영) */}
            <div className="mb-1">
                {/* place.recommend는 이제 '추천'으로 고정됩니다. */}
                <span className="text-sm font-semibold text-blue-600 mr-2">{place.recommend}</span> 
                {/* 장소 설명 (수정된 추천 이유) */}
                <span className="text-sm text-gray-700">{place.description}</span> 
            </div>
            
            {/* 지도에서 보기, 다른 장소로 변경 버튼 삭제 */}
          </div>
        </div>
      </div>
    </div>
  );
}

export default ItineraryResult;