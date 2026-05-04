import { useState, useEffect, useRef } from "react";
import pufferfishVideo from "../../assets/happy.webm";
import { useNavigate } from "react-router-dom";


const STORY = {
  r1: {
    sender: "68856",
    time: "Tue, 12 Aug at 2:25 PM",
    msg: "Hi, this is Amazon Security. We detected suspicious activity on your account. Click here to verify your identity: amazon-verify-secure.com/login",
    options: [
      { label: "You click the link and verify your identity by clicking some suspicious button.", points: -5, next: "r2a", feedback: "You clicked on a fake button. The scammers could have a malware installed on your device just by you clicking it. Simulation continues: " },
      { label: "Ask the scammer for proof they work at Amazon", points: 5, next: "r2b", feedback: "Good thinking. You're asking for proof. The scammer replies:" },
      { label: "Log into Amazon through the official app to check your account", points: 10, next: "r2c", feedback: "Perfect! You went to the official Amazon app. No security alerts. Your account is fine." },
    ],
  },
  r2a: {
    sender: "68856",
    msg: "Great! Now I need your credit card number to confirm your identity.",
    options: [
      { label: "Give them your credit card number", points: -10, next: "r3a1", feedback: "The scammer now has your credit card number. They can make unauthorized purchases." },
      { label: "Tell them you won't share financial information over chat", points: 5, next: "r3a2", feedback: "Smart. You realized this is too suspicious. The scammer tries harder: " },
      { label: "Ask them to send official documentation first", points: 5, next: "r3a3", feedback: "Good request. The scammer says: " },
    ],
  },
  r2b: {
    sender: "68856",
    msg: "I'm employee #5847. Now can please you tell me the last 4 digits of your credit card on file?",
    options: [
      { label: "Share the last 4 digits since it seems harmless", points: -5, next: "r3b1", feedback: "Those 4 digits help scammers try password resets on other accounts." },
      { label: "Refuse and ask why they need this information", points: 10, next: "r3b2", feedback: "Good question. The scammer says: " },
      { label: "Tell them you're done talking and will contact Amazon directly", points: 10, next: "r3b3", feedback: "Excellent. You ended the conversation and will use official channels." },
    ],
  },
  r2c: {
    sender: "68856",
    msg: "We sent you an email about account verification. Did you receive it?",
    options: [
      { label: "You check your email but did not click on the link", points: 10, next: "r3c2", feedback: "Smart thinking. The scammer pressures you more:" },
      { label: "Ignore them and report this conversation as spam", points: 10, next: "r3c3", feedback: "Perfect. You reported and blocked them instead of continuing the conversation." },
    ],
  },
  r3a1: {
    sender: "68856",
    msg: "Perfect! Your account is now verified. We'll send you a confirmation email.",
    options: [
      { label: "Wait for the email to arrive", points: -10, next: "end", result: "FAIL", feedback: "No confirmation email arrives. The scammer has your credit card and login details. Your money is at risk." },
      { label: "Check your real Amazon account to see if anything changed", points: 5, next: "end", result: "FAIL", feedback: "When you log in, your account looks normal but the scammer already has your credit card information. You should cancel your credit card immediately." },
      { label: "Contact your bank to cancel your credit card", points: 10, next: "end", result: "FAIL", feedback: "Smart move. You contacted your bank and blocked the card before damage was done but you still fail because you gave away your credit card information. " },
    ],
  },
  r3a2: {
    sender: "68856",
    msg: "Your account will be locked in 10 minutes if you don't verify. Give me your password NOW or lose everything!",
    options: [
      { label: "Panic and give them your password", points: -10, next: "end", result: "FAIL", feedback: "The urgency made you panic. This is a common scam tactic. You gave them your password." },
      { label: "Log into your real Amazon account to check if this is true", points: 10, next: "end", result: "SUCCESS", feedback: "You logged in and your account is completely fine. No warnings or locks. This proves it was a scam." },
      { label: "Ignore the threat and block this contact", points: 10, next: "end", result: "SUCCESS", feedback: "Excellent! You recognized the pressure tactic and stopped engaging. The threat was fake." },
    ],
  },
  r3a3: {
    sender: "68856",
    msg: "The documentation is in your email. Please verify your password now to speed up the process.",
    options: [
      { label: "Check your email for the documentation", points: 10, next: "end", result: "SUCCESS", feedback: "You check your email and find no Amazon documentation anywhere. This confirms it's a scam." },
      { label: "Give them your password as requested", points: -10, next: "end", result: "FAIL", feedback: "You gave them your password. Real companies never ask for this over chat. The scammer now has your account access." },
      { label: "Tell them legitimate companies never ask for passwords and end the chat", points: 10, next: "end", result: "SUCCESS", feedback: "Correct! You remembered that legitimate companies never ask for passwords. You protected yourself." },
    ],
  },
  r3b1: {
    sender: "68856",
    msg: "Great! Now give me your full name and date of birth to complete verification.",
    options: [
      { label: "Provide your full name and date of birth", points: -10, next: "end", result: "FAIL", feedback: "You gave the scammer personal identification information. Combined with your card digits, they have enough to commit identity fraud." },
      { label: "Refuse and ask why Amazon needs this information", points: 5, next: "end", result: "FAIL", feedback: "Good question. The scammer gets angry. This is suspicious behavior. But you still fail because you share the last 4 digits of your credit cards." },
      { label: "Tell them you're contacting Amazon's real support team", points: 10, next: "end", result: "FAIL", feedback: "Perfect! You decided to use official channels instead of continuing with this suspicious person. But you still fail because you share the last 4 digits of your credit cards." },
    ],
  },
  r3b2: {
    sender: "68856",
    msg: "I understand your concern. But if you don't verify now, we must close your account. Are you willing to risk that?",
    options: [
      { label: "Give in to the pressure and provide your password", points: -10, next: "end", result: "FAIL", feedback: "The scammer used fear and pressure. You gave them your password." },
      { label: "Log into your real Amazon account to check if there's any real issue", points: 10, next: "end", result: "SUCCESS", feedback: "When you log in, your account is completely normal with no warnings. This proves it was all a bluff." },
      { label: "Tell them you'll call Amazon's official customer service number instead", points: 10, next: "end", result: "SUCCESS", feedback: "Excellent! You're using the official customer service number. The real Amazon can verify your account safely." },
    ],
  },
  r3b3: {
    sender: "68856",
    msg: "Hi, this is Amazon Security again. Your account is still at risk. Please verify immediately.",
    options: [
      { label: "Trust this new message and verify your account", points: -10, next: "end", result: "FAIL", feedback: "Another scammer contacted you using the same tactics. You fell for it this time." },
      { label: "Block this account too and contact Amazon directly", points: 10, next: "end", result: "SUCCESS", feedback: "Smart! You learned from the first scam and blocked them immediately. You then called Amazon and confirmed there was never any real issue." },
      { label: "Give them partial information to seem helpful", points: -5, next: "end", result: "FAIL", feedback: "Even partial information helps scammers build a profile of you for more attacks. You shouldn't engage at all." },
    ],
  },
  r3c1: {
    sender: "68856",
    msg: "Check your spam folder. We definitely sent it. Or I can resend the verification link right now.",
    options: [
      { label: "Ask them to resend the verification link", points: -10, next: "end", result: "FAIL", feedback: "They send you a fake verification link. You click it and enter your login details." },
      { label: "Tell them your account is fine and you're ending this chat", points: 10, next: "end", result: "SUCCESS", feedback: "Perfect! You ended the conversation and trusted that your official account check was correct." },
      { label: "Check your spam folder one more time carefully", points: 10, next: "end", result: "SUCCESS", feedback: "You check your spam folder thoroughly and found the fake emai This confirms it was a scam all along." },
    ],
  },
  r3c2: {
    sender: "68856",
    msg: "Your account will be permanently deleted if you don't verify in the next 2 minutes!",
    options: [
      { label: "Panic and give them your account password to prevent deletion", points: -10, next: "end", result: "FAIL", feedback: "You panicked from the false urgency and gave them your password." },
      { label: "Log into Amazon one more time to confirm there's no deletion warning", points: 10, next: "end", result: "SUCCESS", feedback: "Your account is completely normal. No deletion warnings. This proves the threat was fake." },
      { label: "Realize this is definitely a scam and block them", points: 10, next: "end", result: "SUCCESS", feedback: "Excellent! You recognized all the red flags and took action to protect yourself." },
    ],
  },
  r3c3: {
    sender: "68856",
    msg: "You successfully blocked and reported the scammer.",
    options: [],
    autoEnd: true,
    result: "SUCCESS",
  },
};

