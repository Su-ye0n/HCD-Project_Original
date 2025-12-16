import { ArrowLeft } from 'lucide-react';
import { useState } from 'react';

interface CitySelectionProps {
  appView?: boolean;
  onBack: () => void;
  onNext: (city: string) => void;
}

const cities = {
  일본: [
    '도쿄', '오사카', '후쿠오카', '시즈오카', '오키나와', '나고야', '삿포로'
  ],

  '중화/중국': [
    '가오슝', '칭다오', '홍콩', '타이베이', '상하이', '베이징'
  ],

  대한민국: [
    '가평/양평', '강릉/속초', '경주', '부산', '여수', '인천', '전주', '제주', '춘천/홍천', '태안', '통영/거제/남해', '포항/안동'
  ],
  
  유럽: [
    '파리', '런던', '로마', '바르셀로나', '프라하', '베를린', '암스테르담',
    '비엔나', '부다페스트', '취리히', '베니스', '피렌체', '밀라노', '아테네',
    '이스탄불', '리스본', '마드리드', '뮌헨', '브뤼셀', '코펜하겐', '스톡홀름',
    '오슬로', '헬싱키', '더블린', '에든버러'
  ],

  동남아시아: [
    '나트랑', '치앙마이', '푸꾸옥', '라오스', '쿠알라룸푸르', '달랏', '다낭', '방콕', '세부', '코타키나발루', '싱가포르', '하노이', '호치민', '발리', '푸켓', '보라카이'
  ],

  서아시아: [
    '두바이'
  ],

  미주: [
    '벤쿠버', '샌프란시스코', '토론토', '하와이', '뉴욕', '로스앤젤레스'
  ],

  남태평양: [
    '시드니', '멜버른', '괌', '사이판'
  ]
};

function CitySelection({ appView = false, onBack, onNext }: CitySelectionProps) {
  const [selectedCity, setSelectedCity] = useState<string | null>(null);

  const handleCitySelect = (city: string) => {
    setSelectedCity(city);
  };

  const handleNext = () => {
    if (selectedCity) {
      onNext(selectedCity);
    }
  };

  const regionKeys = Object.keys(cities);

  return (
    <div className="min-h-screen bg-white flex flex-col">
      <div className="flex items-center justify-between p-4 border-b">
        <button
          onClick={onBack}
          className="p-2 hover:bg-gray-100 rounded-lg transition-colors"
        >
          <ArrowLeft className="w-6 h-6" />
        </button>
        <span className="text-sm font-medium text-blue-500">1/5</span> 
      </div>

      <div className="flex-1 overflow-y-auto pb-24">
        <div className="text-center py-8">
          <div className="w-20 h-20 bg-blue-100 rounded-full mx-auto mb-4 flex items-center justify-center">
            <span className="text-4xl">🌍</span>
          </div>
          <h1 className="text-2xl font-bold mb-2">떠나고 싶은 도시는?</h1>
          <p className="text-gray-500">도시 1곳을 선택해 주세요</p>
        </div>

        <div className="px-6 space-y-4">
          
          {regionKeys.map((region) => (
            <div key={region} className="space-y-4">
              <h3 className="text-lg font-bold text-gray-800 border-b pb-2">{region}</h3>
              
              <div className="grid grid-cols-2 gap-3">
                {cities[region as keyof typeof cities].map((city) => {
                  const isSelected = selectedCity === city;
                  return (
                    <button
                      key={city}
                      onClick={() => handleCitySelect(city)}
                      // ⚠️ 선택 상태에 따른 스타일 변경: 배경은 유지 또는 흰색, 테두리는 파란색
                      className={`py-4 px-2 rounded-xl text-center font-medium transition-all border-2 ${
                        isSelected
                          ? 'bg-gray-100 text-gray-900 border-blue-500 shadow-sm' // 선택됨: 파란 테두리, 회색 배경
                          : 'bg-gray-100 text-gray-700 hover:bg-gray-200 border-gray-100' // 미선택: 회색 배경, 투명 테두리
                      }`}
                    >
                      {city}
                    </button>
                  );
                })}
              </div>
            </div>
          ))}
        </div>
      </div>

      <div
        className={`p-4 bg-white border-t fixed bottom-0 left-0 right-0 ${
          appView ? 'max-w-md mx-auto' : ''
        }`}
      >
        <button
          onClick={handleNext}
          disabled={!selectedCity}
          className={`w-full py-4 rounded-xl font-bold transition-all ${
            selectedCity
              ? 'bg-blue-500 text-white hover:bg-blue-600' // ⚠️ 다음 버튼 파란색 계열
              : 'bg-gray-300 text-gray-500 cursor-not-allowed'
          }`}
        >
          다음
        </button>
      </div>
    </div>
  );
}

export default CitySelection;