import React, { useState, useEffect, useRef } from 'react'
import { useNavigate } from 'react-router-dom';

import pufferfish from '../../assets/pufferfish.png';
import fishVideo from '../../assets/happy.webm';
import feedVideo from '../../assets/PipiChanEating.webm';
import grownFishVideo from '../../assets/PipiChanGrown.webm';
import grownFishImage from '../../assets/PipiChanGrown.png';
import bgImage from '../../assets/background2.png'
import gamesIcon from '../../assets/games.png'
import feedIcon from '../../assets/feed.png'
import scamIcon from '../../assets/scam.png'
import Apple from '../../assets/apple.png'
import Milk from '../../assets/milk.png'
import Soup from '../../assets/soup.png'
import eatingSound from '../../assets/EatingSound.mp3'

const Homepage = () => {
  const navigate = useNavigate();
  const [mascotLevel, setMascotLevel] = useState(() => {
    const storedLevel = Number.parseInt(localStorage.getItem('piCatchUMascotLevel') || '1', 10)
    return Number.isNaN(storedLevel) ? 1 : storedLevel
  })
  const [points, setPoints] = useState(() => {
    const storedPoints = Number.parseInt(localStorage.getItem('piCatchUPoints') || '0', 10)
    return Number.isNaN(storedPoints) ? 0 : storedPoints
  })
  const [showFeedMenu, setShowFeedMenu] = useState(false)
  const [showPointsModal, setShowPointsModal] = useState(false)
  const [selectedFoodIndex, setSelectedFoodIndex] = useState(0)
  const [isFeeding, setIsFeeding] = useState(false)
  const [showFoodAnim, setShowFoodAnim] = useState(false)
  const [pendingGrowth, setPendingGrowth] = useState(false)
  const [feedProgress, setFeedProgress] = useState(() => {
    const storedProgress = Number.parseInt(localStorage.getItem('piCatchUFeedProgress') || '0', 10)
    return Number.isNaN(storedProgress) ? 0 : storedProgress
  })
  const [growthStage, setGrowthStage] = useState(() => {
    return localStorage.getItem('piCatchUGrowthStage') || 'normal'
  })
  const [bubbles, setBubbles] = useState([])
  const [playing, setPlaying] = useState(false)
  const bubbleId = useRef(0)
  const videoRef = useRef(null)
  const feedVideoRef = useRef(null)
  const growVideoRef = useRef(null)
  const eatingAudioRef = useRef(null)
  const feedingSoundTimeoutRef = useRef(null)

  const foodItems = [
    { id: 'noodle', label: 'Soup', cost: 16, image: Soup },
    { id: 'apple', label: 'Apple', cost: 10, image: Apple },
    { id: 'milk', label: 'Milk', cost: 5, image: Milk },
  ]

  const spawnBubble = (burst = false) => {
    const id = bubbleId.current++
    const size = burst ? 6 + Math.random() * 12 : 8 + Math.random() * 18
    const dur = burst ? 1.5 + Math.random() : 3 + Math.random() * 4
    const left = burst ? 100 + (Math.random() - 0.5) * 100 : 20 + Math.random() * 260
    const top = burst ? 250 + (Math.random() - 0.5) * 60 : 120 + Math.random() * 300
    setBubbles(p => [...p, { id, size, dur, left, top }])
    setTimeout(() => setBubbles(p => p.filter(b => b.id !== id)), (dur + 1.5) * 1000)
  }

  useEffect(() => {
    for (let i = 0; i < 6; i++) setTimeout(() => spawnBubble(), i * 300)
    const iv = setInterval(() => spawnBubble(), 800)
    return () => clearInterval(iv)
  }, [])

  useEffect(() => {
    localStorage.setItem('piCatchUPoints', String(points))
  }, [points])

  useEffect(() => {
    localStorage.setItem('piCatchUMascotLevel', String(mascotLevel))
  }, [mascotLevel])

  useEffect(() => {
    localStorage.setItem('piCatchUFeedProgress', String(feedProgress))
  }, [feedProgress])

  useEffect(() => {
    localStorage.setItem('piCatchUGrowthStage', growthStage)
  }, [growthStage])

  const handleFishClick = () => {
    if (growthStage !== 'normal') return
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

  useEffect(() => {
    if (isFeeding && feedVideoRef.current) {
      feedVideoRef.current.currentTime = 0
      feedVideoRef.current.play()
    }
    if (feedingSoundTimeoutRef.current) {
      clearTimeout(feedingSoundTimeoutRef.current)
      feedingSoundTimeoutRef.current = null
    }
    if (isFeeding && eatingAudioRef.current) {
      feedingSoundTimeoutRef.current = setTimeout(() => {
        if (!eatingAudioRef.current) return
        eatingAudioRef.current.currentTime = 0
        eatingAudioRef.current.play().catch(() => { })
      }, 600)
    }
    return () => {
      if (feedingSoundTimeoutRef.current) {
        clearTimeout(feedingSoundTimeoutRef.current)
        feedingSoundTimeoutRef.current = null
      }
    }
  }, [isFeeding])

  useEffect(() => {
    if (growthStage === 'growing' && growVideoRef.current) {
      growVideoRef.current.currentTime = 0
      growVideoRef.current.play()
    }
  }, [growthStage])

  const handleFeed = (cost) => {
    if (points < cost) {
      setShowPointsModal(true)
      return false
    }

    const nextPoints = points - cost
    const nextProgress = feedProgress + cost
    setPoints(nextPoints)

    if (growthStage !== 'grown' && nextProgress >= 30) {
      setFeedProgress(30)
      setPendingGrowth(true)
      return true
    }

    setFeedProgress(nextProgress)
    return true
  }

  const handleGrowVideoEnd = () => {
    setGrowthStage('grown')
    setMascotLevel(prev => prev + 1)
  }

  const handlePrevFood = () => {
    setSelectedFoodIndex(prev => (prev - 1 + foodItems.length) % foodItems.length)
  }

  const handleNextFood = () => {
    setSelectedFoodIndex(prev => (prev + 1) % foodItems.length)
  }

  const handleFeedSelected = () => {
    const selected = foodItems[selectedFoodIndex]
    if (!selected) return
    const success = handleFeed(selected.cost)
    if (!success) return

    setShowFoodAnim(true)
    setIsFeeding(true)
    setTimeout(() => setShowFoodAnim(false), 1100)
  }

  const handleFeedVideoEnd = () => {
    setIsFeeding(false)
    if (feedingSoundTimeoutRef.current) {
      clearTimeout(feedingSoundTimeoutRef.current)
      feedingSoundTimeoutRef.current = null
    }
    if (eatingAudioRef.current) {
      eatingAudioRef.current.pause()
      eatingAudioRef.current.currentTime = 0
    }
    if (pendingGrowth) {
      setPendingGrowth(false)
      setGrowthStage('growing')
      setPlaying(false)
    }
  }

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
        @keyframes softIn {
          0%   { transform: translateX(-50%) scale(0.92); opacity: 0; }
          100% { transform: translateX(-50%) scale(1);    opacity: 1; }
        }
        @keyframes menuRise {
          0%   { transform: translateY(24px); opacity: 0; }
          100% { transform: translateY(0);    opacity: 1; }
        }
        @keyframes foodFly {
          0%   { transform: translate(-50%, 20) scale(1); opacity: 1; }
          80%  { transform: translate(-50%, -240px) scale(0.85); opacity: 1; }
          100% { transform: translate(-50%, -245px) scale(0.7); opacity: 0; }
        }

        .animate-fish-float { animation: fishFloat 3.5s ease-in-out infinite; }
        .animate-bubble     { animation: floatBubble linear forwards; }
        .animate-video-pop  { animation: videoPopIn 0.35s cubic-bezier(.22,1,.36,1) forwards; }
        .animate-soft-in    { animation: softIn 0.3s ease-out forwards; }
        .animate-menu-rise  { animation: menuRise 0.25s ease-out forwards; }
        .animate-food-fly   { animation: foodFly 1s ease-in forwards; }

        .gear-btn { transition: transform 0.2s; }
        .gear-btn:hover { transform: scale(1.08) rotate(30deg); }
      `}</style>

      <div className="font-nunito min-h-screen flex items-center justify-center bg-[#8ab4c8]">
        <div
          className="relative overflow-hidden w-full h-full"
          style={{
            width: '100%',
            height: '100vh',
            backgroundImage: `url(${bgImage})`,
            backgroundSize: 'cover',
            backgroundPosition: 'center',
            boxShadow: '0 30px 80px rgba(0,0,0,0.35),inset 0 1px 0 rgba(255,255,255,0.6)',
          }}
        >
          <audio ref={eatingAudioRef} src={eatingSound} preload="auto" />

          {/* Badge */}
          <button
            onClick={() => { }}
            className="absolute top-12 left-5 w-11 h-11 rounded-full bg-white flex items-center justify-center text-xl font-extrabold text-[#2a6a9e] z-10 shadow-lg hover:scale-105 active:scale-95 transition-transform select-none cursor-pointer"
          >
            {mascotLevel}
          </button>

          {/* Gear */}
          <button className="absolute top-12 right-5 w-11 h-11 rounded-[14px] bg-[#3a8ec8] flex items-center justify-center z-10 shadow-lg active:scale-95 cursor-pointer">
            <svg width="22" height="22" viewBox="0 0 24 24" fill="white">
              <path d="M12 15.5A3.5 3.5 0 018.5 12 3.5 3.5 0 0112 8.5a3.5 3.5 0 013.5 3.5 3.5 3.5 0 01-3.5 3.5m7.43-2.92c.04-.36.07-.73.07-1.08s-.03-.73-.07-1.08l2.3-1.8c.21-.16.27-.46.13-.7l-2.18-3.78c-.14-.24-.42-.32-.66-.24l-2.72 1.09c-.57-.44-1.18-.8-1.85-1.08L14.13 1.5c-.05-.26-.27-.5-.55-.5h-4.36c-.28 0-.5.24-.55.5L8.26 4.42c-.67.28-1.28.64-1.85 1.08L3.69 4.41c-.24-.08-.52 0-.66.24L.85 8.43c-.14.24-.07.54.13.7l2.3 1.8C3.24 11.27 3.21 11.64 3.21 12s.03.73.07 1.08l-2.3 1.8c-.2.16-.27.46-.13.7l2.18 3.78c.14.24.42.32.66.24l2.72-1.09c.57.44 1.18.8 1.85 1.08l.41 2.92c.05.26.27.5.55.5h4.36c.28 0 .5-.24.55-.5l.41-2.92c.67-.28 1.28-.64 1.85-1.08l2.72 1.09c.24.08.52 0 .66-.24l2.18-3.78c.14-.24.07-.54-.13-.7l-2.3-1.8z" />
            </svg>
          </button>

          {/* Bubbles */}
          <div className="absolute inset-0 pointer-events-none z-[2]">
            {bubbles.map(b => (
              <div
                key={b.id}
                className="absolute rounded-full animate-bubble"
                style={{
                  width: b.size,
                  height: b.size,
                  left: b.left,
                  top: b.top,
                  background: 'rgba(255,255,255,0.45)',
                  border: '1.5px solid rgba(255,255,255,0.7)',
                  animationDuration: `${b.dur}s`,
                }}
              />
            ))}
          </div>

          {/* Pufferfish image — float animation, hidden when video plays */}
          {!playing && !isFeeding && growthStage === 'normal' && (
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
          {playing && growthStage === 'normal' && (
            <div
              className="absolute left-1/2 z-[6] animate-video-pop"
              style={{ top: 190 }}
            >
              <video
                ref={videoRef}
                src={fishVideo}
                onEnded={handleVideoEnd}
                muted
                playsInline
                className="w-[150px] h-[150px] object-contain"
                style={{ filter: 'drop-shadow(0 12px 28px rgba(60,120,200,0.3))' }}
              />
            </div>
          )}

          {/* Feeding video (placeholder) */}
          {isFeeding && growthStage !== 'growing' && (
            <div
              className="absolute left-1/2 z-[7] animate-soft-in"
              style={{ top: growthStage === 'grown' ? 176 : 190 }}
            >
              <video
                ref={feedVideoRef}
                src={feedVideo}
                onEnded={handleFeedVideoEnd}
                muted
                playsInline
                className={growthStage === 'grown' ? 'w-[240px] h-[240px] object-contain' : 'w-[150px] h-[150px] object-contain'}
                style={{ filter: 'drop-shadow(0 12px 28px rgba(60,120,200,0.3))' }}
              />
            </div>
          )}

          {/* Growing video */}
          {growthStage === 'growing' && (
            <div
              className="absolute left-11/16 z-[6] w-full h-full animate-soft-in"
              style={{ top: 176 }}
            >
              <video
                ref={growVideoRef}
                src={grownFishVideo}
                onEnded={handleGrowVideoEnd}
                muted
                playsInline
                className="!w-[240px] !h-[240px] object-contain"
                style={{ filter: 'drop-shadow(0 14px 30px rgba(60,120,200,0.35))' }}
              />
            </div>
          )}

          {/* Grown fish image */}
          {growthStage === 'grown' && !isFeeding && (
            <div
              className="absolute left-11/16 z-[6] w-full h-full animate-fish-float"
              style={{ top: 176 }}
            >
              <img
                src={grownFishImage}
                alt="grown pufferfish"
                className="!w-[240px] !h-[240px] object-contain"
                style={{ filter: 'drop-shadow(0 14px 30px rgba(60,120,200,0.35))' }}
              />
            </div>
          )}

          {/* Food fly animation */}
          {showFoodAnim && (
            <div
              className="absolute left-1/2 bottom-[285px] z-[15] animate-food-fly"
            >
              <img
                src={foodItems[selectedFoodIndex]?.image}
                alt={foodItems[selectedFoodIndex]?.label}
                className="w-10 h-10 object-contain"
              />
            </div>
          )}


          {/* Bottom navbar */}
          <div className="absolute inset-x-0 bottom-5 z-10 flex justify-center px-7">
            <div
              className="relative w-full max-w-[430px] h-[100px] rounded-[34px] border border-white/35 bg-white/18 shadow-[0_14px_38px_rgba(9,42,66,0.28)]"
              style={{
                backdropFilter: 'blur(14px) saturate(135%)',
                WebkitBackdropFilter: 'blur(14px) saturate(135%)',
              }}
            >
              <div className="absolute inset-x-0 top-0 h-[1px] rounded-full bg-white/45" />

              <button
                className="absolute left-6 top-1/2 -translate-y-1/2 flex flex-col items-center gap-1.5 text-[#3f6f8f] active:scale-95 transition-transform"
                onClick={() => navigate('/simulation-list')}
              >
                <div className="w-[52px] h-[52px] rounded-full border border-white/50 bg-white/60 flex items-center justify-center shadow-[inset_0_1px_0_rgba(255,255,255,0.07),0_8px_16px_rgba(14,52,81,0.22)]">
                  <img src={gamesIcon} alt="Games" className="w-7 h-7 object-contain" />
                </div>
                <span className="text-[10px] font-extrabold tracking-[0.02em]">Games</span>
              </button>

              <button
                className="absolute right-6 top-1/2 -translate-y-1/2 flex flex-col items-center gap-1.5 text-[#3f6f8f] active:scale-95 transition-transform"
                onClick={() => setShowFeedMenu(true)}
              >
                <div className="w-[52px] h-[52px] rounded-full border border-white/50 bg-white/60 flex items-center justify-center shadow-[inset_0_1px_0_rgba(255,255,255,0.07),0_8px_16px_rgba(14,52,81,0.22)]">
                  <img src={feedIcon} alt="Feed" className="w-7 h-7 object-contain" />
                </div>
                <span className="text-[10px] font-extrabold tracking-[0.02em]">Feed</span>
              </button>

              <button
                className="absolute left-1/2 -translate-x-1/2 -top-8 flex flex-col items-center gap-1.5 group"
                onClick={() => navigate('/analysis')}
              >
                <div
                  className="w-[90px] h-[90px] rounded-full border border-white/65 bg-white/60 flex items-center justify-center shadow-[0_16px_34px_rgba(9,46,73,0.07),inset_0_1px_0_rgba(255,255,255,0.82)] transition-transform duration-150 group-hover:-translate-y-1 group-active:scale-95"
                  style={{
                    backdropFilter: 'blur(16px) saturate(140%)',
                    WebkitBackdropFilter: 'blur(16px) saturate(140%)',
                  }}
                >
                  <div className="absolute inset-[8px] rounded-full border border-white/75" />
                  <img src={scamIcon} alt="Scam Detection" className="relative z-[1] w-11 h-11 object-contain" />
                </div>
                <span className="text-[11px] font-extrabold text-[#3f6f8f] tracking-[0.03em] drop-shadow-[0_2px_7px_rgba(12,50,76,0.55)]">Scam Detection</span>
              </button>
            </div>
          </div>

          {/* Feed menu */}
          {showFeedMenu && (
            <div className="absolute inset-0 z-20 flex items-end justify-center pb-6">
              <button
                className="absolute inset-0 bg-black/10"
                onClick={() => setShowFeedMenu(false)}
                aria-label="Close feed menu"
              />
              <div
                className="relative w-[88%] max-w-[360px] rounded-[30px] bg-white/95 shadow-xl px-5 pt-5 pb-6 animate-menu-rise"
                style={{ boxShadow: '0 20px 40px rgba(0,0,0,0.18)' }}
              >
                <div className="absolute right-5 top-4 bg-white rounded-full px-4 py-1.5 text-[12px] font-bold text-[#567a96] shadow">
                  {points}
                </div>
                <div className="flex items-center justify-between mb-4">
                  <button
                    className="w-7 h-7 rounded-full bg-[#e9f2f8] text-[#5b86a4] text-lg font-bold"
                    onClick={handlePrevFood}
                  >
                    {'<'}
                  </button>
                  <div className="relative w-[210px] h-[90px] overflow-hidden">
                    {foodItems.map((item, index) => {
                      const offset = (index - selectedFoodIndex) * 80
                      const isSelected = index === selectedFoodIndex
                      return (
                        <div
                          key={item.id}
                          className="absolute left-1/2 top-0 flex flex-col items-center gap-2 transition-all duration-200"
                          style={{
                            transform: `translateX(calc(-50% + ${offset}px)) scale(${isSelected ? 1.05 : 0.9})`,
                            opacity: isSelected ? 1 : 0.6,
                          }}
                        >
                          <div className={`w-[56px] h-[56px] rounded-full border flex items-center justify-center ${isSelected ? 'bg-white border-[#cfe4f2] shadow' : 'bg-[#f7fbff] border-[#e0edf6]'}`}>
                            <img src={item.image} alt={item.label} className="w-8 h-8 object-contain" />
                          </div>
                          <span className="text-[12px] font-bold text-[#6b8fa8]">{item.cost}</span>
                        </div>
                      )
                    })}
                  </div>
                  <button
                    className="w-7 h-7 rounded-full bg-[#e9f2f8] text-[#5b86a4] text-lg font-bold"
                    onClick={handleNextFood}
                  >
                    {'>'}
                  </button>
                </div>
                <button
                  className="w-full rounded-full bg-[#3c8fbe] text-white font-bold py-3 shadow-md active:scale-95 transition-transform"
                  onClick={handleFeedSelected}
                >
                  Feed
                </button>
              </div>
            </div>
          )}

          {/* Not enough points modal */}
          {showPointsModal && (
            <div className="absolute inset-0 z-30 flex items-center justify-center">
              <button
                className="absolute inset-0 bg-black/20"
                onClick={() => setShowPointsModal(false)}
                aria-label="Close points modal"
              />
              <div className="relative w-[82%] max-w-[320px] rounded-[22px] bg-white px-5 py-5 text-center shadow-xl animate-menu-rise">
                <p className="text-[13px] font-bold text-[#4d6f86] mb-4">
                  You do not have enough points. Play a simulation to earn more.
                </p>
                <button
                  className="w-full rounded-full bg-[#3c8fbe] text-white font-bold py-2.5 shadow-md active:scale-95 transition-transform"
                  onClick={() => navigate('/simulation-list')}
                >
                  Go to Simulations
                </button>
              </div>
            </div>
          )}

        </div>
      </div>
    </>
  )
}

export default Homepage