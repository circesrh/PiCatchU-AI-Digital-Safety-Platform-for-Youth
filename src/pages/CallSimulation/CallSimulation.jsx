import React, { useEffect, useMemo, useRef, useState } from "react";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faChevronRight, faVolumeHigh } from "@fortawesome/free-solid-svg-icons";
import voice1 from "../../assets/call-voice-1.m4a";
import voice2 from "../../assets/call-voice-2.m4a";
import voice3 from "../../assets/call-voice-3.m4a";
import voice4 from "../../assets/call-voice-4.m4a";
import voice5 from "../../assets/call-voice-5.m4a";
import voice6 from "../../assets/call-voice-6.m4a";
import voice7 from "../../assets/call-voice-7.m4a";
import voice8 from "../../assets/call-voice-8.m4a";
import voice9 from "../../assets/call-voice-9.m4a";
import voice10 from "../../assets/call-voice-10.m4a";
import voice11 from "../../assets/call-voice-11.m4a";
import voice12 from "../../assets/call-voice-12.m4a";
import voice13 from "../../assets/call-voice-13.m4a";
import voice14 from "../../assets/call-voice-14.m4a";
import voice15 from "../../assets/call-voice-15.m4a";
import pufferfishVideo from "../../assets/PipiChanOnboarding.webm";


const STORY_MESSAGES = {
    intro: [
        {
            id: "scam-1",
            text:
                '"Hello! Congratulations! You\'ve been selected as a GRAND PRIZE WINNER! This is the Prize Center calling to inform you that you\'ve won $5,000 in cash! Can you believe it? You\'re one of only 5 people selected in your area!"',
            audio: voice1,
        },
        {
            id: "scam-2",
            text:
                '"To claim your prize, I just need to verify some information. What\'s your full name?"',
            audio: voice2,
        },
    ],
    pushback: [
        {
            id: "scam-3",
            text:
                '"Look, I understand you\'re cautious, but I assure you this is legitimate. We run this sweepstakes every month. The only reason people don\'t know about it is because we have so many winners. Plus, you need to act fast - we have 4 other people waiting to claim this prize. Are you interested or should I move to the next person?"',
            audio: voice3,
        },
    ],
    wrongResponse1: [
        {
            id: "scam-wrong-1",
            text:
                '"Great! I just need your full name, date of birth, and the bank you use so we can confirm the deposit. This will only take a minute."',
            audio: voice4,
        },
    ],
    wrongResponse2: [
        {
            id: "scam-wrong-2",
            text:
                '"I can\'t pause the process. If you\'re unsure, I\'ll have to give your prize to the next person. Should I proceed?"',
            audio: voice5,
        },
    ],
    wrongResponse3: [
        {
            id: "scam-wrong-3",
            text:
                '"Perfect. I just need a small processing fee to release the funds. Can you provide your card details?"',
            audio: voice6,
        },
    ],
    responseChoice1: [
        {
            id: "resp-choice-1",
            text:
                '"We partner with local sponsors, so you don\'t need to enter. You were randomly selected. Let\'s just verify your details so we can release the funds."',
            audio: voice7,
        },
    ],
    responseChoice2: [
        {
            id: "resp-choice-2",
            text:
                '"Great! This is quick. I just need your full name, date of birth, and the bank you use so we can confirm the deposit."',
            audio: voice8,
        },
    ],
    responseChoice3: [
        {
            id: "resp-choice-3",
            text:
                '"We\'re very busy today, so I can\'t give out numbers. If you want the prize, we need to verify you now."',
            audio: voice9,
        },
    ],
    responseFollow1: [
        {
            id: "resp-follow-1",
            text: '"Wait! If you hang up, your prize will go to the next person."',
            audio: voice10,
        },
    ],
    responseFollow2: [
        {
            id: "resp-follow-2",
            text:
                '"There\'s no time to think. If you\'re unsure, I\'ll give this prize to the next person right now."',
            audio: voice11,
        },
    ],
    responseFollow3: [
        {
            id: "resp-follow-3",
            text:
                '"Perfect. I just need a small processing fee to release the funds. Can you provide your card details?"',
            audio: voice12,
        },
    ],
    responseFollow4: [
        {
            id: "resp-follow-4",
            text: '"If you hang up, you\'ll lose your prize."',
            audio: voice13,
        },
    ],
    responseFollow5: [
        {
            id: "resp-follow-5",
            text:
                '"Great. Please read your card number, expiration date, and CVV so I can process the fee."',
            audio: voice14,
        },
    ],
    responseFollow6: [
        {
            id: "resp-follow-6",
            text:
                '"Yes, we can do it quickly. Just confirm your card details and we\'ll finalize the transfer."',
            audio: voice15,
        },
    ],
};

