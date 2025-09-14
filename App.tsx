import React, { useState, useCallback } from 'react';
import { Header } from './components/Header';
import { InputForm } from './components/InputForm';
import { ResultDisplay } from './components/ResultDisplay';
import { fetchMarketAnalysis } from './services/geminiService';
import { CRYPTO_SYSTEM_PROMPT, EVENTS_SYSTEM_PROMPT } from './constants';

type ActiveTab = 'crypto' | 'events';

const App: React.FC = () => {
  const [userInput, setUserInput] = useState<string>('');
  const [analysisResult, setAnalysisResult] = useState<string>('');
  const [isLoading, setIsLoading] = useState<boolean>(false);
  const [error, setError] = useState<string | null>(null);
  const [activeTab, setActiveTab] = useState<ActiveTab>('crypto');

  const handleAnalyze = useCallback(async (query?: string) => {
    const currentQuery = query || userInput;
    if (!currentQuery) {
      setError(activeTab === 'crypto' ? '분석할 코인이나 질문을 입력해주세요.' : '조회할 날짜나 이벤트를 입력해주세요.');
      return;
    }

    setIsLoading(true);
    setError(null);
    setAnalysisResult('');

    try {
      const systemPrompt = activeTab === 'crypto' ? CRYPTO_SYSTEM_PROMPT : EVENTS_SYSTEM_PROMPT;
      const result = await fetchMarketAnalysis(currentQuery, systemPrompt);
      setAnalysisResult(result);
    } catch (err) {
      if (err instanceof Error) {
        setError(`분석 중 오류가 발생했습니다: ${err.message}`);
      } else {
        setError('알 수 없는 오류가 발생했습니다.');
      }
    } finally {
      setIsLoading(false);
    }
  }, [userInput, activeTab]);

  const switchTab = (tab: ActiveTab) => {
    setActiveTab(tab);
    setUserInput('');
    setAnalysisResult('');
    setError(null);
  }

  return (
    <div className="min-h-screen bg-gray-900 text-gray-100 font-sans">
      <div className="container mx-auto px-4 py-8 max-w-4xl">
        <Header />
        <main>
          <div className="mb-6 flex justify-center border-b border-gray-700">
            <button
              onClick={() => switchTab('crypto')}
              className={`py-3 px-6 text-lg font-semibold transition-colors duration-300 ${activeTab === 'crypto' ? 'text-cyan-400 border-b-2 border-cyan-400' : 'text-gray-500 hover:text-gray-300'}`}
              aria-current={activeTab === 'crypto' ? 'page' : undefined}
            >
              <i className="fas fa-coins mr-2"></i>암호화폐 분석
            </button>
            <button
              onClick={() => switchTab('events')}
              className={`py-3 px-6 text-lg font-semibold transition-colors duration-300 ${activeTab === 'events' ? 'text-cyan-400 border-b-2 border-cyan-400' : 'text-gray-500 hover:text-gray-300'}`}
              aria-current={activeTab === 'events' ? 'page' : undefined}
            >
              <i className="fas fa-calendar-alt mr-2"></i>미국 시장 이벤트
            </button>
          </div>

          <InputForm
            userInput={userInput}
            setUserInput={setUserInput}
            onAnalyze={handleAnalyze}
            isLoading={isLoading}
            activeTab={activeTab}
          />
          <ResultDisplay
            result={analysisResult}
            isLoading={isLoading}
            error={error}
            activeTab={activeTab}
          />
        </main>
      </div>
    </div>
  );
};

export default App;