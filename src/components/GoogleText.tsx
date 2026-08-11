import React from 'react';

interface GoogleTextProps {
  className?: string;
}

/**
 * Renders the word 'Google' styled with official Google brand colors:
 * G (Blue: #4285F4)
 * o (Red: #EA4335)
 * o (Yellow: #FBBC05)
 * g (Blue: #4285F4)
 * l (Green: #34A853)
 * e (Red: #EA4335)
 */
export const GoogleText: React.FC<GoogleTextProps> = ({ className = '' }) => {
  return (
    <span className={`inline-block whitespace-nowrap font-extrabold ${className}`}>
      <span style={{ color: '#4285F4' }}>G</span>
      <span style={{ color: '#EA4335' }}>o</span>
      <span style={{ color: '#FBBC05' }}>o</span>
      <span style={{ color: '#4285F4' }}>g</span>
      <span style={{ color: '#34A853' }}>l</span>
      <span style={{ color: '#EA4335' }}>e</span>
    </span>
  );
};