const CallSimulation = ({
    callerNumber,
    choices,
    onChoice,
    onScore,
    points,
    onContinue,
}) => {
    const [stage, setStage] = useState(0);
    const [displayed, setDisplayed] = useState([]);
    const [showChoices, setShowChoices] = useState(false);
    const [result, setResult] = useState(null);
    const [wrongCount, setWrongCount] = useState(0);
    const [lastDelta, setLastDelta] = useState(null);
    const [sessionPoints, setSessionPoints] = useState(0);
    const [audioEnabled, setAudioEnabled] = useState(false);
    const [isPlaying, setIsPlaying] = useState(false);
    const audioRef = useRef(null);
    const pendingAudioRef = useRef(null);
    const audioEnabledRef = useRef(false);
    const audioEnableResolverRef = useRef(null);
    const timeoutsRef = useRef([]);
    const sequenceRef = useRef(0);
    const skipResolverRef = useRef(null);

    const firstChoices = useMemo(() => choices, [choices]);
    const secondChoices = useMemo(
        () => [
            {
                id: "follow-1",
                text: '"This urgency is a red flag. I\'m hanging up."',
                isCorrect: true,
            },
            {
                id: "follow-2",
                text: '"I\'m not sure. Let me think about it."',
                isCorrect: false,
            },
            {
                id: "follow-3",
                text: '"4 people in line? I think I am interested. What should I do next?"',
                isCorrect: false,
            },
        ],
        []
    );

    const thirdChoices = useMemo(
        () => [
            {
                id: "follow-4",
                text: '"I\'m ending this call and reporting it."',
                isCorrect: true,
            },
            {
                id: "follow-5",
                text: '"Okay, I\'ll give you my details now."',
                isCorrect: false,
            },
            {
                id: "follow-6",
                text: '"Can you just process it quickly?"',
                isCorrect: false,
            },
        ],
        []
    );

    const clearTimers = () => {
        timeoutsRef.current.forEach((timeout) => clearTimeout(timeout));
        timeoutsRef.current = [];
    };

    const playAudio = (src) => {
        if (!audioRef.current || !src) {
            return;
        }
        if (!audioEnabledRef.current) {
            pendingAudioRef.current = src;
            return;
        }
        const audioEl = audioRef.current;
        audioEl.src = src;
        audioEl.load();
        audioEl.currentTime = 0;
        audioEl.play().catch(() => { });
    };

    const waitForAudioEnabled = () =>
        new Promise((resolve) => {
            if (audioEnabledRef.current) {
                resolve();
                return;
            }
            audioEnableResolverRef.current = resolve;
        });

    const stopAudio = () => {
        if (!audioRef.current) {
            return;
        }
        audioRef.current.pause();
        audioRef.current.currentTime = 0;
        setIsPlaying(false);
    };

    const waitForAudioEndOrSkip = () =>
        new Promise((resolve) => {
            if (!audioRef.current) {
                resolve();
                return;
            }

            const audioEl = audioRef.current;
            const handleEnded = () => {
                audioEl.removeEventListener("ended", handleEnded);
                skipResolverRef.current = null;
                setIsPlaying(false);
                resolve();
            };

            skipResolverRef.current = () => {
                audioEl.removeEventListener("ended", handleEnded);
                skipResolverRef.current = null;
                setIsPlaying(false);
                resolve();
            };

            audioEl.addEventListener("ended", handleEnded);
        });

    const playAndWait = async (src, token) => {
        if (!audioEnabledRef.current || !src) {
            await waitForAudioEnabled();
        }

        if (!audioRef.current) {
            return;
        }

        if (token !== sequenceRef.current) {
            return;
        }

        const audioEl = audioRef.current;
        audioEl.src = src;
        audioEl.load();
        audioEl.currentTime = 0;
        setIsPlaying(true);
        await audioEl.play().catch(() => { });

        if (token !== sequenceRef.current) {
            return;
        }

        await waitForAudioEndOrSkip();
    };

    const queueMessages = async (messages, startDelay = 300, showChoicesAfter = true) => {
        const token = sequenceRef.current;

        for (let index = 0; index < messages.length; index += 1) {
            const message = messages[index];
            await new Promise((resolve) => {
                const timeout = setTimeout(() => {
                    setDisplayed((prev) => [...prev, { ...message, type: "scammer" }]);
                    resolve();
                }, startDelay + index * 400);
                timeoutsRef.current.push(timeout);
            });

            if (token !== sequenceRef.current) {
                return;
            }

            if (message.audio) {
                await playAndWait(message.audio, token);
            }

            if (index === messages.length - 1) {
                setShowChoices(showChoicesAfter);
            }
        }
    };

    useEffect(() => {
        clearTimers();
        setDisplayed([]);
        setShowChoices(false);
        sequenceRef.current += 1;
        queueMessages(STORY_MESSAGES.intro);

        return () => {
            clearTimers();
            if (audioRef.current) {
                audioRef.current.pause();
            }
        };
    }, []);

    const scheduleFail = () => {
        const timeout = setTimeout(() => {
            setResult("fail");
        }, 1400);
        timeoutsRef.current.push(timeout);
    };

    const scheduleSuccess = () => {
        const timeout = setTimeout(() => {
            setResult("success");
        }, 1400);
        timeoutsRef.current.push(timeout);
    };

    const handleUserChoice = (choice) => {
        sequenceRef.current += 1;
        stopAudio();
        onChoice(choice);
        const delta = choice.isCorrect ? 10 : -5;
        onScore(delta);
        setSessionPoints((prev) => prev + delta);
        setLastDelta(delta);
        setShowChoices(false);

        setDisplayed((prev) => [
            ...prev,
            { id: `user-${choice.id}`, text: choice.text, type: "user" },
        ]);

        const responseMap = {
            "choice-1": STORY_MESSAGES.responseChoice1,
            "choice-2": STORY_MESSAGES.responseChoice2,
            "choice-3": STORY_MESSAGES.responseChoice3,
            "follow-1": STORY_MESSAGES.responseFollow1,
            "follow-2": STORY_MESSAGES.responseFollow2,
            "follow-3": STORY_MESSAGES.responseFollow3,
            "follow-4": STORY_MESSAGES.responseFollow4,
            "follow-5": STORY_MESSAGES.responseFollow5,
            "follow-6": STORY_MESSAGES.responseFollow6,
        };

        const responseMessages = responseMap[choice.id] || [];

        if (choice.isCorrect) {
            if (stage === 0) {
                setStage(1);
                queueMessages(responseMessages, 500);
                return;
            }

            queueMessages(responseMessages, 500, false);
            scheduleSuccess();
            return;
        }

        const nextWrongCount = wrongCount + 1;
        setWrongCount(nextWrongCount);
        queueMessages(responseMessages, 500);

        if (nextWrongCount >= 3) {
            scheduleFail();
            return;
        }

        setStage((prev) => Math.min(prev + 1, 2));
    };

    if (result === "success") {
        return (
            <div className="relative min-h-screen w-full overflow-hidden bg-gradient-to-b from-[#bde9ff] via-[#a9ddff] to-[#c9efff] text-slate-900">
                <div className="absolute inset-0">
                    <div className="absolute left-10 top-16 h-10 w-10 rounded-full border-2 border-white/40" />
                    <div className="absolute right-16 top-24 h-6 w-6 rounded-full border-2 border-white/40" />
                    <div className="absolute right-10 top-44 h-12 w-12 rounded-full bg-white/20" />
                    <div className="absolute left-6 top-52 h-7 w-7 rounded-full bg-white/20" />
                </div>

                <div className="pointer-events-none absolute bottom-0 left-0 right-0">
                    <svg viewBox="0 0 390 220" className="h-[220px] w-full" preserveAspectRatio="none">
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

                <div className="relative z-10 flex min-h-screen flex-col items-center justify-center px-6">
                    <div className="w-full max-w-[360px] rounded-[28px] bg-white px-6 py-8 text-center shadow-[0_20px_40px_rgba(60,110,150,0.25)]">
                        <h2 className="text-2xl font-bold text-[#1b2b6b]">CONGRATS!</h2>
                        <p className="mt-1 text-sm text-[#1b2b6b]">"You Beat the Scammer!"</p>
                        <div className="mt-6 flex items-center justify-center">
                            <video
                                className="h-full w-full object-cover"
                                src={pufferfishVideo}
                                autoPlay
                                loop
                                muted
                                playsInline
                            />
                        </div>
                        <div className="mt-6 text-xs uppercase text-slate-500">Total Points Earned</div>
                        <div className="mt-1 text-4xl font-semibold text-slate-700">{sessionPoints}</div>

                        <button
                            type="button"
                            onClick={onContinue}
                            className="mt-6 inline-flex items-center justify-center gap-2 rounded-full bg-[#2b2a8f] px-6 py-2 text-sm font-semibold text-white"
                        >
                            Continue
                            <FontAwesomeIcon icon={faChevronRight} />
                        </button>
                    </div>
                </div>
            </div>
        );
    }

    if (result === "fail") {
        return (
            <div className="relative min-h-screen w-full overflow-hidden bg-gradient-to-b from-[#bde9ff] via-[#a9ddff] to-[#c9efff] text-slate-900">
                <div className="absolute inset-0">
                    <div className="absolute left-10 top-16 h-10 w-10 rounded-full border-2 border-white/40" />
                    <div className="absolute right-16 top-24 h-6 w-6 rounded-full border-2 border-white/40" />
                    <div className="absolute right-10 top-44 h-12 w-12 rounded-full bg-white/20" />
                    <div className="absolute left-6 top-52 h-7 w-7 rounded-full bg-white/20" />
                </div>

                <div className="pointer-events-none absolute bottom-0 left-0 right-0">
                    <svg viewBox="0 0 390 220" className="h-[220px] w-full" preserveAspectRatio="none">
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

                <div className="relative z-10 flex min-h-screen flex-col items-center justify-center px-6">
                    <div className="w-full max-w-[360px] rounded-[28px] bg-white px-6 py-8 text-center shadow-[0_20px_40px_rgba(60,110,150,0.25)]">
                        <h2 className="text-lg font-bold text-[#1b2b6b]">SCENARIO END</h2>
                        <p className="mt-1 text-sm text-[#1b2b6b]">"Practice a bit more to spot red flags."</p>
                        <div className="mt-6 flex items-center justify-center">
                            <div className="h-20 w-20 rounded-full bg-[#ffdd55]" />
                        </div>
                        <div className="mt-6 text-xs uppercase text-slate-500">Total Points Earned</div>
                        <div className="mt-1 text-4xl font-semibold text-slate-700">{sessionPoints}</div>

                        <button
                            type="button"
                            onClick={onContinue}
                            className="mt-6 inline-flex items-center justify-center gap-2 rounded-full bg-[#2b2a8f] px-6 py-2 text-sm font-semibold text-white"
                        >
                            Continue
                            <FontAwesomeIcon icon={faChevronRight} />
                        </button>
                    </div>
                </div>
            </div>
        );
    }

    const handleEnableAudio = () => {
        if (audioEnabledRef.current) {
            return;
        }
        audioEnabledRef.current = true;
        setAudioEnabled(true);
        const pendingSrc = pendingAudioRef.current;
        pendingAudioRef.current = null;

        if (audioEnableResolverRef.current) {
            audioEnableResolverRef.current();
            audioEnableResolverRef.current = null;
        }

        if (pendingSrc) {
            playAudio(pendingSrc);
        }
    };

    return (
        <div
            className="min-h-screen w-full bg-[#4a4a4a] text-white"
            onPointerDownCapture={handleEnableAudio}
        >
            <div className="mx-auto flex min-h-screen w-full max-w-[420px] flex-col gap-6 px-6 py-10">
                <div className="text-lg tracking-wide">{callerNumber}</div>

                <div className="flex flex-col gap-4">
                    {displayed.map((message) => (
                        <div
                            key={message.id}
                            className={`fade-in-up rounded-2xl border border-white/15 px-4 py-3 text-sm leading-relaxed shadow-[0_6px_12px_rgba(0,0,0,0.25)] ${message.type === "user"
                                ? "bg-[#5a5a6b]"
                                : "bg-[#5c5c5c]"
                                }`}
                        >
                            {message.text}
                        </div>
                    ))}
                </div>

                <div className="flex items-center gap-2 text-white/70">
                    <FontAwesomeIcon icon={faVolumeHigh} />
                    {isPlaying && (
                        <button
                            type="button"
                            onClick={() => {
                                if (skipResolverRef.current) {
                                    stopAudio();
                                    skipResolverRef.current();
                                }
                            }}
                            className="ml-2 rounded-full border border-white/30 px-3 py-1 text-[0.65rem] uppercase tracking-wide text-white/90"
                        >
                            Skip
                        </button>
                    )}
                </div>

                {showChoices && stage === 0 && (
                    <>
                        <div className="mt-1 text-xs uppercase tracking-wide text-white/70">
                            Make your choice:
                        </div>
                        <div className="flex flex-col gap-3">
                            {firstChoices.map((choice) => (
                                <button
                                    key={choice.id}
                                    type="button"
                                    onClick={() =>
                                        handleUserChoice(choice)
                                    }
                                    className="rounded-2xl border border-white/15 bg-[#5a5a6b] px-4 py-4 text-left text-sm text-white shadow-[0_6px_12px_rgba(0,0,0,0.25)]"
                                >
                                    {choice.text}
                                </button>
                            ))}
                        </div>
                    </>
                )}

                {showChoices && stage === 1 && (
                    <>
                        <div className="mt-1 text-xs uppercase tracking-wide text-white/70">
                            Make your choice:
                        </div>
                        <div className="flex flex-col gap-3">
                            {secondChoices.map((choice) => (
                                <button
                                    key={choice.id}
                                    type="button"
                                    onClick={() =>
                                        handleUserChoice(choice)
                                    }
                                    className="rounded-2xl border border-white/15 bg-[#5a5a6b] px-4 py-4 text-left text-sm text-white shadow-[0_6px_12px_rgba(0,0,0,0.25)]"
                                >
                                    {choice.text}
                                </button>
                            ))}
                        </div>
                    </>
                )}

                {showChoices && stage === 2 && (
                    <>
                        <div className="mt-1 text-xs uppercase tracking-wide text-white/70">
                            Make your choice:
                        </div>
                        <div className="flex flex-col gap-3">
                            {thirdChoices.map((choice) => (
                                <button
                                    key={choice.id}
                                    type="button"
                                    onClick={() =>
                                        handleUserChoice(choice)
                                    }
                                    className="rounded-2xl border border-white/15 bg-[#5a5a6b] px-4 py-4 text-left text-sm text-white shadow-[0_6px_12px_rgba(0,0,0,0.25)]"
                                >
                                    {choice.text}
                                </button>
                            ))}
                        </div>
                    </>
                )}

                {lastDelta !== null && (
                    <div className="text-center text-xs text-white/80">
                        {lastDelta > 0 ? `+${lastDelta}` : lastDelta} points
                    </div>
                )}

                <audio ref={audioRef} preload="auto" />
            </div>
        </div>
    );
};

export default CallSimulation;
