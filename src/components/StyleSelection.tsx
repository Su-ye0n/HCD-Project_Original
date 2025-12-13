import { ArrowLeft, Camera } from 'lucide-react';
import { useState } from 'react';

interface StyleSelectionProps {
  appView?: boolean;
  onBack: () => void;
  onNext: (styles: string[]) => void;
}

const travelStyles = [
  '체험·액티비티',
  'SNS 핫플레이스',
  '자연과 함께',
  '유명 관광지는 필수',
  '여유롭게 힐링',
  '문화·예술·역사',
  '여행지 느낌 물씬',
  '쇼핑은 열정적으로',
  '관광보다 먹방',
];

const detailedThemes: Record<string, string[]> = {
  '문화·예술·역사': ['음악', '미술', '박물관', '고궁', '전통문화', '건축'],
  '체험·액티비티': ['스포츠', '어드벤처', '워터스포츠', '윈터스포츠', '야외활동'],
  '자연과 함께': ['산', '바다', '호수', '공원', '동물원', '식물원'],
};

function StyleSelection({ appView = false, onBack, onNext }: StyleSelectionProps) {
  const [selectedStyles, setSelectedStyles] = useState<string[]>([]);
  const [expandedStyle, setExpandedStyle] = useState<string | null>(null);
  const [selectedDetailedThemes, setSelectedDetailedThemes] = useState<Record<string, string[]>>({});

  const toggleStyle = (style: string) => {
    setSelectedStyles((prev) =>
      prev.includes(style) ? prev.filter((s) => s !== style) : [...prev, style]
    );
    if (detailedThemes[style]) {
      setExpandedStyle(expandedStyle === style ? null : style);
    }
  };

  const toggleDetailedTheme = (style: string, theme: string) => {
    setSelectedDetailedThemes((prev) => {
      const current = prev[style] || [];
      const updated = current.includes(theme)
        ? current.filter((t) => t !== theme)
        : [...current, theme];
      return { ...prev, [style]: updated };
    });
  };

  const handleNext = () => {
    if (selectedStyles.length > 0) {
      onNext(selectedStyles);
    }
  };

  return (
    <div className="min-h-screen bg-white flex flex-col">
      <div className="flex items-center justify-between p-4 border-b">
        <button
          onClick={onBack}
          className="p-2 hover:bg-gray-100 rounded-lg transition-colors"
        >
          <ArrowLeft className="w-6 h-6" />
        </button>
        <span className="text-sm font-medium text-blue-500">5/6</span>
      </div>

      <div className="flex-1 overflow-y-auto pb-24">
        <div className="text-center py-8">
          <div className="w-20 h-20 bg-blue-100 rounded-full mx-auto mb-4 flex items-center justify-center">
            <Camera className="w-10 h-10 text-blue-500" />
          </div>
          <h1 className="text-2xl font-bold mb-2">내가 선호하는 여행 스타일은?</h1>
          <p className="text-gray-500">다중 선택이 가능해요.</p>
        </div>

        <div className="px-6 space-y-4">
          <div className="grid grid-cols-2 gap-3 max-w-md mx-auto">
            {travelStyles.map((style) => {
              const selected = selectedStyles.includes(style);
              const hasDetails = detailedThemes[style];
              const isExpanded = expandedStyle === style;
              return (
                <div key={style} className="space-y-2">
                  <button
                    onClick={() => toggleStyle(style)}
                    className={`w-full py-4 px-4 rounded-full text-center font-medium transition-all ${
                      selected
                        ? 'bg-blue-500 text-white shadow-md'
                        : 'bg-gray-50 text-gray-700 hover:bg-gray-100'
                    }`}
                  >
                    {style}
                    {hasDetails && (
                      <span className="ml-2 text-xs">
                        {isExpanded ? '▼' : '▶'}
                      </span>
                    )}
                  </button>
                  {hasDetails && isExpanded && (
                    <div className="grid grid-cols-2 gap-2 pl-2">
                      {detailedThemes[style].map((theme) => {
                        const themeSelected = selectedDetailedThemes[style]?.includes(theme);
                        return (
                          <button
                            key={theme}
                            onClick={(e) => {
                              e.stopPropagation();
                              toggleDetailedTheme(style, theme);
                            }}
                            className={`py-2 px-3 rounded-lg text-xs font-medium transition-all ${
                              themeSelected
                                ? 'bg-blue-400 text-white'
                                : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
                            }`}
                          >
                            {theme}
                          </button>
                        );
                      })}
                    </div>
                  )}
                </div>
              );
            })}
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
          disabled={selectedStyles.length === 0}
          className={`w-full py-4 rounded-xl font-bold transition-all ${
            selectedStyles.length > 0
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

export default StyleSelection;


