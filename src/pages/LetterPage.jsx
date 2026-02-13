import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';

const letterLines = [
  "To My One and Only,",
  "",
  "I never believed in fairy tales",
  "until you walked into my life.",
  "You turned ordinary moments",
  "into something I never want to forget.",
  "",
  "When I'm with you, time stands still",
  "and the world feels just right.",
  "Your voice is my calm,",
  "your touch is my comfort,",
  "and your heart is my home.",
  "",
  "I don't need grand gestures",
  "or perfect days — I just need you.",
  "You are my favorite hello",
  "and my hardest goodbye.",
  "",
  "So here's my promise to you:",
  "I will love you on your best days,",
  "hold you on your worst,",
  "and choose you every single time.",
  "",
  "You are the love of my life.",
  "",
  "Yours completely,",
  "Now and Always ❤"
];

const LetterPage = () => {
  const navigate = useNavigate();
  const [visibleLines, setVisibleLines] = useState(0);
  const [showButton, setShowButton] = useState(false);

  useEffect(() => {
    const timer = setInterval(() => {
      setVisibleLines(prev => {
        if (prev >= letterLines.length) {
          clearInterval(timer);
          setTimeout(() => setShowButton(true), 500);
          return prev;
        }
        return prev + 1;
      });
    }, 200);
    return () => clearInterval(timer);
  }, []);

  const skipAnimation = () => {
    setVisibleLines(letterLines.length);
    setShowButton(true);
  };

  return (
    <div className="letter-page">
      <div className="letter-bg-decor">
        {[...Array(6)].map((_, i) => (
          <div key={i} className="bg-rose" style={{
            left: `${Math.random() * 100}%`,
            top: `${Math.random() * 100}%`,
            animationDelay: `${i * 0.5}s`,
          }}>
          </div>
        ))}
      </div>

      <div className="letter-container">
        <div className="letter-paper">
          <div className="letter-wax-seal">❤</div>
          <div className="letter-content">
            {letterLines.map((line, index) => (
              <p
                key={index}
                className={`letter-line ${index < visibleLines ? 'visible' : ''} ${index === 0 ? 'greeting' : ''} ${line === '' ? 'spacer' : ''}`}
              >
                {line || '\u00A0'}
              </p>
            ))}
          </div>
          <div className="letter-footer-decor">
            <span></span>
          </div>
        </div>

        {visibleLines < letterLines.length && (
          <button className="skip-btn" onClick={skipAnimation}>
            Skip Animation
          </button>
        )}

        {showButton && (
          <div className="letter-nav">
            <button className="valentine-btn" onClick={() => navigate('/gallery')}>
              See Our Memories ✨
            </button>
          </div>
        )}
      </div>
    </div>
  );
};

export default LetterPage;
