import { ArrowLeft, Search, ChevronDown, ChevronUp } from 'lucide-react';
import { useState, useMemo } from 'react';

interface CitySelectionProps {
  appView?: boolean;
  onBack: () => void;
  onNext: (city: string) => void;
}

const cities = {
  일본: [
    '도쿄', '오사카', '교토', '후쿠오카', '오키나와', '홋카이도', '나고야',
    '고베', '히로시마', '나라', '가나자와', '요코하마', '삿포로', '센다이',
    '니가타', '시즈오카', '구마모토', '나가사키'
  ],
  동남아시아: [
    '방콕', '푸켓', '치앙마이', '파타야', '하노이', '호치민', '다낭',
    '나트랑', '세부', '보라카이', '마닐라', '발리', '자카르타', '쿠알라룸푸르',
    '페낭', '랑카위', '싱가포르'
  ],
  대만·홍콩: [
    '타이베이', '가오슝', '타이중', '타이난', '홍콩', '마카오'
  ],
  유럽: [
    '파리', '런던', '로마', '바르셀로나', '프라하', '베를린', '암스테르담',
    '비엔나', '부다페스트', '취리히', '베니스', '피렌체', '밀라노', '아테네',
    '이스탄불', '리스본', '마드리드', '뮌헨', '브뤼셀', '코펜하겐', '스톡홀름',
    '오슬로', '헬싱키', '더블린', '에든버러'
  ],
  중남미: [
    '칸쿤', '멕시코시티', '리우데자네이루', '상파울루', '부에노스아이레스',
    '리마', '쿠스코', '산티아고', '발파라이소', '카르타헤나', '보고타'
  ],
  중동·아프리카: [
    '두바이', '아부다비', '도하', '이스탄불', '카이로', '마라케시', '케이프타운'
  ],
  미국: ['뉴욕', '로스앤젤레스', '샌프란시스코', '라스베이거스', '시애틀', '시카고', '보스턴', '마이애미', '샌디에이고', '하와이'],
  중국·몽골: ['베이징', '상하이', '청두', '광저우', '선전', '항저우', '시안', '칭다오', '대련', '울란바토르'],
  호주·뉴질랜드: ['시드니', '멜버른', '브리즈번', '골드코스트', '케언즈', '퍼스', '애들레이드', '오클랜드', '퀸스타운', '크라이스트처치'],
  남아시아: ['방갈로르', '뭄바이', '델리', '자이푸르', '콜롬보', '몰디브', '네팔', '부탄'],
};

