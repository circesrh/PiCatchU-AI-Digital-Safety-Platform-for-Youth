import React, { useEffect, useMemo, useRef, useState } from "react";
import { useNavigate } from "react-router-dom";
import Caller from "./Caller";
import CallSimulation from "./CallSimulation";

import ringtoneSrc from "../../assets/ringtone.mp3";

const STORAGE_KEY = "piCatchUPoints";
const POINTS_CORRECT = 10;
const POINTS_INCORRECT = -5;

const CALLER_NUMBER = "+03 8878 8273";

const initialChoices = [
    {
        id: "choice-1",
        text: '"I don\'t remember entering any contest. How did I win?"',
        isCorrect: true,
    },
    {
        id: "choice-2",
        text: '"That\'s great! What do I need to do to claim it?"',
        isCorrect: false,
    },
    {
        id: "choice-3",
        text: '"I\'m suspicious. Can you give me your company\'s official phone number so I can verify?"',
        isCorrect: true,
    },
];

const getStoredPoints = () => {
    const raw = localStorage.getItem(STORAGE_KEY);
    const parsed = Number(raw);
    return Number.isNaN(parsed) ? 0 : parsed;
};

const setStoredPoints = (nextPoints) => {
    localStorage.setItem(STORAGE_KEY, String(nextPoints));
};

const CallSimulationPage = () => {
    const navigate = useNavigate();
    const [callState, setCallState] = useState("incoming");
    const [points, setPoints] = useState(() => getStoredPoints());
    const ringtoneRef = useRef(null);

    const choices = useMemo(() => initialChoices, []);

    useEffect(() => {
        if (!ringtoneRef.current) {
            return;
        }

        const ringtoneEl = ringtoneRef.current;
        const tryPlay = () => {
            ringtoneEl.currentTime = 0;
            ringtoneEl.play().catch(() => { });
        };

        const handleUserGesture = () => {
            tryPlay();
            document.removeEventListener("pointerdown", handleUserGesture);
        };

        if (callState === "incoming") {
            tryPlay();
            document.addEventListener("pointerdown", handleUserGesture, {
                once: true,
            });
        } else {
            ringtoneEl.pause();
            document.removeEventListener("pointerdown", handleUserGesture);
        }

        return () => {
            document.removeEventListener("pointerdown", handleUserGesture);
        };
    }, [callState]);

    const handleAccept = () => {
        setCallState("active");
    };

    const handleDecline = () => {
        setCallState("declined");
    };

    const handleChoice = (choice) => {
        const delta = choice.isCorrect ? POINTS_CORRECT : POINTS_INCORRECT;
        const nextPoints = points + delta;
        setPoints(nextPoints);
        setStoredPoints(nextPoints);
    };

    const handleScore = (delta) => {
        const nextPoints = points + delta;
        setPoints(nextPoints);
        setStoredPoints(nextPoints);
    };

    const handleContinue = () => {
        navigate("/homepage");
    };

    return (
        <div className="relative">
            {callState === "incoming" && (
                <Caller
                    callerNumber={CALLER_NUMBER}
                    onAccept={handleAccept}
                    onDecline={handleDecline}
                />
            )}

            {callState === "active" && (
                <CallSimulation
                    callerNumber={CALLER_NUMBER}
                    choices={choices}
                    onChoice={handleChoice}
                    onScore={handleScore}
                    points={points}
                    onContinue={handleContinue}
                />
            )}

            {callState === "declined" && (
                <Caller
                    callerNumber={CALLER_NUMBER}
                    onAccept={handleAccept}
                    onDecline={handleDecline}
                />
            )
            }

            <audio ref={ringtoneRef} src={ringtoneSrc} loop preload="auto" />
        </div>
    );
};

export default CallSimulationPage;
