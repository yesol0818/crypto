
import React from 'react';

interface ErrorMessageProps {
  message: string;
}

export const ErrorMessage: React.FC<ErrorMessageProps> = ({ message }) => (
  <div className="flex flex-col items-center justify-center h-full text-red-400 bg-red-900/20 rounded-lg p-4">
    <i className="fas fa-exclamation-triangle text-4xl mb-3"></i>
    <h3 className="text-xl font-semibold">오류 발생</h3>
    <p className="mt-2 text-center text-red-300">{message}</p>
  </div>
);
