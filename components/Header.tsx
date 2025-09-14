import React from 'react';

export const Header: React.FC = () => (
  <header className="text-center mb-8">
    <h1 className="text-4xl md:text-5xl font-extrabold text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 to-blue-600 mb-2">
      <i className="fas fa-chart-line mr-3"></i>
      AI 암호화폐 & 시장 분석기
    </h1>
    <p className="text-lg text-gray-400">
      암호화폐 분석과 미국 시장 주요 이벤트를 한 번에 확인하세요.
    </p>
  </header>
);