import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';

const letterLines = [
"To My One and Only,",
"",
"🌟 When I first saw you, I honestly didn’t imagine that you would become someone so important in my life.",
"You were just someone new, someone interesting… but with time, you became someone I couldn’t go a day without thinking about.",
"",
"💖 The more I got to know you, the more I found myself drawn to your heart, your mind, and the beautiful energy you carry.",
"Loving your company didn’t happen all at once… it happened slowly, naturally, and in the most beautiful way.",
"",
"🌸 I didn’t fall in love with you at first sight.",
"Instead, I fell in love with you in moments… in our conversations, in our laughter, in the comfort I feel when I’m with you, and in the little things you do that make you uniquely you.",
"",
"💌 Somewhere along the way, without even planning it, my heart chose you.",
"And deep down, I knew that you were someone I wanted something real, something meaningful, and something special with.",
"",
"🔥 You’ve touched parts of my life and my heart that I didn’t even know were waiting for someone like you.",
"You’ve brought me happiness, peace, and a kind of warmth that feels like home.",
"",
"🌍 Sometimes I sit back and think about how life brought us together, and it honestly amazes me…",
"because meeting you has been one of the most beautiful things that has ever happened to me.",
"",
"💞 I cherish you, I appreciate you, and I’m grateful for every memory we’ve made and every memory we are yet to create.",
"Being with you feels right in a way words can barely explain, and I hope we continue building something beautiful together, step by step, moment by moment.",
"",
"✨ Yours completely,",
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