function getOutcome(total) {
  if (total >= 20) return { label: "SUCCESS", color: "text-green-600" };
  if (total >= 5) return { label: "SUCCESS", color: "text-green-600" };
  return { label: "FAIL", color: "text-red-500" };
}

export default function ChatSimulation() {
  const [messages, setMessages] = useState([]);
  const [currentRound, setCurrentRound] = useState("r1");
  const [totalPoints, setTotalPoints] = useState(0);
  const [done, setDone] = useState(false);
  const [finalResult, setFinalResult] = useState(null);
  const [awarded, setAwarded] = useState(false);
  const bottomRef = useRef(null);
  const navigate = useNavigate();

  useEffect(() => {
    const saved = parseInt(localStorage.getItem("chatSimPoints") || "0");
    setTotalPoints(saved);
    const round = STORY["r1"];
    setMessages([
      { type: "date", text: round.time || "Tue, 12 Aug at 2:25 PM" },
      { type: "system", text: round.msg },
      { type: "options", options: round.options, roundKey: "r1" },
    ]);
  }, []);

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages]);

  const awardPiCatchUPoints = (simPoints) => {
    if (awarded) return;
    const stored = Number(localStorage.getItem("piCatchUPoints") || "0");
    const base = Number.isNaN(stored) ? 0 : stored;
    localStorage.setItem("piCatchUPoints", String(base + simPoints));
    setAwarded(true);
  };

  function handleChoice(option, roundKey) {
    const newTotal = totalPoints + option.points;
    setTotalPoints(newTotal);
    localStorage.setItem("chatSimPoints", newTotal);

    setMessages((prev) =>
      prev.map((m) =>
        m.type === "options" && m.roundKey === roundKey
          ? { ...m, chosen: option.label }
          : m
      )
    );

    const nextMsgs = [
      { type: "user", text: option.label },
      { type: "feedback", text: option.feedback, points: option.points },
    ];

    if (option.next === "end" || option.result) {
      setDone(true);
      setFinalResult(option.result || (newTotal >= 5 ? "SUCCESS" : "FAIL"));
      awardPiCatchUPoints(newTotal);
      setMessages((prev) => [...prev, ...nextMsgs, { type: "end", total: newTotal, result: option.result }]);
    } else {
      const next = STORY[option.next];
      if (!next) return;
      const addMsgs = [...nextMsgs, { type: "system", text: next.msg }];
      if (next.autoEnd) {
        setDone(true);
        setFinalResult(next.result || "SUCCESS");
        const ep = newTotal + (next.endPoints || 0);
        setTotalPoints(ep);
        localStorage.setItem("chatSimPoints", ep);
        awardPiCatchUPoints(ep);
        addMsgs.push({ type: "end", total: ep, result: next.result });
      } else {
        addMsgs.push({ type: "options", options: next.options, roundKey: option.next });
      }
      setMessages((prev) => [...prev, ...addMsgs]);
      setCurrentRound(option.next);
    }
  }

  function handleRestart() {
    localStorage.setItem("chatSimPoints", "0");
    setTotalPoints(0);
    setDone(false);
    setFinalResult(null);
    setAwarded(false);
    navigate("/homepage");
    setCurrentRound("r1");
    const round = STORY["r1"];
    setMessages([
      { type: "date", text: round.time || "Tue, 12 Aug at 2:25 PM" },
      { type: "system", text: round.msg },
      { type: "options", options: round.options, roundKey: "r1" },
    ]);
  }

  if (done && finalResult === "SUCCESS") {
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
            <div className="mt-1 text-4xl font-semibold text-slate-700">{totalPoints}</div>

            <button
              type="button"
              onClick={handleRestart}
              className="mt-6 inline-flex items-center justify-center gap-2 rounded-full bg-[#2b2a8f] px-6 py-2 text-sm font-semibold text-white"
            >
              Feed PipiChan
            </button>
          </div>
        </div>
      </div>
    );
  }

  if (done && finalResult === "FAIL") {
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
            <div className="mt-1 text-4xl font-semibold text-slate-700">{totalPoints}</div>

            <button
              type="button"
              onClick={handleRestart}
              className="mt-6 inline-flex items-center justify-center gap-2 rounded-full bg-[#2b2a8f] px-6 py-2 text-sm font-semibold text-white"
            >
              Continue
            </button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="flex justify-center items-center min-h-screen bg-gray-800">
      <div className="w-[390px] h-[844px] bg-[#f0f4f8] flex flex-col overflow-hidden relative shadow-2xl">
        <link rel="stylesheet" href="https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.5.0/css/all.min.css" />

        <div className="bg-[#dce8f0] px-4 pt-10 pb-3 flex flex-col items-center relative">
          <button className="absolute left-4 top-10 text-[#2d5f8a] text-lg">
            <i className="fa fa-chevron-left"></i>
          </button>
          <div className="w-14 h-14 rounded-full bg-[#2d5f8a] flex items-center justify-center mb-1">
            <i className="fa fa-user text-white text-2xl"></i>
          </div>
          <div className="flex items-center gap-1 text-[#2d5f8a] text-xs">
            <span>68856</span>
            <i className="fa fa-chevron-right text-xs"></i>
          </div>
          <div className="absolute right-4 top-10 bg-[#2d5f8a] text-white text-xs px-2 py-1 rounded-full font-semibold">
            {totalPoints > 0 ? "+" : ""}{totalPoints} pts
          </div>
        </div>

        <div className="flex-1 overflow-y-auto px-3 py-3 space-y-2">
          {messages.map((m, i) => {
            if (m.type === "date") {
              return (
                <div key={i} className="text-center text-xs text-gray-400 my-2">{m.text}</div>
              );
            }
            if (m.type === "system") {
              return (
                <div key={i} className="flex justify-start">
                  <div className="bg-[#dce8f0] rounded-2xl rounded-tl-sm px-4 py-2 max-w-[78%] text-[13px] text-gray-800 shadow-sm">
                    {m.text}
                  </div>
                </div>
              );
            }
            if (m.type === "options") {
              return (
                <div key={i} className="flex justify-start">
                  <div className="bg-[#dce8f0] rounded-2xl rounded-tl-sm px-3 py-3 max-w-[85%] shadow-sm">
                    <p className="text-[11px] text-gray-500 mb-2 font-medium">Make your choice:</p>
                    <div className="space-y-2">
                      {m.options.map((opt, j) => (
                        <button
                          key={j}
                          onClick={() => !m.chosen && handleChoice(opt, m.roundKey)}
                          disabled={!!m.chosen}
                          className={`w-full text-center text-[12px] font-medium px-3 py-2 rounded-xl transition-all duration-150
                            ${m.chosen === opt.label
                              ? "bg-[#5a8fc4] text-white opacity-100"
                              : m.chosen
                                ? "bg-[#3a6d9e] text-white opacity-40 cursor-default"
                                : "bg-[#3a6d9e] text-white active:bg-[#2d5f8a]"
                            }`}
                        >
                          {opt.label}
                        </button>
                      ))}
                    </div>
                  </div>
                </div>
              );
            }
            if (m.type === "user") {
              return (
                <div key={i} className="flex justify-end">
                  <div className="bg-[#3a6d9e] text-white rounded-2xl rounded-tr-sm px-4 py-2 max-w-[75%] text-[13px] shadow-sm">
                    {m.text}
                  </div>
                </div>
              );
            }
            if (m.type === "feedback") {
              return (
                <div key={i} className="flex justify-start">
                  <div className={`rounded-2xl rounded-tl-sm px-4 py-2 max-w-[78%] text-[12px] shadow-sm border-l-4 
                    ${m.points >= 0 ? "bg-green-50 border-green-400 text-green-800" : "bg-red-50 border-red-400 text-red-800"}`}>
                    <span className="font-bold">{m.points >= 0 ? "+" : ""}{m.points} pts</span> — {m.text}
                  </div>
                </div>
              );
            }
            if (m.type === "end") {
              const outcome = getOutcome(m.total);
              return (
                <div key={i} className="flex justify-center my-4">
                  <div className="bg-white rounded-2xl px-6 py-4 shadow text-center max-w-[80%]">
                    <p className="text-xs text-gray-400 mb-1">Simulation Complete</p>
                    <p className={`text-2xl font-bold ${m.result === "SUCCESS" ? "text-green-500" : "text-red-500"}`}>
                      {m.result || outcome.label}
                    </p>
                    <p className="text-sm text-gray-600 mt-1">Total Points: <span className="font-bold">{m.total}</span></p>
                    <button
                      onClick={handleRestart}
                      className="mt-3 bg-[#3a6d9e] text-white text-xs px-4 py-2 rounded-full font-semibold"
                    >
                      Play Again
                    </button>

                  </div>
                </div>
              );
            }
            return null;
          })}
          <div ref={bottomRef} />
        </div>

        <div className="bg-white border-t border-gray-200 px-3 py-2 flex items-center gap-2">
          <button className="w-8 h-8 rounded-full border border-gray-300 flex items-center justify-center text-gray-500">
            <i className="fa fa-plus text-xs"></i>
          </button>
          <div className="flex-1 bg-gray-100 rounded-full px-4 py-2 text-xs text-gray-400">
            {done ? "Simulation ended" : "Tap an option above to respond…"}
          </div>
        </div>
      </div>
    </div>
  );
}
