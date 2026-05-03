import React from "react";
import { NavLink } from "react-router-dom";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faArrowRight } from "@fortawesome/free-solid-svg-icons";
import pufferfishVideo from "../assets/PipiChanOnboarding.webm";

const OnBoarding = () => {
  return (
    <div className="relative min-h-screen w-full overflow-hidden bg-gradient-to-b from-[#bde9ff] via-[#a9ddff] to-[#c9efff] text-slate-900">
      <div className="absolute inset-0">
        <div className="absolute left-10 top-16 h-10 w-10 rounded-full border-2 border-white/40" />
        <div className="absolute right-16 top-24 h-6 w-6 rounded-full border-2 border-white/40" />
        <div className="absolute right-10 top-44 h-12 w-12 rounded-full bg-white/20" />
        <div className="absolute left-6 top-52 h-7 w-7 rounded-full bg-white/20" />
        <div className="absolute right-12 top-72 h-8 w-8 rounded-full border-2 border-white/35" />
        <div className="absolute left-10 bottom-52 h-5 w-5 rounded-full border-2 border-white/40" />
        <div className="absolute right-12 bottom-60 h-7 w-7 rounded-full border-2 border-white/40" />
      </div>

      <div className="pointer-events-none absolute bottom-0 left-0 right-0">
        <svg
          viewBox="0 0 390 220"
          className="h-[220px] w-full"
          preserveAspectRatio="none"
        >
          <path
            d="M0 140 C 70 110, 140 170, 210 150 C 280 130, 330 80, 390 90 L 390 220 L 0 220 Z"
            fill="#7fc7f0"
            opacity="0.35"
          />
          <path
            d="M0 170 C 80 140, 170 210, 250 180 C 320 150, 350 120, 390 130 L 390 220 L 0 220 Z"
            fill="#69bde9"
            opacity="0.45"
          />
        </svg>
      </div>

      <div
        className="relative z-10 flex min-h-screen flex-col px-7 pb-10 pt-10"
        style={{ fontFamily: '"Plus Jakarta Sans", sans-serif' }}
      >
        <div className="flex flex-col items-center text-center">
          <div
            className="flex items-center gap-2 text-[2.5rem] font-bold tracking-tight bg-clip-text text-transparent bg-linear-to-b from-[#65C6FF] to-[#0862D7]"
            style={{ fontFamily: '"ADLaM Display", cursive' }}
          >
            <span>PiCatchU</span>
          </div>
          <p
            className="text-[0.9rem] -mt-1 font-semibold text-slate-800"
            style={{ fontFamily: '"ADLaM Display", cursive' }}
          >
            Your AI Digital Safety Companion
          </p>
        </div>

        <div className="mt-10 flex flex-1 items-center justify-center">
          <div className="flex h-70 w-70 items-center justify-center overflow-hidden rounded-full bg-white/20 shadow-[0_20px_40px_rgba(60,120,160,0.25)] ring-8 ring-white/60 transition-transform duration-200 ease-out hover:scale-[1.01]">
            <video
              className="h-full w-full object-cover"
              src={pufferfishVideo}
              autoPlay
              loop
              muted
              playsInline
            />
          </div>
        </div>

        <div className="fade-in-up relative mt-6 rounded-4xl bg-white/70 px-7 py-8 shadow-[0_18px_40px_rgba(60,110,150,0.25)] backdrop-blur-sm">
          <div className="absolute -right-12 -bottom-8 h-32 w-32 rounded-t-full border-[10px] border-white/70" />
          <h2 className="text-[1.6rem] font-extrabold leading-tight">
            Grow Your Awareness
            <br />
            Catch The Scam
          </h2>
          <p className="mt-3 max-w-55 text-[0.95rem] text-slate-700">
            AI-powered safety for the
            <br />
            digital generation.
          </p>

          <NavLink
            to="/simulation-list"
            className="absolute -right-2 bottom-6 flex h-20 w-20 items-center justify-center rounded-full bg-[#2f88b8] text-white shadow-[0_14px_24px_rgba(47,136,184,0.35)] transition-transform duration-200 ease-out hover:-translate-y-0.5"
            aria-label="Continue"
          >
            <FontAwesomeIcon icon={faArrowRight} className="text-2xl" />
          </NavLink>
        </div>

        <div className="mt-4 flex items-center justify-between px-6 text-white/50">
          <div className="h-1 w-10 rounded-full bg-white/80" />
          <div className="h-1 w-6 rounded-full bg-white/40" />
          <div className="h-1 w-6 rounded-full bg-white/40" />
        </div>
      </div>
    </div>
  );
};

export default OnBoarding;