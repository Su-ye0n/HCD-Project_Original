import { X, Share2, MapPin, Clock, Lock, Unlock, MessageSquare, RefreshCw, Info, GitCompare, RotateCcw, Shuffle, Maximize2, Minimize2, Route, TrendingUp, Sparkles, Settings } from 'lucide-react';
import { useState, useEffect, useRef, useCallback } from 'react';
import ItineraryComparison, { ItineraryOption } from './ItineraryComparison';
import { DurationData } from './DurationSelection';
import { BudgetData } from './BudgetSelection';

interface ItineraryResultProps {
  city: string;
  duration: DurationData | null;
  budget: BudgetData | null;
  companion: string;
  styles: string[];
  pace: number;
  onClose: () => void;
  onBackToOptions?: () => void;
}

interface Place {
  id: string;
  order: number;
  title: string;
  category: string;
  description: string;
  recommend: string;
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
}: ItineraryResultProps) {
  // duration을 문자열로 변환 (표시용)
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
  
  // 여행 기간에 따른 Day 개수 계산
  const getTotalDays = () => {
    if (!duration) return 2; // 기본값
    const depDate = new Date(duration.departureDate);
    const arrDate = new Date(duration.arrivalDate);
    const diffTime = arrDate.getTime() - depDate.getTime();
    const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));
    return Math.max(1, diffDays); // 최소 1일
  };

  const totalDays = getTotalDays();
  
  const [selectedDay, setSelectedDay] = useState<number>(1);
  
  // 여행 기간에 따라 Day 배열 초기화
  const [dayOrder, setDayOrder] = useState<number[]>(() => {
    return Array.from({ length: totalDays }, (_, i) => i + 1);
  });

  // duration이 변경되면 dayOrder도 업데이트
  useEffect(() => {
    const newTotalDays = getTotalDays();
    if (newTotalDays !== dayOrder.length) {
      const newDayOrder = Array.from({ length: newTotalDays }, (_, i) => i + 1);
      setDayOrder(newDayOrder);
      // 선택된 Day가 새로운 범위를 벗어나면 1로 리셋
      if (selectedDay > newTotalDays) {
        setSelectedDay(1);
      }
    }
  }, [duration, dayOrder.length, selectedDay]);
  const [showMapOnly, setShowMapOnly] = useState<boolean>(false);
  const [mapExpanded, setMapExpanded] = useState<boolean>(false);
  const [editingMode, setEditingMode] = useState<boolean>(false);
  const [naturalLanguageInput, setNaturalLanguageInput] = useState<string>('');
  const [showAIReasons, setShowAIReasons] = useState<boolean>(true);
  const [showComparison, setShowComparison] = useState<boolean>(false);
  const [draggedItem, setDraggedItem] = useState<string | null>(null);
  const [longPressTimer, setLongPressTimer] = useState<NodeJS.Timeout | null>(null);
  const [isDraggingDay, setIsDraggingDay] = useState<number | null>(null);
  const [dragPosition, setDragPosition] = useState<{ x: number; y: number } | null>(null);
  const dayButtonRefs = useRef<Map<number, HTMLButtonElement>>(new Map());
  const prevDayOrderRef = useRef<number[]>([]);
  
  // dayOrder 초기화 시 prevDayOrderRef도 초기화
  useEffect(() => {
    if (prevDayOrderRef.current.length === 0) {
      prevDayOrderRef.current = [...dayOrder];
    }
  }, []);

  // 각 Day에 대한 일정 추천 생성 함수
  const generateDayItinerary = useCallback((dayNum: number): Place[] => {
    const baseId = dayNum * 100;
    
    if (dayNum === 1) {
      // Day1: 공항 도착, 도심 쇼핑, 맛집
      return [
        {
          id: `${baseId + 1}`,
          order: 1,
          title: `${city} 공항`,
          category: '관광명소',
          description: `한국과 ${city}를 잇는 주요 국제공항으로 다양한 노선이 운행되고 있어요.`,
          recommend: '추천',
          travelTime: 0,
          distance: 0,
          locked: false,
          thumbnail: 'https://images.pexels.com/photos/373883/pexels-photo-373883.jpeg?auto=compress&cs=tinysrgb&w=200',
          aiReason: '여행 시작 지점으로, 공항에서 도심으로의 접근성이 우수합니다.',
          stats: {
            ageGroup: '20-30대',
            satisfaction: 4.5,
            savedCount: 1250,
          },
        },
        {
          id: `${baseId + 2}`,
          order: 2,
          title: '도심 쇼핑 거리',
          category: '쇼핑·거리산책',
          description: '여행 첫날, 도심의 분위기를 느끼며 가볍게 쇼핑과 산책을 즐겨보세요.',
          recommend: '추천',
          travelTime: 25,
          distance: 8.5,
          locked: false,
          thumbnail: 'https://images.pexels.com/photos/2901209/pexels-photo-2901209.jpeg?auto=compress&cs=tinysrgb&w=200',
          transportation: {
            type: 'subway',
            duration: 25,
          },
          aiReason: '공항에서 가장 가까운 도심 지역으로, 이동 시간 25분으로 효율적입니다.',
          stats: {
            ageGroup: '20-30대',
            satisfaction: 4.7,
            savedCount: 2100,
          },
        },
        {
          id: `${baseId + 3}`,
          order: 3,
          title: '지역 맛집',
          category: '식당·카페',
          description: '현지인에게 사랑받는 맛집에서 여행의 피로를 풀어보세요.',
          recommend: '식사 추천',
          travelTime: 10,
          distance: 1.2,
          locked: false,
          thumbnail: 'https://images.pexels.com/photos/1440476/pexels-photo-1440476.jpeg?auto=compress&cs=tinysrgb&w=200',
          transportation: {
            type: 'walk',
            duration: 10,
          },
          aiReason: '쇼핑 거리에서 도보 10분 거리로, 점심 시간대에 최적의 위치입니다.',
          stats: {
            ageGroup: '20-40대',
            satisfaction: 4.8,
            savedCount: 3200,
          },
        },
      ];
    } else if (dayNum === 2) {
      // Day2: 관광지, 액티비티
      return [
        {
          id: `${baseId + 1}`,
          order: 1,
          title: '유명 관광지',
          category: '관광명소',
          description: '도시의 대표적인 관광 명소를 방문해보세요.',
          recommend: '추천',
          travelTime: 0,
          distance: 0,
          locked: false,
          thumbnail: 'https://images.pexels.com/photos/208745/pexels-photo-208745.jpeg?auto=compress&cs=tinysrgb&w=200',
          aiReason: '도시의 대표 관광지로 여행의 필수 코스입니다.',
          stats: {
            ageGroup: '20-40대',
            satisfaction: 4.6,
            savedCount: 2800,
          },
        },
        {
          id: `${baseId + 2}`,
          order: 2,
          title: '액티비티 체험',
          category: '체험·액티비티',
          description: '현지에서만 경험할 수 있는 특별한 액티비티를 즐겨보세요.',
          recommend: '추천',
          travelTime: 30,
          distance: 12.5,
          locked: false,
          thumbnail: 'https://images.pexels.com/photos/1440476/pexels-photo-1440476.jpeg?auto=compress&cs=tinysrgb&w=200',
          transportation: {
            type: 'subway',
            duration: 30,
          },
          aiReason: '관광지에서 접근하기 좋은 위치의 인기 액티비티입니다.',
          stats: {
            ageGroup: '20-30대',
            satisfaction: 4.9,
            savedCount: 1500,
          },
        },
        {
          id: `${baseId + 3}`,
          order: 3,
          title: '저녁 식사 장소',
          category: '식당·카페',
          description: '현지 맛을 제대로 느낄 수 있는 저녁 식사 장소입니다.',
          recommend: '식사 추천',
          travelTime: 15,
          distance: 3.2,
          locked: false,
          thumbnail: 'https://images.pexels.com/photos/1440476/pexels-photo-1440476.jpeg?auto=compress&cs=tinysrgb&w=200',
          transportation: {
            type: 'taxi',
            duration: 15,
          },
          aiReason: '액티비티 후 저녁 시간에 최적의 위치입니다.',
          stats: {
            ageGroup: '20-40대',
            satisfaction: 4.7,
            savedCount: 2100,
          },
        },
      ];
    } else {
      // Day3 이상: 다양한 장소들
      const dayThemes = [
        { title: '역사 문화 탐방', category: '문화·예술·역사', description: '도시의 역사와 문화를 느낄 수 있는 곳입니다.' },
        { title: '자연 힐링 스팟', category: '자연과 함께', description: '자연 속에서 여유롭게 힐링할 수 있는 장소입니다.' },
        { title: 'SNS 핫플레이스', category: 'SNS 핫플레이스', description: '인기 있는 SNS 핫플레이스를 방문해보세요.' },
        { title: '쇼핑 명소', category: '쇼핑은 열정적으로', description: '현지 특색 있는 쇼핑을 즐길 수 있는 곳입니다.' },
        { title: '맛집 투어', category: '관광보다 먹방', description: '현지인들이 사랑하는 맛집들을 탐방해보세요.' },
      ];
      
      const theme = dayThemes[(dayNum - 3) % dayThemes.length];
      const placeCount = pace < 50 ? 3 : 4; // 여유로운 일정이면 3개, 빡빡하면 4개
      
      return Array.from({ length: placeCount }, (_, i) => ({
        id: `${baseId + i + 1}`,
        order: i + 1,
        title: `${theme.title} ${i + 1}`,
        category: theme.category,
        description: theme.description,
        recommend: i === placeCount - 1 ? '식사 추천' : '추천',
        travelTime: i === 0 ? 0 : (pace < 50 ? 20 : 15),
        distance: i === 0 ? 0 : (pace < 50 ? 5 : 3),
        locked: false,
        thumbnail: 'https://images.pexels.com/photos/208745/pexels-photo-208745.jpeg?auto=compress&cs=tinysrgb&w=200',
        transportation: i === 0 ? undefined : {
          type: i % 2 === 0 ? 'subway' : 'walk',
          duration: i === 0 ? undefined : (pace < 50 ? 20 : 15),
        },
        aiReason: `${dayNum}일차에 ${companion} 여행객에게 추천되는 장소입니다.`,
        stats: {
          ageGroup: '20-30대',
          satisfaction: 4.5 + Math.random() * 0.4,
          savedCount: Math.floor(1000 + Math.random() * 2000),
        },
      }));
    }
  }, [city, companion, pace]);

  // 모든 Day의 places를 동적으로 관리
  const [allDaysPlaces, setAllDaysPlaces] = useState<Map<number, Place[]>>(new Map());

  // 초기화 및 totalDays/city/companion/pace 변경 시 모든 Day 일정 생성
  useEffect(() => {
    const map = new Map<number, Place[]>();
    // 모든 Day에 일정 생성
    for (let i = 1; i <= totalDays; i++) {
      map.set(i, generateDayItinerary(i));
    }
    setAllDaysPlaces(map);
  }, [totalDays, generateDayItinerary]);

  // Day 순서에 따라 현재 Day 결정
  const getCurrentDayNumber = () => {
    const dayIndex = dayOrder.indexOf(selectedDay);
    return dayIndex >= 0 ? dayOrder[dayIndex] : selectedDay;
  };

  const currentDayNumber = getCurrentDayNumber();
  const currentPlaces = allDaysPlaces.get(currentDayNumber) || [];
  const setCurrentPlaces = (places: Place[] | ((prev: Place[]) => Place[])) => {
    setAllDaysPlaces((prev) => {
      const newMap = new Map(prev);
      if (typeof places === 'function') {
        const current = newMap.get(currentDayNumber) || [];
        newMap.set(currentDayNumber, places(current));
      } else {
        newMap.set(currentDayNumber, places);
      }
      return newMap;
    });
  };

  const toggleLock = (id: string) => {
    setCurrentPlaces((places) =>
      places.map((p) => (p.id === id ? { ...p, locked: !p.locked } : p))
    );
  };

  const handleNaturalLanguageAdjust = () => {
    if (!naturalLanguageInput.trim()) return;
    // 실제로는 AI API 호출
    alert(`"${naturalLanguageInput}" 요청으로 일정을 재조정합니다.`);
    setNaturalLanguageInput('');
  };

  const handleDragStart = (id: string) => {
    setDraggedItem(id);
  };

  const handleDragOver = (e: React.DragEvent) => {
    e.preventDefault();
  };

  const handleDrop = (targetId: string) => {
    if (!draggedItem || draggedItem === targetId) return;
    
    const places = [...currentPlaces];
    const draggedIndex = places.findIndex((p) => p.id === draggedItem);
    const targetIndex = places.findIndex((p) => p.id === targetId);
    
    if (draggedIndex !== -1 && targetIndex !== -1) {
      const [removed] = places.splice(draggedIndex, 1);
      places.splice(targetIndex, 0, removed);
      places.forEach((p, i) => {
        p.order = i + 1;
      });
      setCurrentPlaces(places);
    }
    
    setDraggedItem(null);
  };

  const handleReorganizeByAccommodation = () => {
    alert('새 숙소 위치 기준으로 동선을 재정렬합니다.');
  };

  // 고정된 장소를 유지하고 나머지만 재추천
  const handleRerollUnlockedPlaces = () => {
    const lockedPlaces = currentPlaces.filter((p) => p.locked);
    const unlockedCount = currentPlaces.filter((p) => !p.locked).length;
    
    if (unlockedCount === 0) {
      alert('고정된 장소가 없습니다. 먼저 고정할 장소를 선택해주세요.');
      return;
    }

    // 실제로는 AI API 호출하여 고정된 장소를 제외하고 재추천
    alert(`고정된 ${lockedPlaces.length}개 장소를 유지하고 나머지 ${unlockedCount}개 장소를 재추천합니다.`);
    
    // 샘플: 고정되지 않은 장소만 새로 생성 (실제로는 API 호출)
    const newPlaces = currentPlaces.map((place) => {
      if (place.locked) {
        return place;
      }
      // 고정되지 않은 장소를 새 장소로 교체 (샘플)
      return {
        ...place,
        description: '새로 추천된 장소입니다.',
      };
    });
    setCurrentPlaces(newPlaces);
  };


  // Day 길게 누르기 시작 (드래그 모드 진입)
  const handleDayLongPressStart = (day: number, event: React.MouseEvent | React.TouchEvent) => {
    const timer = setTimeout(() => {
      setIsDraggingDay(day);
      const clientX = 'touches' in event ? event.touches[0].clientX : event.clientX;
      const clientY = 'touches' in event ? event.touches[0].clientY : event.clientY;
      setDragPosition({ x: clientX, y: clientY });
      
      // 기본 동작 방지
      event.preventDefault();
    }, 300); // 0.3초 길게 누르기
    setLongPressTimer(timer);
  };

  // 드래그 중
  const handleDayDrag = useCallback((event: MouseEvent | TouchEvent) => {
    const draggingDay = isDraggingDay;
    if (!draggingDay) return;

    const clientX = 'touches' in event ? event.touches[0].clientX : event.clientX;
    const clientY = 'touches' in event ? event.touches[0].clientY : event.clientY;
    setDragPosition({ x: clientX, y: clientY });

    // 다른 Day 버튼 위에 있는지 확인
    dayButtonRefs.current.forEach((button, dayNum) => {
      if (dayNum === draggingDay) return;

      const rect = button.getBoundingClientRect();
      const buttonCenterX = rect.left + rect.width / 2;
      
      // 드래그 중인 마우스/터치 위치를 기준으로 중간점 확인
      const draggedCenterX = clientX;

      // 드래그 중인 Day의 중간점이 다른 Day의 중간점을 넘어갔는지 확인
      setDayOrder((prevOrder) => {
        const draggedIndex = prevOrder.indexOf(draggingDay);
        const targetIndex = prevOrder.indexOf(dayNum);

        // 이미 올바른 순서인지 확인
        if (
          (draggedIndex < targetIndex && draggedCenterX > buttonCenterX) ||
          (draggedIndex > targetIndex && draggedCenterX < buttonCenterX)
        ) {
          // 순서 교환
          const newOrder = [...prevOrder];
          [newOrder[draggedIndex], newOrder[targetIndex]] = [newOrder[targetIndex], newOrder[draggedIndex]];

          // 실제 Day 데이터도 함께 교환 (useEffect에서 처리)

          // 선택된 Day도 함께 변경
          setSelectedDay((currentSelected) => {
            if (currentSelected === draggingDay) {
              return dayNum;
            } else if (currentSelected === dayNum) {
              return draggingDay;
            }
            return currentSelected;
          });

          return newOrder;
        }
        return prevOrder;
      });
    });
  }, [isDraggingDay]);

  // Day 드래그 종료
  const handleDayDragEnd = () => {
    if (longPressTimer) {
      clearTimeout(longPressTimer);
      setLongPressTimer(null);
    }
    setIsDraggingDay(null);
    setDragPosition(null);
  };

  // Day 길게 누르기 취소
  const handleDayLongPressEnd = () => {
    if (longPressTimer && !isDraggingDay) {
      clearTimeout(longPressTimer);
      setLongPressTimer(null);
    }
  };

  // 특정 장소만 다른 추천으로 변경
  const handleReplacePlace = (placeId: string) => {
    // 실제로는 AI API 호출하여 해당 위치의 대안 장소 추천
    const place = currentPlaces.find((p) => p.id === placeId);
    if (!place) return;

    alert(`${place.title}의 대안 장소를 추천합니다.`);
    
    // 샘플: 해당 장소를 새 장소로 교체 (실제로는 API 호출)
    setCurrentPlaces((places) =>
      places.map((p) =>
        p.id === placeId
          ? {
              ...p,
              description: '대안으로 추천된 장소입니다.',
              aiReason: '기존 장소의 대안으로 추천되었습니다.',
            }
          : p
      )
    );
  };

  const getPaceLabel = (value: number) => {
    if (value < 30) return '매우 여유로운 일정';
    if (value < 50) return '여유로운 일정';
    if (value < 70) return '적당한 일정';
    if (value < 90) return '빡빡한 일정';
    return '매우 빡빡한 일정';
  };

  const totalTravelTime = currentPlaces.reduce((sum, p) => sum + (p.travelTime || 0), 0);
  const totalDistance = currentPlaces.reduce((sum, p) => sum + (p.distance || 0), 0);

  // Day 순서가 변경될 때 실제 데이터도 교환
  useEffect(() => {
    const prevOrder = prevDayOrderRef.current;
    const currentOrder = dayOrder;

    // 순서가 실제로 바뀌었는지 확인
    if (prevOrder.length > 0 && prevOrder.length === currentOrder.length) {
      // 두 Day의 순서가 바뀌었는지 확인
      for (let i = 0; i < currentOrder.length; i++) {
        if (prevOrder[i] !== currentOrder[i]) {
          // 순서가 바뀐 Day들의 데이터 교환
          const draggedDay = prevOrder[i];
          const targetDay = currentOrder[i];
          
          setAllDaysPlaces((prev) => {
            const newMap = new Map(prev);
            const draggedData = newMap.get(draggedDay) || [];
            const targetData = newMap.get(targetDay) || [];
            
            newMap.set(draggedDay, targetData);
            newMap.set(targetDay, draggedData);
            
            return newMap;
          });
          break;
        }
      }
    }
    prevDayOrderRef.current = [...currentOrder];
  }, [dayOrder]);

  // 드래그 이벤트 리스너
  useEffect(() => {
    if (isDraggingDay) {
      const handleMouseMove = (e: MouseEvent) => handleDayDrag(e);
      const handleTouchMove = (e: TouchEvent) => {
        e.preventDefault();
        handleDayDrag(e);
      };
      const handleMouseUp = () => handleDayDragEnd();
      const handleTouchEnd = () => handleDayDragEnd();

      document.addEventListener('mousemove', handleMouseMove);
      document.addEventListener('touchmove', handleTouchMove, { passive: false });
      document.addEventListener('mouseup', handleMouseUp);
      document.addEventListener('touchend', handleTouchEnd);

      return () => {
        document.removeEventListener('mousemove', handleMouseMove);
        document.removeEventListener('touchmove', handleTouchMove);
        document.removeEventListener('mouseup', handleMouseUp);
        document.removeEventListener('touchend', handleTouchEnd);
      };
    }
  }, [isDraggingDay, handleDayDrag]);

  // 컴포넌트 언마운트 시 타이머 정리
  useEffect(() => {
    return () => {
      if (longPressTimer) {
        clearTimeout(longPressTimer);
      }
    };
  }, [longPressTimer]);

  const comparisonOptions: ItineraryOption[] = [
    {
      id: '1',
      title: '현재 일정',
      placesCount: currentPlaces.length,
      totalTravelTime: totalTravelTime,
      totalDistance: totalDistance,
      averageRating: 4.6,
      lockedPlaces: currentPlaces.filter((p) => p.locked).length,
      preview: currentPlaces.slice(0, 3).map((p) => p.title),
    },
    {
      id: '2',
      title: '대안 일정 1',
      placesCount: 5,
      totalTravelTime: 45,
      totalDistance: 12.3,
      averageRating: 4.7,
      lockedPlaces: 1,
      preview: ['공항', '쇼핑몰', '맛집'],
    },
    {
      id: '3',
      title: '대안 일정 2',
      placesCount: 4,
      totalTravelTime: 35,
      totalDistance: 9.8,
      averageRating: 4.5,
      lockedPlaces: 0,
      preview: ['공항', '관광지', '카페'],
    },
  ];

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
          <button
            onClick={() => setShowComparison(true)}
            className="p-2 hover:bg-gray-100 rounded-lg transition-colors"
            title="일정 비교"
          >
            <GitCompare className="w-5 h-5" />
          </button>
          <button
            onClick={() => setShowMapOnly(!showMapOnly)}
            className={`p-2 rounded-lg transition-colors ${
              showMapOnly 
                ? 'bg-blue-100 text-blue-600' 
                : 'hover:bg-gray-100'
            }`}
            title={showMapOnly ? '리스트 보기' : '지도만 보기'}
          >
            <MapPin className="w-5 h-5" />
          </button>
          {showMapOnly && (
            <span className="text-xs text-gray-500">지도만 보기</span>
          )}
          <button className="p-2 hover:bg-gray-100 rounded-lg transition-colors">
            <Share2 className="w-6 h-6" />
          </button>
        </div>
      </div>

      {/* 지도 확장 모드 */}
      {mapExpanded && !showMapOnly && (
        <div className="flex-1 flex flex-col relative">
          {/* 상단 헤더 (간단한 정보만) */}
          <div className="px-4 py-3 border-b bg-white">
            <h1 className="text-lg font-bold text-center">
              {city} {durationDisplay}
            </h1>
          </div>
          
          {/* 확장된 지도 */}
          <div className="flex-1 relative bg-gray-200">
            <img
              src="https://tile.openstreetmap.org/13/6827/2981.png"
              alt="지도"
              className="w-full h-full object-cover"
              onError={(e) => {
                (e.target as HTMLImageElement).src = 'https://images.unsplash.com/photo-1524661135-423995f22d0b?w=1200&h=800&fit=crop';
              }}
            />
            <div className="absolute left-4 bottom-20 bg-white/90 rounded-full px-4 py-2 text-xs shadow flex items-center gap-2">
              <Clock className="w-3 h-3" />
              총 이동시간: {totalTravelTime}분
              <span className="mx-2">|</span>
              총 거리: {totalDistance.toFixed(1)}km
            </div>
            <button
              onClick={() => setMapExpanded(false)}
              className="absolute right-4 bottom-20 bg-white rounded-full p-2 shadow-lg hover:bg-gray-50 transition-colors"
              title="지도 축소"
            >
              <Minimize2 className="w-5 h-5 text-gray-700" />
            </button>
          </div>
          
          {/* 하단 Day 버튼만 */}
          <div className="px-4 py-3 border-t bg-white">
            <div className="flex gap-2 justify-center">
              {dayOrder.map((dayNum) => (
                <button
                  key={dayNum}
                  onClick={() => {
                    if (!isDraggingDay) {
                      setSelectedDay(dayNum);
                    }
                  }}
                  className={`px-4 py-2 rounded-full text-sm font-medium transition-all ${
                    selectedDay === dayNum && !isDraggingDay
                      ? 'bg-blue-500 text-white'
                      : 'bg-gray-100 text-gray-500 hover:bg-gray-200'
                  }`}
                >
                  Day {dayNum}
                </button>
              ))}
            </div>
          </div>
        </div>
      )}

      {!showMapOnly && !mapExpanded && (
        <div className="flex-1 overflow-y-auto">
          <div className="px-4 pb-24">
            {/* 헤더 정보 */}
            <div className="text-center mb-6 pt-4">
              <div className="w-20 h-20 rounded-full overflow-hidden mx-auto mb-4">
                <img
                  src="https://images.pexels.com/photos/208745/pexels-photo-208745.jpeg?auto=compress&cs=tinysrgb&w=400"
                  alt={city}
                  className="w-full h-full object-cover"
                />
              </div>
              <h1 className="text-2xl font-bold mb-1">
                {city} {durationDisplay && `, ${durationDisplay}`}
                <br />
                <span className="text-blue-600">추천일정</span>입니다.
              </h1>
              <p className="text-gray-500 text-sm mt-2">
                {companion} {styles.length > 0 && `· ${styles.join(', ')}`} · {getPaceLabel(pace)}
              </p>
              {duration && (
                <p className="text-gray-400 text-xs mt-1">
                  {duration.departureDate} {duration.departureTime} 출발 → {duration.arrivalDate} {duration.arrivalTime} 도착
                </p>
              )}
              {budget && budget.budget && (
                <p className="text-gray-400 text-xs mt-1">
                  예산: {(budget.budget / 10000).toLocaleString()}만원 (하루 기준)
                </p>
              )}
            </div>

            {/* AI 투명성 정보 */}
            <div className="bg-gradient-to-br from-blue-50 to-indigo-50 rounded-2xl p-5 mb-4 border border-blue-100 shadow-sm">
              {showAIReasons ? (
                <>
                  <div className="flex items-center justify-between mb-4">
                    <div className="flex items-center gap-2">
                      <div className="p-2 bg-blue-100 rounded-lg">
                        <Sparkles className="w-5 h-5 text-blue-600" />
                      </div>
                      <div>
                        <h3 className="font-bold text-blue-900 text-lg">AI 추천 근거</h3>
                        <p className="text-xs text-blue-600">이 일정이 추천된 이유를 확인해보세요</p>
                      </div>
                    </div>
                    <button
                      onClick={() => setShowAIReasons(false)}
                      className="text-blue-600 text-sm hover:text-blue-800 font-medium px-3 py-1 rounded-lg hover:bg-blue-100 transition-colors"
                    >
                      접기
                    </button>
                  </div>
                  <div className="space-y-3">
                    {/* 동선 최적화 카드 */}
                    <div className="bg-white rounded-xl p-4 border border-blue-100 shadow-sm hover:shadow-md transition-shadow">
                      <div className="flex items-start gap-3">
                        <div className="p-2 bg-blue-100 rounded-lg flex-shrink-0">
                          <Route className="w-5 h-5 text-blue-600" />
                        </div>
                        <div className="flex-1">
                          <h4 className="font-bold text-gray-900 mb-1 flex items-center gap-2">
                            Day {currentDayNumber} 동선 최적화
                          </h4>
                          <p className="text-sm text-gray-700 leading-relaxed mb-2">
                            가까운 거리 순으로 배치하여 이동 시간과 거리를 최소화했습니다.
                          </p>
                          <div className="flex gap-4 text-xs">
                            <div className="flex items-center gap-1 text-blue-600">
                              <Clock className="w-3.5 h-3.5" />
                              <span className="font-medium">이동 시간: {totalTravelTime}분</span>
                            </div>
                            <div className="flex items-center gap-1 text-purple-600">
                              <MapPin className="w-3.5 h-3.5" />
                              <span className="font-medium">총 거리: {totalDistance.toFixed(1)}km</span>
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>

                    {/* 시간대 배치 카드 */}
                    <div className="bg-white rounded-xl p-4 border border-green-100 shadow-sm hover:shadow-md transition-shadow">
                      <div className="flex items-start gap-3">
                        <div className="p-2 bg-green-100 rounded-lg flex-shrink-0">
                          <Clock className="w-5 h-5 text-green-600" />
                        </div>
                        <div className="flex-1">
                          <h4 className="font-bold text-gray-900 mb-1">시간대별 배치 전략</h4>
                          <p className="text-sm text-gray-700 leading-relaxed">
                            점심 시간대에 식사 장소를 배치하고, 오후에는 활동적인 장소를 우선 배치하여 일정의 흐름을 고려했습니다.
                          </p>
                        </div>
                      </div>
                    </div>

                    {/* 통계적 근거 카드 */}
                    <div className="bg-white rounded-xl p-4 border border-purple-100 shadow-sm hover:shadow-md transition-shadow">
                      <div className="flex items-start gap-3 mb-3">
                        <div className="p-2 bg-purple-100 rounded-lg flex-shrink-0">
                          <TrendingUp className="w-5 h-5 text-purple-600" />
                        </div>
                        <div className="flex-1">
                          <h4 className="font-bold text-gray-900 mb-1">통계적 근거</h4>
                          <p className="text-sm text-gray-700 leading-relaxed">
                            {companion} 여행객들의 실제 이용 패턴과 만족도를 분석한 결과입니다.
                          </p>
                        </div>
                      </div>
                      <div className="flex gap-2">
                        <div className="flex-1 px-2 py-1.5 bg-purple-50 rounded-lg min-w-0 text-center">
                          <span className="text-xs text-gray-600 block">주요 연령대</span>
                          <p className="text-xs font-bold text-purple-700 leading-tight">20-30대</p>
                        </div>
                        <div className="flex-1 px-2 py-1.5 bg-purple-50 rounded-lg min-w-0 text-center">
                          <span className="text-xs text-gray-600 block">평균 만족도</span>
                          <p className="text-xs font-bold text-purple-700 leading-tight">4.6점</p>
                        </div>
                        <div className="flex-1 px-2 py-1.5 bg-purple-50 rounded-lg min-w-0 text-center">
                          <span className="text-xs text-gray-600 block">인기도</span>
                          <p className="text-xs font-bold text-purple-700 leading-tight break-keep">높은 저장 빈도</p>
                        </div>
                      </div>
                    </div>
                  </div>
                </>
              ) : (
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <div className="p-2 bg-blue-100 rounded-lg">
                      <Sparkles className="w-5 h-5 text-blue-600" />
                    </div>
                    <div>
                      <h3 className="font-bold text-blue-900">AI 추천 근거</h3>
                      <p className="text-xs text-blue-600">이 일정이 추천된 이유를 확인해보세요</p>
                    </div>
                  </div>
                  <button
                    onClick={() => setShowAIReasons(true)}
                    className="text-blue-600 text-sm hover:text-blue-800 font-medium px-4 py-2 rounded-lg hover:bg-blue-100 transition-colors flex items-center gap-1"
                  >
                    <Info className="w-4 h-4" />
                    열기
                  </button>
                </div>
              )}
            </div>

            {/* 자연어 재조정 */}
            {editingMode && (
              <div className="bg-gray-50 rounded-2xl p-4 mb-4 space-y-3">
                <div className="flex gap-2">
                  <input
                    type="text"
                    value={naturalLanguageInput}
                    onChange={(e) => setNaturalLanguageInput(e.target.value)}
                    placeholder="예: 더 여유롭게 해줘, 카페 줄이고 액티비티 늘려줘"
                    className="flex-1 px-4 py-2 rounded-lg border border-gray-300 focus:outline-none focus:ring-2 focus:ring-blue-500"
                  />
                  <button
                    onClick={handleNaturalLanguageAdjust}
                    className="px-4 py-2 bg-blue-500 text-white rounded-lg font-medium hover:bg-blue-600 flex items-center gap-2"
                  >
                    <MessageSquare className="w-4 h-4" />
                    조정
                  </button>
                </div>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-2">
                  <button
                    onClick={handleRerollUnlockedPlaces}
                    className="px-4 py-2 bg-purple-500 text-white rounded-lg font-medium hover:bg-purple-600 flex items-center justify-center gap-2"
                  >
                    <RotateCcw className="w-4 h-4" />
                    고정 장소 유지하고 재추천
                  </button>
                  <button
                    onClick={handleReorganizeByAccommodation}
                    className="px-4 py-2 bg-orange-500 text-white rounded-lg font-medium hover:bg-orange-600 flex items-center justify-center gap-2"
                  >
                    <RefreshCw className="w-4 h-4" />
                    새 숙소 위치 기준으로 동선 재정렬
                  </button>
                </div>
              </div>
            )}

            {/* 지도 */}
            <div className="rounded-3xl overflow-hidden mb-4 border relative">
              <div className="relative h-60 w-full bg-gray-200">
                <img
                  src="https://tile.openstreetmap.org/13/6827/2981.png"
                  alt="지도"
                  className="w-full h-full object-cover"
                  onError={(e) => {
                    // OpenStreetMap 타일 로드 실패 시 대체 이미지 사용
                    (e.target as HTMLImageElement).src = 'https://images.unsplash.com/photo-1524661135-423995f22d0b?w=800&h=300&fit=crop';
                  }}
                />
                <div className="absolute left-4 bottom-4 bg-white/90 rounded-full px-4 py-2 text-xs shadow flex items-center gap-2">
                  <Clock className="w-3 h-3" />
                  총 이동시간: {totalTravelTime}분
                  <span className="mx-2">|</span>
                  총 거리: {totalDistance.toFixed(1)}km
                </div>
                {/* 지도 확장 버튼 */}
                <button
                  onClick={() => setMapExpanded(!mapExpanded)}
                  className="absolute right-4 bottom-4 bg-white rounded-full p-2 shadow-lg hover:bg-gray-50 transition-colors"
                  title={mapExpanded ? '지도 축소' : '지도 확장'}
                >
                  {mapExpanded ? (
                    <Minimize2 className="w-5 h-5 text-gray-700" />
                  ) : (
                    <Maximize2 className="w-5 h-5 text-gray-700" />
                  )}
                </button>
              </div>
            </div>

            {/* Day 탭 및 재추천 버튼 */}
            <div className="flex gap-2 mb-4 items-center flex-wrap">
              <div className="flex gap-2 relative">
                {dayOrder.map((dayNum) => (
                  <button
                    key={dayNum}
                    ref={(el) => {
                      if (el) {
                        dayButtonRefs.current.set(dayNum, el);
                      } else {
                        dayButtonRefs.current.delete(dayNum);
                      }
                    }}
                    onClick={() => {
                      if (!isDraggingDay) {
                        setSelectedDay(dayNum);
                      }
                    }}
                    onMouseDown={(e) => handleDayLongPressStart(dayNum, e)}
                    onMouseUp={handleDayLongPressEnd}
                    onMouseLeave={handleDayLongPressEnd}
                    onTouchStart={(e) => handleDayLongPressStart(dayNum, e)}
                    onTouchEnd={handleDayLongPressEnd}
                    className={`px-4 py-2 rounded-full text-sm font-medium transition-all relative z-10 ${
                      selectedDay === dayNum && !isDraggingDay
                        ? 'bg-blue-500 text-white'
                        : 'bg-gray-100 text-gray-500 hover:bg-gray-200'
                    } ${
                      isDraggingDay === dayNum
                        ? 'scale-110 shadow-2xl bg-blue-400 text-white cursor-grabbing z-50'
                        : isDraggingDay
                        ? 'opacity-50'
                        : ''
                    }`}
                    style={
                      isDraggingDay === dayNum && dragPosition
                        ? {
                            position: 'fixed',
                            left: `${dragPosition.x}px`,
                            top: `${dragPosition.y}px`,
                            transform: 'translate(-50%, -50%)',
                            pointerEvents: 'none',
                          }
                        : {}
                    }
                  >
                    Day {dayNum}
                    {isDraggingDay === dayNum && (
                      <span className="absolute -top-1 -right-1 w-3 h-3 bg-orange-500 rounded-full animate-pulse"></span>
                    )}
                  </button>
                ))}
              </div>
              <div className="flex gap-2 ml-auto">
                {!editingMode && (
                  <button
                    onClick={handleRerollUnlockedPlaces}
                    className="px-3 py-2 text-xs bg-purple-100 text-purple-600 rounded-lg font-medium hover:bg-purple-200 flex items-center gap-1"
                  >
                    <RotateCcw className="w-3 h-3" />
                    고정 장소 유지하고 재추천
                  </button>
                )}
                {editingMode && (
                  <button
                    onClick={() => {
                      // DAY 전체 교체 기능
                      alert('Day 1과 Day 2를 교체합니다.');
                    }}
                    className="px-3 py-2 text-xs bg-orange-100 text-orange-600 rounded-lg font-medium hover:bg-orange-200"
                  >
                    DAY 순서 변경
                  </button>
                )}
              </div>
            </div>

            {/* 일정 리스트 */}
            <div className="space-y-4">
              {currentPlaces.map((place, index) => (
                <div
                  key={place.id}
                  draggable={editingMode && !place.locked}
                  onDragStart={() => handleDragStart(place.id)}
                  onDragOver={handleDragOver}
                  onDrop={() => handleDrop(place.id)}
                  className={editingMode && !place.locked ? 'cursor-move' : ''}
                >
                  <ItineraryCard
                    place={place}
                    editingMode={editingMode}
                    onToggleLock={() => toggleLock(place.id)}
                    onMapFocus={() => {
                      // 지도 포커스 로직
                      console.log('Focus on map:', place.title);
                    }}
                    onReplacePlace={() => handleReplacePlace(place.id)}
                  />
                </div>
              ))}
            </div>

            {/* 자연어 입력 창 */}
            <div className="mt-8 mb-6 bg-gray-50 rounded-2xl p-4 border border-gray-200">
              <div className="flex items-center gap-2 mb-3">
                <MessageSquare className="w-5 h-5 text-blue-600" />
                <h3 className="font-bold text-gray-900">일정 조정 요청</h3>
              </div>
              <div className="flex gap-2">
                <input
                  type="text"
                  value={naturalLanguageInput}
                  onChange={(e) => setNaturalLanguageInput(e.target.value)}
                  placeholder="예: 더 여유롭게 해줘, 카페 줄이고 액티비티 늘려줘, 예산 내에서 재조정해줘"
                  className="flex-1 px-4 py-3 rounded-lg border border-gray-300 focus:outline-none focus:ring-2 focus:ring-blue-500 bg-white"
                  onKeyPress={(e) => {
                    if (e.key === 'Enter' && naturalLanguageInput.trim()) {
                      handleNaturalLanguageAdjust();
                    }
                  }}
                />
                <button
                  onClick={handleNaturalLanguageAdjust}
                  disabled={!naturalLanguageInput.trim()}
                  className={`px-6 py-3 bg-blue-500 text-white rounded-lg font-medium hover:bg-blue-600 flex items-center gap-2 transition-all ${
                    naturalLanguageInput.trim()
                      ? 'opacity-100'
                      : 'opacity-50 cursor-not-allowed'
                  }`}
                >
                  <MessageSquare className="w-4 h-4" />
                  조정
                </button>
              </div>
              <p className="text-xs text-gray-500 mt-2">
                💡 자연어로 일정을 조정할 수 있습니다. 예: "더 여유롭게", "카페 줄이고 액티비티 늘려줘"
              </p>
            </div>
          </div>
        </div>
      )}

      {/* 지도만 보기 모드 */}
      {showMapOnly && (
        <div className="flex-1 relative bg-gray-200">
          <img
            src="https://tile.openstreetmap.org/13/6827/2981.png"
            alt="지도"
            className="w-full h-full object-cover"
            onError={(e) => {
              // OpenStreetMap 타일 로드 실패 시 대체 이미지 사용
              (e.target as HTMLImageElement).src = 'https://images.unsplash.com/photo-1524661135-423995f22d0b?w=1200&h=800&fit=crop';
            }}
          />
          <div className="absolute top-4 left-4 right-4 flex gap-2 items-center">
            <button
              onClick={() => setShowMapOnly(false)}
              className="px-4 py-2 bg-white rounded-lg shadow-lg font-medium hover:bg-gray-50 flex items-center gap-2"
            >
              <MapPin className="w-4 h-4" />
              리스트 보기
            </button>
            <div className="ml-auto flex gap-2">
              {dayOrder.map((dayNum) => (
                <button
                  key={dayNum}
                  onClick={() => setSelectedDay(dayNum)}
                  className={`px-3 py-1 rounded-full text-xs font-medium ${
                    selectedDay === dayNum
                      ? 'bg-blue-500 text-white'
                      : 'bg-white/90 text-gray-600 hover:bg-white'
                  }`}
                >
                  Day {dayNum}
                </button>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* 일정 비교 모달 */}
      {showComparison && (
        <div className="fixed inset-0 z-50 bg-black/50 flex items-center justify-center p-4">
          <div className="bg-white rounded-2xl w-full max-w-4xl max-h-[90vh] overflow-hidden flex flex-col shadow-2xl">
            <ItineraryComparison
              itineraries={comparisonOptions}
              onSelect={(index) => {
                console.log('Selected itinerary:', index);
                setShowComparison(false);
              }}
              onClose={() => setShowComparison(false)}
            />
          </div>
        </div>
      )}
    </div>
  );
}

interface ItineraryCardProps {
  place: Place;
  editingMode: boolean;
  onToggleLock: () => void;
  onMapFocus: () => void;
  onReplacePlace: () => void;
}

function ItineraryCard({ place, editingMode, onToggleLock, onMapFocus, onReplacePlace }: ItineraryCardProps) {
  return (
    <div className="bg-white rounded-2xl shadow-sm border p-4">
      <div className="flex gap-3">
        <div className="flex flex-col items-center gap-2">
          <div
            className={`w-7 h-7 rounded-full text-white text-sm flex items-center justify-center ${
              place.locked ? 'bg-orange-500' : 'bg-purple-500'
            }`}
          >
            {place.order}
          </div>
          {place.travelTime !== undefined && place.travelTime > 0 && (
            <div className="flex flex-col items-center text-xs text-gray-500">
              <Clock className="w-3 h-3" />
              <span>{place.travelTime}분</span>
              {place.distance && <span>{place.distance.toFixed(1)}km</span>}
            </div>
          )}
        </div>

        <div className="flex-1">
          <div className="flex items-start justify-between mb-2 gap-3">
            {place.thumbnail && (
              <img
                src={place.thumbnail}
                alt={place.title}
                className="w-20 h-20 object-cover rounded-lg flex-shrink-0"
              />
            )}
            <div className="flex-1">
              <p className="text-xs text-gray-400 mb-1">{place.category}</p>
              <p className="font-bold mb-1">{place.title}</p>
              {place.transportation && (
                <div className="flex items-center gap-1 text-xs text-gray-500 mt-1">
                  <span>
                    {place.transportation.type === 'walk' && '🚶 도보'}
                    {place.transportation.type === 'subway' && '🚇 지하철'}
                    {place.transportation.type === 'bus' && '🚌 버스'}
                    {place.transportation.type === 'taxi' && '🚕 택시'}
                    {place.transportation.type === 'rental' && '🚗 렌터카'}
                  </span>
                  {place.transportation.duration && (
                    <span>{place.transportation.duration}분</span>
                  )}
                </div>
              )}
            </div>
            <button
              onClick={onToggleLock}
              className={`p-2 rounded-lg transition-colors ${
                place.locked 
                  ? 'bg-orange-100 text-orange-600 hover:bg-orange-200' 
                  : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
              }`}
              title={place.locked ? '고정 해제' : '고정하기'}
            >
              {place.locked ? <Lock className="w-4 h-4" /> : <Unlock className="w-4 h-4" />}
            </button>
          </div>

          <p className="text-xs text-blue-600 font-medium mb-1">{place.recommend}</p>
          <p className="text-xs text-gray-500 leading-relaxed mb-2">{place.description}</p>

          {/* AI 근거 및 통계 */}
          {place.aiReason && (
            <div className="bg-gray-50 rounded-lg p-2 mt-2 text-xs">
              <div className="font-medium text-gray-700 mb-1">추천 이유:</div>
              <div className="text-gray-600 mb-2">{place.aiReason}</div>
              {place.stats && (
                <div className="flex gap-4 text-gray-500">
                  {place.stats.ageGroup && (
                    <span>{place.stats.ageGroup} 선호</span>
                  )}
                  {place.stats.satisfaction && (
                    <span>만족도 {place.stats.satisfaction}점</span>
                  )}
                  {place.stats.savedCount && (
                    <span>저장 {place.stats.savedCount.toLocaleString()}회</span>
                  )}
                </div>
              )}
            </div>
          )}

          <div className="flex gap-2 mt-2">
            <button
              onClick={onMapFocus}
              className="text-xs text-blue-600 flex items-center gap-1 px-2 py-1 rounded hover:bg-blue-50"
            >
              <MapPin className="w-3 h-3" />
              지도에서 보기
            </button>
            <button
              onClick={onReplacePlace}
              className="text-xs text-purple-600 flex items-center gap-1 px-2 py-1 rounded hover:bg-purple-50"
            >
              <Shuffle className="w-3 h-3" />
              다른 장소로 변경
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

export default ItineraryResult;
