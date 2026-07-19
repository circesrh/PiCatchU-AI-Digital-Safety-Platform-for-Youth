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
        <div className="min-h-screen w-full bg-gradient-to-b from-[#62c8f2] via-[#96dcf7] to-[#edf9ff] px-4 pb-10 pt-8 text-slate-800 sm:px-6">
            <div className="mx-auto w-full max-w-[760px]">
                <div
                    className="rounded-[30px] border border-white/40 bg-white/20 px-4 py-4 shadow-[0_18px_40px_rgba(20,84,124,0.2)] backdrop-blur-xl sm:px-5"
                >
                    <div className="flex items-center justify-between gap-3">
                        <div className="flex items-center gap-3">
                            <NavLink
                                to="/homepage"
                                className="flex h-11 w-11 items-center justify-center rounded-full border border-white/55 bg-white/45 text-[#2f6584] shadow-[0_8px_18px_rgba(30,95,135,0.2)] transition-transform duration-200 ease-out hover:-translate-y-0.5"
                                aria-label="Back"
                            >
                                <FontAwesomeIcon icon={faChevronLeft} className="text-base" />
                            </NavLink>
                            <div>
                                <h1 className="text-[30px] font-extrabold leading-tight text-white">Games</h1>
                                <p className="text-xs font-semibold uppercase tracking-[0.08em] text-[#e9f8ff]">Simulation List</p>
                            </div>
                        </div>

                        <NavLink
                            to="/contribute"
                            className="rounded-full border border-[#b7e7ca] bg-[#e8f9ef] px-5 py-2 text-sm font-bold text-[#2f8f55] shadow-[0_10px_18px_rgba(70,150,90,0.18)] transition-transform duration-200 ease-out hover:-translate-y-0.5"
                        >
                            Contribute
                        </NavLink>
                    </div>
                </div>

                <div className="mt-4 rounded-[34px] border border-white/50 bg-white/72 px-4 pb-6 pt-5 shadow-[0_22px_44px_rgba(25,90,130,0.16)] backdrop-blur-lg sm:px-6">
                    <div className="flex items-center justify-between">
                        <p className="text-xs font-bold uppercase tracking-[0.08em] text-slate-500">Filters</p>
                        <span className="rounded-full bg-[#eff7fc] px-3 py-1 text-[11px] font-semibold text-slate-500">
                            {simulations.length} scenarios
                        </span>
                    </div>

                    <div className="mt-3 flex gap-3">
                        <div className="relative w-1/2">
                            <select className="w-full appearance-none rounded-2xl border border-slate-200/80 bg-white/80 px-4 py-2.5 text-sm font-semibold text-slate-500 shadow-[inset_0_1px_2px_rgba(0,0,0,0.06)] transition-shadow duration-200 ease-out focus:shadow-[0_0_0_2px_rgba(90,160,210,0.35)]">
                                <option>Category</option>
                                <option>Social Media</option>
                                <option>Calls</option>
                                <option>Messages</option>
                            </select>
                            <FontAwesomeIcon
                                icon={faChevronDown}
                                className="pointer-events-none absolute right-4 top-1/2 -translate-y-1/2 text-xs text-slate-400"
                            />
                        </div>

                        <div className="relative w-1/2">
                            <select className="w-full appearance-none rounded-2xl border border-slate-200/80 bg-white/80 px-4 py-2.5 text-sm font-semibold text-slate-500 shadow-[inset_0_1px_2px_rgba(0,0,0,0.06)] transition-shadow duration-200 ease-out focus:shadow-[0_0_0_2px_rgba(90,160,210,0.35)]">
                                <option>Difficulty</option>
                                <option>Easy</option>
                                <option>Medium</option>
                                <option>Hard</option>
                            </select>
                            <FontAwesomeIcon
                                icon={faChevronDown}
                                className="pointer-events-none absolute right-4 top-1/2 -translate-y-1/2 text-xs text-slate-400"
                            />
                        </div>
                    </div>

                    <div className="my-5 h-px w-full bg-slate-200/75" />

                    <div className="space-y-4">
                        {simulations.map((sim) => (
                            <div
                                key={sim.id}
                                className="flex items-center gap-3 rounded-[22px] border border-white/70 bg-white/88 p-3 shadow-[0_10px_24px_rgba(31,73,104,0.1)] transition-transform duration-200 ease-out hover:-translate-y-0.5"
                            >
                                <div className="h-24 w-24 shrink-0 overflow-hidden rounded-2xl bg-white shadow-[0_8px_16px_rgba(40,80,110,0.15)] sm:w-28">
                                    <img
                                        src={sim.image}
                                        alt="Simulation preview"
                                        className="h-full w-full object-cover"
                                    />
                                </div>

                                <div className="flex flex-1 flex-col">
                                    <p className="text-sm font-bold text-slate-700 sm:text-base">{sim.title}</p>

                                    <div className="mt-2 flex items-center gap-2">
                                        <span className="rounded-full bg-[#e5f7ec] px-3 py-1 text-xs font-semibold text-[#2f8a52]">
                                            {sim.difficulty}
                                        </span>
                                        <span
                                            className={`rounded-full border px-3 py-1 text-xs font-semibold ${sim.mode === "Chat"
                                                ? "border-[#d8d89a] bg-[#fbf8d8] text-[#84842f]"
                                                : "border-[#b6d0ea] bg-[#eaf4ff] text-[#2f6ca8]"
                                                }`}
                                        >
                                            {sim.mode}
                                        </span>
                                    </div>

                                    <NavLink
                                        to={sim.to}
                                        className="mt-3 inline-flex w-fit items-center justify-center rounded-full bg-[#2f8fc4] px-6 py-2 text-sm font-bold text-white shadow-[0_10px_18px_rgba(50,120,170,0.24)] transition-transform duration-200 ease-out hover:-translate-y-0.5"
                                    >
                                        Start
                                    </NavLink>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </div>
        </div>
    );
};

export default SimulationList;
