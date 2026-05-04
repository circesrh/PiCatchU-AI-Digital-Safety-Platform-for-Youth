import React from "react";
import { NavLink } from "react-router-dom";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faChevronLeft, faChevronDown } from "@fortawesome/free-solid-svg-icons";

import chatPlaceholder from "../../assets/chat-simulation-img.jpg";
import callPlaceholder from "../../assets/call-simulation-img.jpg";

const simulations = [
    {
        id: "chat-sim",
        title: "Hurm, This looks weird..",
        difficulty: "Easy",
        mode: "Chat",
        image: chatPlaceholder,
        to: "/chat-room",
    },
    {
        id: "call-sim",
        title: "I Win!!!!",
        difficulty: "Easy",
        mode: "Call",
        image: callPlaceholder,
        to: "/call-room",
    },
];

const SimulationList = () => {
    return (
        <div className="min-h-screen w-full bg-gradient-to-b from-[#78d0ff] via-[#a6e1ff] to-[#e9f8ff] text-slate-800">
            <div className="px-6 pt-10 pb-6">
                <div className="flex items-center justify-between">
                    <div className="flex items-center gap-3">
                        <NavLink
                            to="/homepage"
                            className="flex h-10 w-10 items-center justify-center rounded-full bg-white/25 text-white shadow-[0_6px_14px_rgba(40,120,170,0.25)] transition-transform duration-200 ease-out hover:-translate-y-0.5"
                            aria-label="Back"
                        >
                            <FontAwesomeIcon icon={faChevronLeft} className="text-lg" />
                        </NavLink>
                        <h1 className="text-3xl font-extrabold text-white">Games</h1>
                    </div>

                    <NavLink
                        to="/contribute"
                        className="rounded-full bg-[#dff7c9] px-6 py-2 text-base font-semibold text-[#2c8c41] shadow-[0_10px_18px_rgba(70,150,90,0.2)] transition-transform duration-200 ease-out hover:-translate-y-0.5"
                    >
                        Contribute
                    </NavLink>
                </div>
            </div>

            <div className="fade-in-up relative mt-2 rounded-t-[44px] bg-white px-6 pb-12 pt-6 shadow-[0_-18px_40px_rgba(25,90,130,0.15)]">
                <p className="text-sm font-semibold text-slate-400">Filters:</p>

                <div className="mt-3 flex gap-4">
                    <div className="relative w-1/2">
                        <select className="w-full appearance-none rounded-full border border-slate-200 bg-[#f5f5f5] px-4 py-2 text-sm font-semibold text-slate-400 shadow-inner transition-shadow duration-200 ease-out focus:shadow-[0_0_0_2px_rgba(90,160,210,0.35)]">
                            <option>Category</option>
                            <option>Social Media</option>
                            <option>Calls</option>
                            <option>Messages</option>
                        </select>
                        <FontAwesomeIcon
                            icon={faChevronDown}
                            className="pointer-events-none absolute right-4 top-1/2 -translate-y-1/2 text-slate-400"
                        />
                    </div>

                    <div className="relative w-1/2">
                        <select className="w-full appearance-none rounded-full border border-slate-200 bg-[#f5f5f5] px-4 py-2 text-sm font-semibold text-slate-400 shadow-inner transition-shadow duration-200 ease-out focus:shadow-[0_0_0_2px_rgba(90,160,210,0.35)]">
                            <option>Difficulty</option>
                            <option>Easy</option>
                            <option>Medium</option>
                            <option>Hard</option>
                        </select>
                        <FontAwesomeIcon
                            icon={faChevronDown}
                            className="pointer-events-none absolute right-4 top-1/2 -translate-y-1/2 text-slate-400"
                        />
                    </div>
                </div>

                <div className="mt-5 h-px w-full bg-slate-200" />

                <div className="mt-6 space-y-5">
                    {simulations.map((sim) => (
                        <div
                            key={sim.id}
                            className="flex items-center gap-4 rounded-[26px] border border-slate-200 bg-[#f7f7f7] p-2 shadow-[0_10px_20px_rgba(30,60,90,0.08)] transition-transform duration-200 ease-out hover:-translate-y-0.5"
                        >
                            <div className="h-24 w-30 overflow-hidden rounded-[18px] bg-white shadow-[0_8px_16px_rgba(40,80,110,0.15)]">
                                <img
                                    src={sim.image}
                                    alt="Simulation preview"
                                    className="h-full w-full object-cover"
                                />
                            </div>

                            <div className="flex flex-1 flex-col">
                                <p className="text-sm font-bold text-slate-700">{sim.title}</p>

                                <div className="mt-2 flex items-center gap-2">
                                    <span className="rounded-full bg-[#dff6e5] px-3 py-1 text-xs font-semibold text-[#2e9050]">
                                        {sim.difficulty}
                                    </span>
                                    <span
                                        className={`rounded-full border px-3 py-1 text-xs font-semibold ${sim.mode === "Chat"
                                            ? "border-[#d9d895] bg-[#fbf7c9] text-[#8b8b2e]"
                                            : "border-[#a7c7e9] bg-[#dfeeff] text-[#2f6aa5]"
                                            }`}
                                    >
                                        {sim.mode}
                                    </span>
                                </div>

                                <NavLink
                                    to={sim.to}
                                    className="mt-3 inline-flex items-center justify-center rounded-full bg-[#3d93c6] px-6 py-2 text-sm font-semibold text-white shadow-[0_10px_18px_rgba(50,120,170,0.25)] transition-transform duration-200 ease-out hover:-translate-y-0.5"
                                >
                                    Start
                                </NavLink>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </div>
    );
};

export default SimulationList;
