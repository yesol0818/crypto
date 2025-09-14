import React from 'react';
import { LoadingSpinner } from './LoadingSpinner';
import { ErrorMessage } from './ErrorMessage';

interface ResultDisplayProps {
  result: string;
  isLoading: boolean;
  error: string | null;
  activeTab: 'crypto' | 'events';
}

const renderFormattedText = (text: string) => {
  if (!text) return null;
  
  const cleanText = text.replace(/```/g, '');

  return cleanText.split('\n').map((line, index) => {
    line = line.trim();

    if (line.trim() === '---') {
        return <hr key={index} className="my-6 border-gray-700" />;
    }

    if (line.startsWith('⚠️ **투자 주의사항**')) {
      const message = line.replace('⚠️ **투자 주의사항**:', '').trim();
      return (
          <div key={index} className="my-4 p-4 bg-yellow-900/30 border-l-4 border-yellow-500 text-yellow-200 rounded-r-lg">
              <p className="font-bold flex items-center"><i className="fas fa-exclamation-triangle mr-2"></i>투자 주의사항</p>
              {message && <p className="text-sm mt-1">{message}</p>}
          </div>
      );
    }
    
    if (line.startsWith('## ')) {
      return <h2 key={index} className="text-2xl font-bold text-cyan-400 mt-6 mb-3 border-b-2 border-gray-700 pb-2">{line.replace('## ', '')}</h2>;
    }
    if (line.startsWith('### ')) {
      return <h3 key={index} className="text-xl font-semibold text-gray-200 mt-4 mb-2">{line.replace('### ', '')}</h3>;
    }
    if (line.startsWith('#### ')) {
      return <h4 key={index} className="text-lg font-semibold text-cyan-300 mt-3 mb-1">{line.replace('#### ', '')}</h4>;
    }

    if (line.includes('**:')) {
      const parts = line.split('**:');
      const boldPart = parts[0].replace(/\*\*/g, '');
      return (
          <p key={index} className="my-1 text-gray-300">
              <strong className="font-semibold text-gray-100">{boldPart}</strong>:
              <span>{parts.slice(1).join('**:').trim()}</span>
          </p>
      )
    }

    if (line.startsWith('- ')) {
      const content = line.substring(2);
      const boldParts = content.split('**');
      return (
        <div key={index} className="flex items-start my-1 pl-4">
          <span className="text-cyan-400 mr-2 mt-1">▪</span>
          <p className="flex-1 text-gray-300">
            {boldParts.map((part, i) => 
              i % 2 === 1 ? <strong key={i} className="font-semibold text-gray-100">{part}</strong> : <span key={i}>{part}</span>
            )}
          </p>
        </div>
      );
    }

    if (line.startsWith('**⏰')) { // For event times
      const parts = line.split('|');
      return (
        <p key={index} className="my-2 text-gray-200">
            <strong className="font-semibold text-cyan-300">{parts[0].replace(/\*/g, '').trim()}</strong>
            {parts[1] && ` | ${parts[1].trim()}`}
        </p>
      )
    }
    
    if (line === '') {
      return <div key={index} className="h-4"></div>;
    }

    return <p key={index} className="my-1 text-gray-400">{line}</p>;
  });
};


export const ResultDisplay: React.FC<ResultDisplayProps> = ({ result, isLoading, error, activeTab }) => {
    const CryptoPlaceholder = () => (
        <div className="flex flex-col items-center justify-center h-full text-gray-500">
            <i className="fas fa-rocket text-5xl mb-4"></i>
            <h3 className="text-xl font-semibold">암호화폐 시장 분석을 시작해보세요.</h3>
            <p className="mt-2 text-center">궁금한 코인, 섹터, 시장 트렌드를 입력하고 '분석하기'를 눌러주세요.</p>
        </div>
    );
    
    const EventsPlaceholder = () => (
        <div className="flex flex-col items-center justify-center h-full text-gray-500">
            <i className="fas fa-calendar-check text-5xl mb-4"></i>
            <h3 className="text-xl font-semibold">미국 시장 이벤트를 조회하세요.</h3>
            <p className="mt-2 text-center">날짜(예: 오늘, 이번 주)나 특정 이벤트(예: FOMC)를 입력하고 '분석하기'를 눌러주세요.</p>
        </div>
    );

  return (
    <div className="min-h-[400px] p-6 bg-gray-800 rounded-lg shadow-inner border border-gray-700">
      {isLoading && <LoadingSpinner />}
      {error && <ErrorMessage message={error} />}
      {!isLoading && !error && !result && (
        activeTab === 'crypto' ? <CryptoPlaceholder /> : <EventsPlaceholder />
      )}
      {result && <div className="prose prose-invert max-w-none">{renderFormattedText(result)}</div>}
    </div>
  );
};