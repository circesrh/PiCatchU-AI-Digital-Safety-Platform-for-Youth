import React from "react";
import { NavLink } from "react-router-dom";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faChevronLeft } from "@fortawesome/free-solid-svg-icons";

import chatPlaceholder from "../../assets/chat-simulation-img.jpg";

const ChatSimulationRoom = () => {
    return (
        <div className="min-h-screen w-full bg-gradient-to-b from-[#78d0ff] via-[#a6e1ff] to-[#e9f8ff] text-slate-900">
            <div className="px-6 pt-10 pb-6">
                <div className="flex items-center gap-3">
                    <NavLink
                        to="/simulation-list"
                        className="flex h-10 w-10 items-center justify-center rounded-full bg-white/25 text-white shadow-[0_6px_14px_rgba(40,120,170,0.25)] transition-transform duration-200 ease-out hover:-translate-y-0.5"
                        aria-label="Back"
                    >
                        <FontAwesomeIcon icon={faChevronLeft} className="text-lg" />
                    </NavLink>
                    <h1 className="text-3xl font-extrabold text-white">Game Room</h1>
                </div>
            </div>

            <div className="fade-in-up relative mt-2 rounded-t-[44px] bg-white px-7 pb-12 pt-10 shadow-[0_-18px_40px_rgba(25,90,130,0.15)]">
                <div className="mx-auto w-full max-w-xs">
                    <div className="overflow-hidden rounded-[28px] bg-white shadow-[0_18px_28px_rgba(40,90,130,0.18)] transition-transform duration-200 ease-out hover:scale-[1.01]">
                        <img
                            src={chatPlaceholder}
                            alt="Chat simulation"
                            className="h-52 w-full object-cover"
                        />
                    </div>

                    <h2 className="mt-6 text-center text-2xl font-extrabold text-slate-900">
                        Hurm, This looks weird..
                    </h2>

                    <div className="mt-4 space-y-4 text-center text-sm leading-relaxed text-slate-700">
                        <p>
                            Your phone buzzes with an urgent notification. It&apos;s a security
                            alert regarding your Instagram account, and it sounds serious.
                        </p>
                        <p>
                            In this simulation, you&apos;ll experience a high-pressure
                            &quot;security crisis&quot; where every second feels like it counts.
                        </p>
                        <p>
                            Will you act fast to &quot;save&quot; your account, or can you keep a cool
                            head and spot the digital traps hidden in the shadows?
                        </p>
                    </div>

                    <NavLink
                        to="/chat-simulation"
                        className="mt-10 inline-flex w-full items-center justify-center rounded-full bg-[#3d93c6] px-6 py-3 text-base font-semibold text-white shadow-[0_12px_22px_rgba(50,120,170,0.25)] transition-transform duration-200 ease-out hover:-translate-y-0.5"
                    >
                        Start
                    </NavLink>
                </div>
            </div>
        </div>
    );
};

export default ChatSimulationRoom;
