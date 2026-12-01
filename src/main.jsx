import React, { useRef, useState } from 'react';
import { createRoot } from 'react-dom/client';
import './styles.css';

const stars = Array.from({ length: 48 }, (_, i) => ({
  left: `${(i * 71 + 13) % 99}%`,
  top: `${(i * i * 17 + i * 23 + 5) % 97}%`,
  opacity: 0.2 + (i % 5) * 0.14,
}));

function App() {
  const [isOpen, setIsOpen] = useState(false);
  const [candlesLit, setCandlesLit] = useState(true);
  const letter = useRef(null);

  function openLetter() {
    setIsOpen(true);
    requestAnimationFrame(() => letter.current?.focus());
  }

  return (
    <main className="scene">
      <div className="stars" aria-hidden="true">
        {stars.map((style, i) => <span key={i} style={style}>{i % 8 === 0 ? '✦' : '·'}</span>)}
      </div>
      <div className="moon" aria-hidden="true" />
      <div className="frame">
        <header>
          <p className="postmark"><span aria-hidden="true">✦</span> Across the miles <span aria-hidden="true">✦</span></p>
          <h1>Happy birthday,<br /><em>my love.</em></h1>
          <p className="dedication">I wish I could be there to steal the first bite of cake.</p>
        </header>

        {!isOpen && (
          <button className="open-letter" onClick={openLetter}>
            <span className="envelope" aria-hidden="true">
              <span className="envelope-fold" />
              <span className="envelope-flap" />
              <span className="seal">♥</span>
            </span>
            <span className="button-label">Open your letter <span aria-hidden="true">↗</span></span>
          </button>
        )}

        {isOpen && (
          <article className="letter" ref={letter} tabIndex={-1} aria-labelledby="letter-heading">
            <h2 id="letter-heading">Happy 26th birthday, my love. 🎂❤️</h2>
            <p>Today I'm thinking about the day you were born, and I'm so thankful for it. Without it I wouldn't have you, and you're the best thing that ever happened to my heart.</p>
            <p>You love in a way that doesn't need a hug to be felt. Across every mile and every time zone, I've never doubted for a second that I'm cherished. You show up for me, you listen, you make me feel safe, and you make me believe in us even on the days when missing you is hard. Loving you has made me softer, braver, and happier than I knew I could be.</p>
            <p>I want you to know how much I believe in you. You have a good heart, a strong mind, and a quiet determination that I admire so much. I know you're going to build something beautiful with your life. I wish for the career you dream about and the success you've earned with every late night and every sacrifice. I wish for peace in your heart and good health in your body. I wish that every door you've been knocking on finally opens, and that you walk through with the confidence you deserve.</p>
            <p>Whatever your future holds, I want you to remember that you never have to chase it alone. I'll be cheering for you louder than anyone, holding your hand through the hard moments and celebrating every win with you. My dream for you is a life full of success, joy, and love, and I hope I get to be a part of every chapter.</p>
            <p>I can't wait for the day we're finally in the same place and I can hold you without a screen between us. Until then, my heart stays with you.</p>
            <p className="signature">Happy birthday, my Baby. May this year be your best one yet. I love you, today and always. 🎉💖</p>
            <div className="birthday-extra">
              <div className="cake" aria-hidden="true">
                <span className="candle">
                  <span className={candlesLit ? 'flame' : 'flame flame-out'} />
                </span>
                <span className="cake-base" />
              </div>
              <button
                className="wish-button"
                onClick={() => setCandlesLit(false)}
                disabled={!candlesLit}
              >
                {candlesLit ? 'Blow out the candle' : 'Candle blown out'}
              </button>
              <p className="wish-message" role="status">
                {candlesLit ? 'Close your eyes and make a wish.' : 'I hope your wish comes true. Mine is more birthdays by your side. ♡'}
              </p>
            </div>
          </article>
        )}
      </div>
    </main>
  );
}

createRoot(document.getElementById('root')).render(<App />);
