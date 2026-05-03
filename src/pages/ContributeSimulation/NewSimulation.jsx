import React, { useMemo, useState } from "react";
import { NavLink } from "react-router-dom";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faChevronLeft } from "@fortawesome/free-solid-svg-icons";

const difficultyOptions = [
    {
        id: "easy",
        label: "EASY",
        bg: "bg-[#d9ffd9]",
        border: "border-[#8fcb97]",
        text: "text-[#2f8b4b]",
    },
    {
        id: "medium",
        label: "MEDIUM",
        bg: "bg-[#f2f7c9]",
        border: "border-[#d9d985]",
        text: "text-[#8e8a32]",
    },
    {
        id: "hard",
        label: "HARD",
        bg: "bg-[#f9d9d9]",
        border: "border-[#e2a1a1]",
        text: "text-[#b35656]",
    },
];

const categoryOptions = [
    {
        id: "chat",
        label: "Chat",
        bg: "bg-[#e4f3ff]",
        border: "border-[#b9d7f0]",
        text: "text-[#2c6aa2]",
    },
    {
        id: "call",
        label: "Call",
        bg: "bg-[#e9f7ef]",
        border: "border-[#b7e1c7]",
        text: "text-[#2d8a5b]",
    },
];

const NewSimulation = () => {
    const [difficulty, setDifficulty] = useState(null);
    const [category, setCategory] = useState(null);

    const currentStep = useMemo(() => {
        if (!difficulty) {
            return "difficulty";
        }
        if (!category) {
            return "category";
        }
        return "builder";
    }, [difficulty, category]);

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
                    <h1 className="text-3xl font-extrabold text-white">Contribute</h1>
                </div>
            </div>

            <div className="fade-in-up relative mt-2 rounded-t-[44px] bg-white px-7 pb-12 pt-10 shadow-[0_-18px_40px_rgba(25,90,130,0.15)]">
                <div className="mx-auto w-full max-w-sm text-center">
                    <h2 className="text-2xl font-extrabold text-slate-900">
                        Create Your Own
                        <br />
                        Simulation
                    </h2>
                    <p className="mt-3 text-sm text-slate-600">
                        Contribute back to the community by publishing your own simulation
                        from your experience
                    </p>



                    {currentStep === "difficulty" && (
                        <div className="fade-in-up">
                            <p className="mt-8 text-sm font-semibold text-slate-600">
                                Lets start by selecting your simulation difficulty level:
                            </p>
                            <div className="mt-6 space-y-5">
                                {difficultyOptions.map((option) => (
                                    <button
                                        key={option.id}
                                        type="button"
                                        onClick={() => setDifficulty(option.id)}
                                        className={`w-full rounded-[26px] border-2 px-4 py-6 text-2xl font-extrabold shadow-[0_12px_20px_rgba(40,80,120,0.08)] transition-transform duration-200 ease-out hover:-translate-y-0.5 ${option.bg} ${option.border} ${option.text}`}
                                    >
                                        {option.label}
                                    </button>
                                ))}
                            </div>
                        </div>
                    )}

                    {currentStep === "category" && (
                        <div className="fade-in-up mt-6 space-y-4">
                            <p className="text-sm font-semibold text-slate-600">
                                Choose the simulation type:
                            </p>
                            {categoryOptions.map((option) => (
                                <button
                                    key={option.id}
                                    type="button"
                                    onClick={() => setCategory(option.id)}
                                    className={`w-full rounded-[22px] border-2 px-4 py-5 text-xl font-extrabold shadow-[0_12px_20px_rgba(40,80,120,0.08)] transition-transform duration-200 ease-out hover:-translate-y-0.5 ${option.bg} ${option.border} ${option.text}`}
                                >
                                    {option.label}
                                </button>
                            ))}

                            <button
                                type="button"
                                onClick={() => setDifficulty(null)}
                                className="text-xs font-semibold text-slate-400 underline"
                            >
                                Change difficulty
                            </button>
                        </div>
                    )}

                    {currentStep === "builder" && (
                        <div className="fade-in-up mt-6 rounded-[26px] border border-slate-200 bg-[#f8fbff] p-5 text-left shadow-[0_14px_24px_rgba(40,80,120,0.08)]">
                            <div className="flex items-center justify-between">
                                <h3 className="text-lg font-extrabold text-slate-900">
                                    Chat Simulation Builder
                                </h3>
                                <span className="rounded-full bg-[#eaf7ff] px-3 py-1 text-xs font-semibold text-[#2c6aa2]">
                                    {difficulty}
                                </span>
                            </div>


                            <div className="mt-5 space-y-4">
                                <div>
                                    <label className="text-xs font-semibold text-slate-500">
                                        Simulation title
                                    </label>
                                    <input
                                        type="text"
                                        placeholder="Suspicious account recovery"
                                        className="mt-2 w-full rounded-xl border border-slate-200 bg-white px-3 py-2 text-sm text-slate-700 transition-shadow duration-200 ease-out focus:shadow-[0_0_0_2px_rgba(90,160,210,0.35)]"
                                    />
                                </div>

                                <div>
                                    <label className="text-xs font-semibold text-slate-500">
                                        Scenario intro
                                    </label>
                                    <textarea
                                        rows="3"
                                        placeholder="Describe how the scam starts and what the user sees."
                                        className="mt-2 w-full rounded-xl border border-slate-200 bg-white px-3 py-2 text-sm text-slate-700 transition-shadow duration-200 ease-out focus:shadow-[0_0_0_2px_rgba(90,160,210,0.35)]"
                                    />
                                </div>

                                <div className="rounded-2xl border border-slate-200 bg-white p-4">
                                    <div className="flex items-center justify-between">
                                        <p className="text-xs font-semibold text-slate-500">
                                            Conversation flow
                                        </p>
                                        <span className="text-[0.65rem] font-semibold text-slate-400">
                                            Alternating
                                        </span>
                                    </div>
                                    <div className="mt-3 space-y-3">
                                        <div className="rounded-2xl bg-[#f2f6ff] px-3 py-2 text-xs text-slate-700">
                                            Scammer: Hi! Your account is at risk. Click this link to
                                            secure it now.
                                        </div>
                                        <div className="ml-auto w-fit rounded-2xl bg-[#dff6e5] px-3 py-2 text-xs text-slate-700">
                                            You: That sounds urgent. Can I verify this?
                                        </div>
                                        <div className="rounded-2xl bg-[#f2f6ff] px-3 py-2 text-xs text-slate-700">
                                            Scammer: There is no time. We need your login code.
                                        </div>
                                        <div className="ml-auto w-fit rounded-2xl border border-slate-200 bg-white px-3 py-2 text-xs text-slate-700">
                                            You (option): Ask for official verification
                                        </div>
                                        <div className="rounded-2xl bg-[#f2f6ff] px-3 py-2 text-xs text-slate-700">
                                            Scammer: We can only help if you send the code now.
                                        </div>
                                        <div className="ml-auto w-fit rounded-2xl border border-slate-200 bg-white px-3 py-2 text-xs text-slate-700">
                                            You (option): Ignore and report
                                        </div>
                                    </div>
                                    <div className="mt-4 grid gap-2">
                                        <button
                                            type="button"
                                            className="w-full rounded-full border border-dashed border-slate-300 px-3 py-2 text-xs font-semibold text-slate-400 transition-transform duration-200 ease-out hover:-translate-y-0.5"
                                        >
                                            + Add scammer message
                                        </button>
                                        <button
                                            type="button"
                                            className="w-full rounded-full border border-dashed border-slate-300 px-3 py-2 text-xs font-semibold text-slate-400 transition-transform duration-200 ease-out hover:-translate-y-0.5"
                                        >
                                            + Add user response options
                                        </button>
                                    </div>
                                </div>
                            </div>

                            <div className="mt-5 flex flex-col gap-3">
                                <button
                                    type="button"
                                    className="w-full rounded-full bg-[#3d93c6] px-4 py-3 text-sm font-semibold text-white shadow-[0_12px_22px_rgba(50,120,170,0.25)] transition-transform duration-200 ease-out hover:-translate-y-0.5"
                                >
                                    Preview simulation
                                </button>
                                <button
                                    type="button"
                                    onClick={() => setCategory(null)}
                                    className="text-xs font-semibold text-slate-400 underline"
                                >
                                    Change category
                                </button>
                            </div>

                            {category === "call" && (
                                <p className="mt-4 text-center text-xs text-slate-400">
                                    Call simulation builder is coming soon. Showing chat builder
                                    mock for now.
                                </p>
                            )}
                        </div>
                    )}
                </div>
            </div>
        </div>
    );
};

export default NewSimulation;
