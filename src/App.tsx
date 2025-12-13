import { useState } from 'react';
import HomeScreen from './components/HomeScreen';
import RecommendationIntro from './components/RecommendationIntro';
import CitySelection from './components/CitySelection';
import DurationSelection, { DurationData } from './components/DurationSelection';
import BudgetSelection, { BudgetData } from './components/BudgetSelection';
import CompanionSelection from './components/CompanionSelection';
import StyleSelection from './components/StyleSelection';
import PaceSelection from './components/PaceSelection';
import ItineraryResult from './components/ItineraryResult';

type Screen = 
  | 'home'
  | 'recommendation-intro'
  | 'city-selection'
  | 'duration-selection'
  | 'budget-selection'
  | 'companion-selection'
  | 'style-selection'
  | 'pace-selection'
  | 'itinerary-result';

interface AppProps {
  appView?: boolean;
}

function App({ appView = false }: AppProps) {
  const [currentScreen, setCurrentScreen] = useState<Screen>('home');
  const [selectedCity, setSelectedCity] = useState<string>('');
  const [duration, setDuration] = useState<DurationData | null>(null);
  const [budget, setBudget] = useState<BudgetData | null>(null);
  const [companion, setCompanion] = useState<string>('');
  const [styles, setStyles] = useState<string[]>([]);
  const [pace, setPace] = useState<number>(50);

  const handleNavigateToRecommendation = () => {
    setCurrentScreen('recommendation-intro');
  };

  const handleCloseRecommendation = () => {
    setCurrentScreen('home');
  };

  const handleStartRecommendation = () => {
    setCurrentScreen('city-selection');
  };

  const handleCityBack = () => {
    setCurrentScreen('recommendation-intro');
  };

  const handleCityNext = (city: string) => {
    setSelectedCity(city);
    setCurrentScreen('duration-selection');
  };

  const handleDurationBack = () => {
    setCurrentScreen('city-selection');
  };

  const handleDurationNext = (data: DurationData) => {
    setDuration(data);
    setCurrentScreen('budget-selection');
  };

  const handleBudgetBack = () => {
    setCurrentScreen('duration-selection');
  };

  const handleBudgetNext = (data: BudgetData) => {
    setBudget(data);
    setCurrentScreen('companion-selection');
  };

  const handleCompanionBack = () => {
    setCurrentScreen('budget-selection');
  };

  const handleCompanionNext = (companion: string) => {
    setCompanion(companion);
    setCurrentScreen('style-selection');
  };

  const handleStyleBack = () => {
    setCurrentScreen('companion-selection');
  };

  const handleStyleNext = (selectedStyles: string[]) => {
    setStyles(selectedStyles);
    setCurrentScreen('pace-selection');
  };

  const handlePaceBack = () => {
    setCurrentScreen('style-selection');
  };

  const handlePaceNext = (paceValue: number) => {
    setPace(paceValue);
    setCurrentScreen('itinerary-result');
  };

  const handleResultClose = () => {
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
      {currentScreen === 'budget-selection' && (
        <BudgetSelection appView={appView} onBack={handleBudgetBack} onNext={handleBudgetNext} />
      )}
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
          budget={budget}
          companion={companion}
          styles={styles}
          pace={pace}
          onClose={handleResultClose}
          onBackToOptions={handleBackToOptions}
        />
      )}
    </>
  );
}

export default App;
