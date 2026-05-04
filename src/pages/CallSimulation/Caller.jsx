import React from "react";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import {
    faPhone,
    faPhoneSlash,
    faUser,
} from "@fortawesome/free-solid-svg-icons";

const Caller = ({ callerNumber, onAccept, onDecline }) => {
    return (
        <div className="min-h-screen w-full bg-[#4a4a4a] text-white">
            <div className="fade-in-up mx-auto flex min-h-screen w-full max-w-[420px] flex-col items-center justify-between px-6 py-16">
                <div className="flex flex-col items-center gap-5">
                    <div className="flex h-24 w-24 items-center justify-center rounded-full bg-[#aab2c5]">
                        <FontAwesomeIcon icon={faUser} className="text-4xl text-white" />
                    </div>
                    <p className="text-lg tracking-wide">{callerNumber}</p>
                </div>

                <div className="flex w-full items-end justify-around pb-10">
                    <div className="flex flex-col items-center gap-3">
                        <button
                            type="button"
                            onClick={onDecline}
                            className="flex h-16 w-16 items-center justify-center rounded-full bg-[#e04a4a] text-white transition-transform duration-200 ease-out hover:-translate-y-0.5"
                            aria-label="Decline call"
                        >
                            <FontAwesomeIcon icon={faPhoneSlash} className="text-xl" />
                        </button>
                        <span className="text-sm text-white/90">Decline</span>
                    </div>
                    <div className="flex flex-col items-center gap-3">
                        <button
                            type="button"
                            onClick={onAccept}
                            className="flex h-16 w-16 items-center justify-center rounded-full bg-[#37b36b] text-white transition-transform duration-200 ease-out hover:-translate-y-0.5"
                            aria-label="Accept call"
                        >
                            <FontAwesomeIcon icon={faPhone} className="text-xl" />
                        </button>
                        <span className="text-sm text-white/90">Accept</span>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default Caller;