import { useState, useCallback } from 'react';
import HomeScreen from './components/HomeScreen';
import RecommendationIntro from './components/RecommendationIntro';
import CitySelection from './components/CitySelection';
import DurationSelection, { DurationData } from './components/DurationSelection';
// ⚠️ BudgetSelection 및 BudgetData import 제거
// import BudgetSelection, { BudgetData } from './components/BudgetSelection'; 
import CompanionSelection from './components/CompanionSelection';
import StyleSelection from './components/StyleSelection';
import PaceSelection from './components/PaceSelection';
import ItineraryResult from './components/ItineraryResult';

// ⚠️ BudgetSelection 스크린 제거
type Screen = 
  | 'home'
  | 'recommendation-intro'
  | 'city-selection'
  | 'duration-selection'
  | 'companion-selection' // ⚠️ Step 3
  | 'style-selection'     // ⚠️ Step 4
  | 'pace-selection'      // ⚠️ Step 5
  | 'itinerary-result';

interface AppProps {
  appView?: boolean;
}

function App({ appView = false }: AppProps) {
  // 1. 기존 UI 상태
  const [currentScreen, setCurrentScreen] = useState<Screen>('home');
  const [selectedCity, setSelectedCity] = useState<string>('');
  const [duration, setDuration] = useState<DurationData | null>(null);
  // ⚠️ budget 상태 제거
  // const [budget, setBudget] = useState<BudgetData | null>(null);
  const budget = null; // null로 고정하여 ItineraryResult의 props 요구사항 충족
  const [companion, setCompanion] = useState<string>('');
  const [styles, setStyles] = useState<string[]>([]);
  const [pace, setPace] = useState<number>(50);

  // 2. Task 측정 지표 상태
  const [taskStartTime, setTaskStartTime] = useState<number | null>(null); // 현재 과업 시작 시간
  const [taskTimes, setTaskTimes] = useState<Map<string, number>>(new Map()); // 완료된 과업 시간
  const [taskClicks, setTaskClicks] = useState<Map<string, number>>(new Map()); // 완료된 과업 클릭 수

  // Task 1 진행 중의 클릭 카운터 
  const [task1ClickCount, setTask1ClickCount] = useState<number>(0); 
  const incrementTask1ClickCount = useCallback(() => {
      setTask1ClickCount(prev => prev + 1);
  }, []);

  // Task 완료 시 시간과 클릭 수를 기록하는 범용 함수
  const completeTask = useCallback((taskName: string, clicks: number = 0) => {
    if (taskStartTime) {
        const endTime = Date.now();
        const durationMs = endTime - taskStartTime;
        
        // 데이터 저장 (Map 복사 후 업데이트)
        const newTimes = new Map(taskTimes).set(taskName, durationMs);
        const newClicks = new Map(taskClicks).set(taskName, clicks);
        
        setTaskTimes(newTimes);
        setTaskClicks(newClicks);

        // 다음 과업을 위해 시작 시간 갱신
        setTaskStartTime(endTime); 

        // ⚠️ Task 3-2 완료 시점에 최종 기록 출력 (Task 3 이름 통일 반영)
        if (taskName === 'Task 3-2 (최종)') {
             console.log("=====================================");
             console.log("=== 최종 Task 측정 결과 (Task 3-2 완료) ===");
             
             // Task 1, Task 2, Task 3(최종) 순서대로 출력
             const taskOrder = ['Task 1', 'Task 2', 'Task 3-2 (최종)']; // Task 3을 최종 결과로 통일

             taskOrder.forEach(name => {
                 const time = newTimes.get(name);
                 const click = newClicks.get(name);
                 if (time !== undefined && click !== undefined) {
                      console.log(`[${name}] 시간: ${Math.round(time / 100) / 10}s, 클릭: ${click}`);
                 }
             });
             console.log("=====================================");
             
        } else {
             // 중간 기록은 콘솔에만 출력 (선택적)
             console.log(`[${taskName} 중간 기록] 시간: ${durationMs / 1000}s, 클릭: ${clicks}`);
        }
    }
  }, [taskStartTime, taskTimes, taskClicks]); 

  // Task 2, 3 완료를 처리할 콜백 함수 (ItineraryResult 컴포넌트에 전달)
  const handleTaskComplete = useCallback((taskName: string, clicks: number) => {
      completeTask(taskName, clicks);
  }, [completeTask]);

  // --- 화면 이동 핸들러 (Task 1 측정 포함) ---

  const handleNavigateToRecommendation = () => {
    setCurrentScreen('recommendation-intro');
  };

  const handleCloseRecommendation = () => {
    setCurrentScreen('home');
  };

  const handleStartRecommendation = () => {
    // 과업 1 시작: "바로 추천받기" 버튼 클릭 시
    setTaskStartTime(Date.now()); 
    setTask1ClickCount(0); // Task 1 클릭 수 초기화
    setCurrentScreen('city-selection');
  };

  const handleCityBack = () => { incrementTask1ClickCount(); setCurrentScreen('recommendation-intro'); };
  const handleCityNext = (city: string) => { incrementTask1ClickCount(); setSelectedCity(city); setCurrentScreen('duration-selection'); };
  
  const handleDurationBack = () => { incrementTask1ClickCount(); setCurrentScreen('city-selection'); };
  // ⚠️ Duration 다음은 바로 Companion (Budget Selection 건너뛰기)
  const handleDurationNext = (data: DurationData) => { incrementTask1ClickCount(); setDuration(data); setCurrentScreen('companion-selection'); };
  
  // ⚠️ Budget 관련 핸들러 제거
  // const handleBudgetBack = () => { incrementTask1ClickCount(); setCurrentScreen('duration-selection'); };
  // const handleBudgetNext = (data: BudgetData) => { incrementTask1ClickCount(); setBudget(data); setCurrentScreen('companion-selection'); };
  
  // ⚠️ Companion Back은 이제 Duration으로 돌아가야 함
  const handleCompanionBack = () => { incrementTask1ClickCount(); setCurrentScreen('duration-selection'); };
  const handleCompanionNext = (companion: string) => { incrementTask1ClickCount(); setCompanion(companion); setCurrentScreen('style-selection'); };
  const handleStyleBack = () => { incrementTask1ClickCount(); setCurrentScreen('companion-selection'); };
  const handleStyleNext = (selectedStyles: string[]) => { incrementTask1ClickCount(); setStyles(selectedStyles); setCurrentScreen('pace-selection'); };
  const handlePaceBack = () => { incrementTask1ClickCount(); setCurrentScreen('style-selection'); };

  const handlePaceNext = (paceValue: number) => {
    setPace(paceValue);
    incrementTask1ClickCount();
    
    // 과업 1 완료: 일정이 생성되기 직전
    completeTask('Task 1', task1ClickCount + 1); 
    
    // Task 2 시작은 completeTask 내부에서 taskStartTime이 갱신되어 자동으로 처리됨.
    setCurrentScreen('itinerary-result');
  };

  const handleResultClose = () => {
    // 최종 종료 시점 (Task 3-2 완료 버튼이 눌리지 않은 경우 강제 종료 처리)
    if (taskStartTime) {
      // Task 3-2 (최종) 완료 여부 확인
      if (!taskTimes.has('Task 3-2 (최종)')) {
          // Task 3-1 클릭 횟수를 강제 종료 클릭 횟수로 사용
          completeTask('Task X (강제 종료)', taskClicks.get('Task 3-1 (재추천 전)') || 0); 
      }
    }
    setCurrentScreen('home');
  };

  const handleBackToOptions = () => {
    setCurrentScreen('pace-selection');
  };

  return (
    <>
      {currentScreen === 'home' && (
        <HomeScreen onNavigateToRecommendation={handleNavigateToRecommendation} />
      )}
      {currentScreen === 'recommendation-intro' && (
        <RecommendationIntro
          onClose={handleCloseRecommendation}
          onStartRecommendation={handleStartRecommendation}
        />
      )}
      {currentScreen === 'city-selection' && (
        <CitySelection appView={appView} onBack={handleCityBack} onNext={handleCityNext} />
      )}
      {currentScreen === 'duration-selection' && (
        <DurationSelection appView={appView} onBack={handleDurationBack} onNext={handleDurationNext} />
      )}
      {/* ⚠️ Budget Selection 렌더링 로직 제거 */}
      {/* {currentScreen === 'budget-selection' && (
        <BudgetSelection appView={appView} onBack={handleBudgetBack} onNext={handleBudgetNext} />
      )} */}
      {currentScreen === 'companion-selection' && (
        <CompanionSelection appView={appView} onBack={handleCompanionBack} onNext={handleCompanionNext} />
      )}
      {currentScreen === 'style-selection' && (
        <StyleSelection appView={appView} onBack={handleStyleBack} onNext={handleStyleNext} />
      )}
      {currentScreen === 'pace-selection' && (
        <PaceSelection appView={appView} onBack={handlePaceBack} onNext={handlePaceNext} />
      )}
      {currentScreen === 'itinerary-result' && duration && (
        <ItineraryResult
          city={selectedCity}
          duration={duration}
          // ⚠️ budget을 null로 고정하여 전달
          budget={budget}
          companion={companion}
          styles={styles}
          pace={pace}
          onTaskComplete={handleTaskComplete}
          
          // Task 결과 데이터를 ItineraryResult에 전달
          taskTimes={taskTimes}
          taskClicks={taskClicks}

          onClose={handleResultClose}
          onBackToOptions={handleBackToOptions}
        />
      )}
    </>
  );
}

export default App;