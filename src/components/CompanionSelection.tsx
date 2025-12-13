import { ArrowLeft, Users } from 'lucide-react';
import { useState } from 'react';

interface CompanionSelectionProps {
  appView?: boolean;
  onBack: () => void;
  onNext: (companion: string) => void;
}

const companions = ['혼자', '친구와', '연인과', '배우자와', '아이와', '부모님과', '기타'];

function CompanionSelection({ appView = false, onBack, onNext }: CompanionSelectionProps) {
  const [selectedCompanion, setSelectedCompanion] = useState<string | null>(null);

  const handleNext = () => {
    if (selectedCompanion) {
      onNext(selectedCompanion);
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
        <span className="text-sm font-medium text-blue-500">4/6</span>
      </div>

      <div className="flex-1 overflow-y-auto pb-24">
        <div className="text-center py-8">
          <div className="w-20 h-20 bg-blue-100 rounded-full mx-auto mb-4 flex items-center justify-center">
            <Users className="w-10 h-10 text-blue-500" />
          </div>
          <h1 className="text-2xl font-bold mb-2">누구와 떠나나요?</h1>
          <p className="text-gray-500">하나를 선택해주세요.</p>
        </div>

        <div className="px-6 space-y-4">
          <div className="grid grid-cols-2 gap-3 max-w-md mx-auto">
            {companions.map((item) => (
              <button
                key={item}
                onClick={() => setSelectedCompanion(item)}
                className={`py-4 px-4 rounded-full text-center font-medium transition-all ${
                  selectedCompanion === item
                    ? 'bg-blue-500 text-white shadow-md'
                    : 'bg-gray-50 text-gray-700 hover:bg-gray-100'
                }`}
              >
                {item}
              </button>
            ))}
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
          disabled={!selectedCompanion}
          className={`w-full py-4 rounded-xl font-bold transition-all ${
            selectedCompanion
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

export default CompanionSelection;


