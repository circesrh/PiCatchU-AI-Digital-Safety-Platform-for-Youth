import React, { useState, useEffect, useRef } from 'react'

import pufferfish from '../../assets/pufferfish.png';
import fishVideo from '../../assets/happy.webm';
import bgImage  from '../../assets/background.png'
import gamesIcon from '../../assets/games.png'
import feedIcon  from '../../assets/feed.png'
import scamIcon  from '../../assets/scam.png'

const Homepage = () => {
  const [badgeCount, setBadgeCount] = useState(2)
  const [bubbles, setBubbles]       = useState([])
  const [playing, setPlaying]       = useState(false)
  const bubbleId  = useRef(0)
  const videoRef  = useRef(null)

  const spawnBubble = (burst = false) => {
    const id   = bubbleId.current++
    const size = burst ? 6 + Math.random() * 12 : 8 + Math.random() * 18
    const dur  = burst ? 1.5 + Math.random()    : 3  + Math.random() * 4
    const left = burst ? 100 + (Math.random() - 0.5) * 100 : 20  + Math.random() * 260
    const top  = burst ? 250 + (Math.random() - 0.5) * 60  : 120 + Math.random() * 300
    setBubbles(p => [...p, { id, size, dur, left, top }])
    setTimeout(() => setBubbles(p => p.filter(b => b.id !== id)), (dur + 1.5) * 1000)
  }

  useEffect(() => {
    for (let i = 0; i < 6; i++) setTimeout(() => spawnBubble(), i * 300)
    const iv = setInterval(() => spawnBubble(), 800)
    return () => clearInterval(iv)
  }, [])

  const handleFishClick = () => {
    for (let i = 0; i < 5; i++) spawnBubble(true)
    setPlaying(true)
  }

  const handleVideoEnd = () => {
    setPlaying(false)
  }

  useEffect(() => {
    if (playing && videoRef.current) {
      videoRef.current.currentTime = 0
      videoRef.current.play()
    }
  }, [playing])

  return (
    <>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Nunito:wght@700;800&display=swap');
        .font-nunito { font-family: 'Nunito', sans-serif; }

        @keyframes fishFloat {
          0%,100% { transform: translateX(-50%) translateY(0px); }
          50%      { transform: translateX(-50%) translateY(-14px); }
        }
        @keyframes floatBubble {
          0%   { transform: translateY(0) scale(1);       opacity: 0.7; }
          50%  { transform: translateY(-30px) scale(1.05); opacity: 0.9; }
          100% { transform: translateY(-80px) scale(0.7);  opacity: 0; }
        }
        @keyframes videoPopIn {
          0%   { transform: translateX(-50%) scale(0.6); opacity: 0; }
          60%  { transform: translateX(-50%) scale(1.08); opacity: 1; }
          100% { transform: translateX(-50%) scale(1);    opacity: 1; }
        }

        .animate-fish-float { animation: fishFloat 3.5s ease-in-out infinite; }
        .animate-bubble     { animation: floatBubble linear forwards; }
        .animate-video-pop  { animation: videoPopIn 0.35s cubic-bezier(.22,1,.36,1) forwards; }

        .gear-btn { transition: transform 0.2s; }
        .gear-btn:hover { transform: scale(1.08) rotate(30deg); }
      `}</style>

      <div className="font-nunito min-h-screen flex items-center justify-center bg-[#8ab4c8]">
        <div
          className="relative overflow-hidden rounded-[44px]"
          style={{
            width: 320,
            height: 670,
            backgroundImage: `url(${bgImage})`,
            backgroundSize: 'cover',
            backgroundPosition: 'center',
            boxShadow: '0 30px 80px rgba(0,0,0,0.35),inset 0 1px 0 rgba(255,255,255,0.6)',
          }}
        >

          {/* Badge */}
          <button
            onClick={() => {}}
            className="absolute top-12 left-5 w-11 h-11 rounded-full bg-white flex items-center justify-center text-xl font-extrabold text-[#2a6a9e] z-10 shadow-lg hover:scale-105 active:scale-95 transition-transform select-none cursor-pointer"
          >
            {badgeCount}
          </button>

          {/* Gear */}
          <button className="absolute top-12 right-5 w-11 h-11 rounded-[14px] bg-[#3a8ec8] flex items-center justify-center z-10 shadow-lg active:scale-95 cursor-pointer">
            <svg width="22" height="22" viewBox="0 0 24 24" fill="white">
              <path d="M12 15.5A3.5 3.5 0 018.5 12 3.5 3.5 0 0112 8.5a3.5 3.5 0 013.5 3.5 3.5 3.5 0 01-3.5 3.5m7.43-2.92c.04-.36.07-.73.07-1.08s-.03-.73-.07-1.08l2.3-1.8c.21-.16.27-.46.13-.7l-2.18-3.78c-.14-.24-.42-.32-.66-.24l-2.72 1.09c-.57-.44-1.18-.8-1.85-1.08L14.13 1.5c-.05-.26-.27-.5-.55-.5h-4.36c-.28 0-.5.24-.55.5L8.26 4.42c-.67.28-1.28.64-1.85 1.08L3.69 4.41c-.24-.08-.52 0-.66.24L.85 8.43c-.14.24-.07.54.13.7l2.3 1.8C3.24 11.27 3.21 11.64 3.21 12s.03.73.07 1.08l-2.3 1.8c-.2.16-.27.46-.13.7l2.18 3.78c.14.24.42.32.66.24l2.72-1.09c.57.44 1.18.8 1.85 1.08l.41 2.92c.05.26.27.5.55.5h4.36c.28 0 .5-.24.55-.5l.41-2.92c.67-.28 1.28-.64 1.85-1.08l2.72 1.09c.24.08.52 0 .66-.24l2.18-3.78c.14-.24.07-.54-.13-.7l-2.3-1.8z"/>
            </svg>
          </button>

          {/* Bubbles */}
          <div className="absolute inset-0 pointer-events-none z-[2]">
            {bubbles.map(b => (
              <div
                key={b.id}
                className="absolute rounded-full animate-bubble"
                style={{
                  width:  b.size,
                  height: b.size,
                  left:   b.left,
                  top:    b.top,
                  background: 'rgba(255,255,255,0.45)',
                  border: '1.5px solid rgba(255,255,255,0.7)',
                  animationDuration: `${b.dur}s`,
                }}
              />
            ))}
          </div>

          {/* Pufferfish image — float animation, hidden when video plays */}
          {!playing && (
            <div
              onClick={handleFishClick}
              className="absolute left-1/2 z-[5] cursor-pointer animate-fish-float"
              style={{
                top: 190,
                filter: 'drop-shadow(0 12px 28px rgba(60,120,200,0.22))',
              }}
            >
              <img
                src={pufferfish}
                alt="pufferfish"
                className="w-[150px] h-[150px] object-contain"
                style={{ mixBlendMode: 'multiply' }}
              />
            </div>
          )}

          {/* Video — plays on tap, same position, pop-in animation */}
          {playing && (
            <div
              className="absolute left-1/2 z-[6] animate-video-pop"
              style={{ top: 160 }}
            >
              <video
                ref={videoRef}
                src={fishVideo}
                onEnded={handleVideoEnd}
                muted
                playsInline
                className="w-[190px] h-[190px] object-contain"
                style={{ filter: 'drop-shadow(0 12px 28px rgba(60,120,200,0.3))' }}
              />
            </div>
          )}


          {/* Bottom navbar */}
          <div
            className="absolute bottom-0 left-0 right-0 flex items-end justify-around pb-10 z-10"
            style={{
              height: 170,
            }}
          >
            {/* Games */}
            <div className="flex flex-col items-center gap-1.5 cursor-pointer group">
              <div className="w-[62px] h-[62px] rounded-[20px] bg-white flex items-center justify-center shadow-md transition-transform duration-150 group-hover:-translate-y-1 group-active:scale-90">
                <img src={gamesIcon} className="w-8 h-8 object-contain" />
              </div>
              <span className="text-[11px] font-bold text-[#5a8aaa]">Games</span>
            </div>

            {/* Feed */}
            <div className="flex flex-col items-center gap-1.5 cursor-pointer group">
              <div className="w-[62px] h-[62px] rounded-[20px] bg-white flex items-center justify-center shadow-md transition-transform duration-150 group-hover:-translate-y-1 group-active:scale-90">
                <img src={feedIcon} className="w-8 h-8 object-contain" />
              </div>
              <span className="text-[11px] font-bold text-[#5a8aaa]">Feed</span>
            </div>

            {/* Scam Detection */}
            <div className="flex flex-col items-center gap-1.5 cursor-pointer group">
              <div className="w-[62px] h-[62px] rounded-[20px] bg-white flex items-center justify-center shadow-md transition-transform duration-150 group-hover:-translate-y-1 group-active:scale-90">
                <img src={scamIcon} className="w-8 h-8 object-contain" />
              </div>
              <span className="text-[11px] font-bold text-[#5a8aaa] text-center">Scam Detection</span>
            </div>
          </div>

        </div>
      </div>
    </>
  )
}

export default Homepage