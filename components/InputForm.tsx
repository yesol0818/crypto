import React from 'react';

interface InputFormProps {
  userInput: string;
  setUserInput: (value: string) => void;
  onAnalyze: (query?: string) => void;
  isLoading: boolean;
  activeTab: 'crypto' | 'events';
}

const cryptoExampleQueries = ["최근 주목받는 코인", "AI 관련 코인 분석", "DeFi 유망주", "지금 시장 전략"];
const eventsExampleQueries = ["오늘 주요 이벤트", "이번 주 CPI 발표", "다음 FOMC 일정", "3월 중요 일정"];

export const InputForm: React.FC<InputFormProps> = ({ userInput, setUserInput, onAnalyze, isLoading, activeTab }) => {
  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onAnalyze();
  };
  
  const handleExampleClick = (query: string) => {
    setUserInput(query);
    onAnalyze(query);
  };

  const placeholder = activeTab === 'crypto' 
    ? "궁금한 코인이나 섹터를 입력하세요 (예: AI 관련 코인)" 
    : "날짜나 이벤트를 입력하세요 (예: 오늘)";
    
  const exampleQueries = activeTab === 'crypto' ? cryptoExampleQueries : eventsExampleQueries;

  return (
    <div className="mb-8 p-6 bg-gray-800/50 rounded-lg shadow-lg border border-gray-700">
      <form onSubmit={handleSubmit} className="flex flex-col sm:flex-row gap-4">
        <input
          type="text"
          value={userInput}
          onChange={(e) => setUserInput(e.target.value)}
          placeholder={placeholder}
          className="flex-grow bg-gray-700 text-gray-100 placeholder-gray-400 border border-gray-600 rounded-md py-3 px-4 focus:outline-none focus:ring-2 focus:ring-cyan-500 transition duration-200"
          disabled={isLoading}
        />
        <button
          type="submit"
          disabled={isLoading}
          className="bg-gradient-to-r from-cyan-500 to-blue-600 hover:from-cyan-600 hover:to-blue-700 text-white font-bold py-3 px-6 rounded-md transition duration-200 ease-in-out transform hover:scale-105 disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center"
        >
          {isLoading ? (
            <>
              <svg className="animate-spin -ml-1 mr-3 h-5 w-5 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
              </svg>
              분석 중...
            </>
          ) : (
            <>
              <i className="fas fa-magnifying-glass-chart mr-2"></i>
              분석하기
            </>
          )}
        </button>
      </form>
      <div className="mt-4 flex flex-wrap gap-2">
        <span className="text-sm text-gray-400 mr-2">예시:</span>
        {exampleQueries.map((query) => (
           <button 
             key={query}
             onClick={() => handleExampleClick(query)}
             disabled={isLoading}
             className="text-sm bg-gray-700 hover:bg-gray-600 text-cyan-300 px-3 py-1 rounded-full transition duration-200 disabled:opacity-50 disabled:cursor-not-allowed"
           >
             {query}
           </button>
        ))}
      </div>
    </div>
  );
};