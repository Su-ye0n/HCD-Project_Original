import { ArrowLeft, DollarSign } from 'lucide-react';
import { useState } from 'react';

interface BudgetSelectionProps {
  appView?: boolean;
  onBack: () => void;
  onNext: (data: BudgetData) => void;
}

export interface BudgetData {
  budget?: number;
}

function BudgetSelection({ appView = false, onBack, onNext }: BudgetSelectionProps) {
  const [budget, setBudget] = useState<string>('');

  const handleNext = () => {
    // 만원 단위를 원 단위로 변환 (1만원 = 10000원)
    const data: BudgetData = {
      budget: budget ? Number(budget) * 10000 : undefined,
    };
    onNext(data);
  };

  const hasBudget = !!budget;
  const isValid = !budget || Number(budget) > 0;

  return (
    <div className="min-h-screen bg-white flex flex-col">
      <div className="flex items-center justify-between p-4 border-b">
        <button
          onClick={onBack}
          className="p-2 hover:bg-gray-100 rounded-lg transition-colors"
        >
          <ArrowLeft className="w-6 h-6" />
        </button>
        <span className="text-sm font-medium text-blue-500">3/6</span>
      </div>

      <div className="flex-1 overflow-y-auto pb-24">
        <div className="text-center py-6">
          <div className="w-20 h-20 bg-blue-100 rounded-full mx-auto mb-4 flex items-center justify-center">
            <DollarSign className="w-10 h-10 text-blue-500" />
          </div>
          <h1 className="text-2xl font-bold mb-2">예산 범위는?</h1>
          <p className="text-gray-700 font-medium mb-1">하루 기준 예산</p>
          <p className="text-gray-500 text-sm mb-2">일반적으로 하루 30만원이 평균입니다</p>
          <p className="text-gray-500 text-xs">선택사항입니다. 건너뛰려면 다음을 눌러주세요.</p>
        </div>

        <div className="px-4 space-y-6 max-w-md mx-auto">
          <div className="bg-gray-50 rounded-2xl p-6">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                예산 (만원)
              </label>
              <div className="relative">
                <input
                  type="number"
                  value={budget}
                  onChange={(e) => setBudget(e.target.value)}
                  placeholder="예: 30"
                  min="0"
                  className="w-full px-4 py-3 rounded-lg border border-gray-300 focus:outline-none focus:ring-2 focus:ring-blue-500 pr-16"
                />
                <span className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-500">만원</span>
              </div>
            </div>
          </div>

          {/* 선택된 정보 요약 */}
          {hasBudget && isValid && (
            <div className="bg-green-50 rounded-2xl p-4 border border-green-200">
              <h3 className="font-bold text-green-900 mb-2">설정된 예산 (하루 기준)</h3>
              <div className="text-sm text-green-700">
                {Number(budget).toLocaleString()}만원
              </div>
            </div>
          )}

          <div className="bg-blue-50 rounded-lg p-4 text-sm text-gray-600">
            <p className="font-medium mb-1">💡 예산을 설정하면</p>
            <p>AI가 설정한 예산 내에서 최적의 일정을 추천해드립니다.</p>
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
          disabled={!isValid}
          className={`w-full py-4 rounded-xl font-bold transition-all ${
            isValid
              ? 'bg-blue-500 text-white hover:bg-blue-600'
              : 'bg-gray-200 text-gray-400 cursor-not-allowed'
          }`}
        >
          {hasBudget ? '다음' : '건너뛰기'}
        </button>
      </div>
    </div>
  );
}

export default BudgetSelection;