function CitySelection({ appView = false, onBack, onNext }: CitySelectionProps) {
  const [selectedCity, setSelectedCity] = useState<string | null>(null);
  const [expandedRegion, setExpandedRegion] = useState<string | null>(null);
  const [searchQuery, setSearchQuery] = useState<string>('');

  const handleCitySelect = (city: string) => {
    setSelectedCity(city);
  };

  const handleRegionClick = (region: string) => {
    // 같은 지역을 클릭하면 닫기, 다른 지역을 클릭하면 해당 지역 열기
    setExpandedRegion((prev) => (prev === region ? null : region));
    // 지역 선택 시 검색어 초기화
    setSearchQuery('');
  };

  const handleNext = () => {
    if (selectedCity) {
      onNext(selectedCity);
    }
  };

  // 검색어로 도시 필터링
  const filteredCities = useMemo(() => {
    if (!searchQuery.trim()) {
      return [];
    }

    const results: Array<{ city: string; region: string }> = [];
    Object.entries(cities).forEach(([region, cityList]) => {
      cityList.forEach((city) => {
        if (city.includes(searchQuery.trim())) {
          results.push({ city, region });
        }
      });
    });
    return results;
  }, [searchQuery]);

  // 검색어 입력 시 지역 선택 해제
  const handleSearchChange = (value: string) => {
    setSearchQuery(value);
    if (value.trim()) {
      setExpandedRegion(null);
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
          <p className="text-gray-500">추천할 여행지를 알려주세요</p>
        </div>

        <div className="px-4">
          {/* 검색 바 */}
          <div className="mb-6">
            <div className="relative">
              <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => handleSearchChange(e.target.value)}
                placeholder="도시 이름으로 검색"
                className="w-full pl-12 pr-4 py-3 bg-gray-100 rounded-lg border-none focus:outline-none focus:ring-2 focus:ring-blue-500 focus:bg-white text-gray-700 placeholder-gray-400"
              />
            </div>
          </div>

          {/* 검색 결과 */}
          {searchQuery.trim() && (
            <div className="mb-6">
              {filteredCities.length > 0 ? (
                <div className="mb-4">
                  <h3 className="text-lg font-bold text-gray-700 mb-3">
                    검색 결과 ({filteredCities.length}개)
                  </h3>
                  <div className="grid grid-cols-2 gap-3">
                    {filteredCities.map(({ city, region }) => (
                      <button
                        key={`${region}-${city}`}
                        onClick={() => handleCitySelect(city)}
                        className={`py-3 px-4 rounded-lg text-center font-medium transition-all relative ${
                          selectedCity === city
                            ? 'bg-blue-500 text-white shadow-md'
                            : 'bg-gray-50 text-gray-700 hover:bg-gray-100'
                        }`}
                      >
                        <div className="font-semibold">{city}</div>
                        <div className={`text-xs mt-1 ${
                          selectedCity === city ? 'text-blue-100' : 'text-gray-500'
                        }`}>
                          {region}
                        </div>
                      </button>
                    ))}
                  </div>
                </div>
              ) : (
                <div className="text-center py-8 text-gray-500">
                  <p>검색 결과가 없습니다</p>
                  <p className="text-sm mt-2">다른 도시 이름으로 검색해보세요</p>
                </div>
              )}
            </div>
          )}

          {/* 드롭다운 리스트 형식의 지역 선택 */}
          {!searchQuery.trim() && (
            <div className="mb-6">
              <div className="space-y-0">
                {regionKeys.map((region, index) => {
                  const isExpanded = expandedRegion === region;
                  return (
                    <div key={region} className={index > 0 ? 'border-t border-gray-200' : ''}>
                      {/* 지역 헤더 */}
                      <button
                        onClick={() => handleRegionClick(region)}
                        className={`w-full flex items-center justify-between px-4 py-4 transition-colors ${
                          isExpanded 
                            ? 'bg-gray-200' 
                            : 'hover:bg-gray-50'
                        }`}
                      >
                        <span className="text-gray-900 font-medium">{region}</span>
                        {isExpanded ? (
                          <ChevronUp className="w-5 h-5 text-gray-400" />
                        ) : (
                          <ChevronDown className="w-5 h-5 text-gray-400" />
                        )}
                      </button>
                      
                      {/* 확장된 도시 목록 */}
                      {isExpanded && (
                        <div className="border-t border-gray-200">
                          <div className="divide-y divide-gray-200">
                            {Array.from({ length: Math.ceil(cities[region as keyof typeof cities].length / 2) }).map((_, rowIndex) => {
                              const city1 = cities[region as keyof typeof cities][rowIndex * 2];
                              const city2 = cities[region as keyof typeof cities][rowIndex * 2 + 1];
                              return (
                                <div key={rowIndex} className="grid grid-cols-2 divide-x divide-gray-200">
                                  <button
                                    onClick={() => handleCitySelect(city1)}
                                    className={`px-4 py-3 text-center transition-colors ${
                                      selectedCity === city1
                                        ? 'bg-blue-50 text-blue-600'
                                        : 'bg-white text-gray-700 hover:bg-gray-50'
                                    }`}
                                  >
                                    <span className={`font-medium ${
                                      selectedCity === city1 ? 'text-blue-600' : 'text-gray-900'
                                    }`}>
                                      {city1}
                                    </span>
                                  </button>
                                  {city2 && (
                                    <button
                                      onClick={() => handleCitySelect(city2)}
                                      className={`px-4 py-3 text-center transition-colors ${
                                        selectedCity === city2
                                          ? 'bg-blue-50 text-blue-600'
                                          : 'bg-white text-gray-700 hover:bg-gray-50'
                                      }`}
                                    >
                                      <span className={`font-medium ${
                                        selectedCity === city2 ? 'text-blue-600' : 'text-gray-900'
                                      }`}>
                                        {city2}
                                      </span>
                                    </button>
                                  )}
                                  {!city2 && <div></div>}
                                </div>
                              );
                            })}
                          </div>
                        </div>
                      )}
                    </div>
                  );
                })}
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
          disabled={!selectedCity}
          className={`w-full py-4 rounded-xl font-bold transition-all ${
            selectedCity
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

export default CitySelection;
