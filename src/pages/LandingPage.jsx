import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';

const LandingPage = () => {
  const navigate = useNavigate();
  const [answer, setAnswer] = useState(null); // null, 'yes', 'no'
  const [loaded, setLoaded] = useState(false);

  useEffect(() => {
    setTimeout(() => setLoaded(true), 300);
  }, []);

  const handleYes = () => {
    setAnswer('yes');
    setTimeout(() => navigate('/letter'), 1500);
  };

  const handleNo = () => {
    setAnswer('no');
  };

  const handleThinkAgain = () => {
    setAnswer(null);
  };

  return (
    <div className="landing-page">
      <div className="landing-bg">
        <div className="rose-petals">
          {[...Array(20)].map((_, i) => (
            <div
              key={i}
              className="petal"
              style={{
                left: `${Math.random() * 100}%`,
                animationDelay: `${Math.random() * 5}s`,
                animationDuration: `${Math.random() * 5 + 8}s`,
              }}
            />
          ))}
        </div>
      </div>

      <div className={`landing-content ${loaded ? 'visible' : ''}`}>
        {answer === null && (
          <div className="valentine-question">
            <div className="landing-sparkles">
              {[...Array(12)].map((_, i) => (
                <div
                  key={i}
                  className="sparkle-star"
                  style={{
                    left: `${10 + Math.random() * 80}%`,
                    top: `${10 + Math.random() * 80}%`,
                    animationDelay: `${Math.random() * 3}s`,
                  }}
                >
                  ✦
                </div>
              ))}
            </div>

            <h1 className="landing-title">
              <span className="title-line">Will You Be</span>
              <span className="title-line accent">My Valentine?</span>
            </h1>

            <p className="landing-subtitle">I have something special for you...</p>

            <div className="valentine-buttons">
              <button className="valentine-btn glow-btn yes-btn" onClick={handleYes}>
                Yes
              </button>
              <button className="valentine-btn no-btn" onClick={handleNo}>
                No
              </button>
            </div>
          </div>
        )}

        {answer === 'yes' && (
          <div className="valentine-yes">
            <div className="yes-hearts">
              {[...Array(20)].map((_, i) => (
                <span
                  key={i}
                  className="yes-heart"
                  style={{
                    left: `${Math.random() * 100}%`,
                    animationDelay: `${Math.random() * 1}s`,
                    fontSize: `${20 + Math.random() * 30}px`,
                  }}
                >
                  ❤
                </span>
              ))}
            </div>
            <h1 className="landing-title">
              <span className="title-line accent">You just made me</span>
              <span className="title-line">the happiest person alive</span>
            </h1>
          </div>
        )}

        {answer === 'no' && (
          <div className="valentine-no">
            <div className="sad-face">🥺</div>
            <h2 className="no-text">You really don't love me?</h2>
            <p className="no-subtext">My heart is breaking into a million pieces...</p>
            <button className="valentine-btn glow-btn" onClick={handleThinkAgain}>
              Think Again
            </button>
          </div>
        )}
      </div>
    </div>
  );
};

export default LandingPage;
