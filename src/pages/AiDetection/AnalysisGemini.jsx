import React, { useState, useRef, useEffect } from 'react';
import { ImagePlus, Send, Loader2, X, ArrowLeft } from 'lucide-react';
import { useLocation, useNavigate } from 'react-router-dom';
import oceanBg from "../../assets/background.png";
import messageTitle from "../../assets/Message_Title.png";
import {
  createAnalysisSession,
  deriveAnalysisTitle,
  getSessionById,
  loadAnalysisSessions,
  saveAnalysisSessions,
  setActiveAnalysisSessionId,
} from './analysisChatStorage';

const AI_FALLBACK_TEXT = 'Please try again in a bit. PipiChan could not analyze this right now.';
const AI_SYSTEM_PROMPT = `You are PipiChan, an anti-phishing AI assistant.

Keep responses concise, friendly, and easy to read.
If the user asks for clarification or a follow-up, answer using the prior chat context.

Write only plain text.`;

const AI_INITIAL_RESPONSE_PROMPT = `For the first phishing analysis response in this chat, use this exact structure:
Use this exact structure for phishing-related content:
Suspicion Score: X/100

Why it looks suspicious:
- short reason 1
- short reason 2

Safe advice:
- short advice 1
- short advice 2`;

const AI_FOLLOW_UP_PROMPT = `For follow-up replies in this chat, answer the user's latest question directly.
Do not include a suspicion score unless the user explicitly asks for it.`;

// Animated circular score ring
function ScoreRing({ score }) {
  const radius = 40;
  const circumference = 2 * Math.PI * radius;
  const [offset, setOffset] = useState(circumference);

  useEffect(() => {
    const timeout = setTimeout(() => {
      setOffset(circumference - (score / 100) * circumference);
    }, 100);
    return () => clearTimeout(timeout);
  }, [score, circumference]);

  const color =
    score >= 70 ? '#ef4444' :
      score >= 40 ? '#f97316' :
        '#22c55e';

  const label =
    score >= 70 ? 'High Risk' :
      score >= 40 ? 'Suspicious' :
        'Looks Safe';

  return (
    <div className="flex flex-col items-center gap-1 py-2">
      <svg width="100" height="100" viewBox="0 0 100 100">
        {/* Background track */}
        <circle
          cx="50" cy="50" r={radius}
          fill="none"
          stroke="#e5e7eb"
          strokeWidth="10"
        />
        {/* Animated score arc */}
        <circle
          cx="50" cy="50" r={radius}
          fill="none"
          stroke={color}
          strokeWidth="10"
          strokeLinecap="round"
          strokeDasharray={circumference}
          strokeDashoffset={offset}
          transform="rotate(-90 50 50)"
          style={{ transition: 'stroke-dashoffset 1s ease' }}
        />
        {/* Score number */}
        <text
          x="50" y="46"
          textAnchor="middle"
          dominantBaseline="middle"
          fontSize="18"
          fontWeight="bold"
          fill={color}
        >
          {score}
        </text>
        {/* /100 */}
        <text
          x="50" y="62"
          textAnchor="middle"
          dominantBaseline="middle"
          fontSize="9"
          fill="#9ca3af"
        >
          /100
        </text>
      </svg>
      <span className="text-xs font-semibold" style={{ color }}>{label}</span>
    </div>
  );
}

// Parse score from AI text
function extractScore(text) {
  const match = text.match(/suspicion score[:\s]+(\d+)/i);
  return match ? parseInt(match[1]) : null;
}

// Remove the score line from text so it doesn't duplicate
function removeScoreLine(text) {
  return text.replace(/suspicion score[:\s]+\d+\/100\s*/i, '').trim();
}

function parseMarkdown(text) {
  const lines = text.split('\n');
  return lines.map((line) => {
    line = line.replace(/\*\*(.+?)\*\*/g, '<strong>$1</strong>');
    line = line.replace(/\*(.+?)\*/g, '<em>$1</em>');
    if (/^[\*\-]\s/.test(line)) {
      line = '• ' + line.replace(/^[\*\-]\s/, '');
    }
    return line;
  }).join('\n');
}

function normalizeAssistantText(text) {
  return text
    .replace(/^\s*Why it looks suspicious:\s*$/im, '<strong>Why it looks suspicious:</strong>')
    .replace(/^\s*Safe advice:\s*$/im, '<strong>Safe advice:</strong>');
}

function MarkdownText({ text }) {
  const parsed = normalizeAssistantText(parseMarkdown(text));
  return (
    <span
      className="whitespace-pre-wrap leading-relaxed"
      dangerouslySetInnerHTML={{ __html: parsed }}
    />
  );
}

// AI bubble: shows ring if score found, else plain text
function AIBubble({ text, showScore }) {
  const score = showScore ? extractScore(text) : null;
  const bodyText = score !== null ? removeScoreLine(text) : text;

  return (
    <div className="max-w-[80%] bg-white/95 text-gray-800 text-sm px-4 py-3 rounded-2xl rounded-bl-sm shadow-md">
      {score !== null && <ScoreRing score={score} />}
      {bodyText ? (
        <div className={score !== null ? 'border-t border-gray-100 pt-2 mt-1' : ''}>
          <MarkdownText text={bodyText} />
        </div>
      ) : null}
    </div>
  );
}

function buildConversationHistory(chats, latestUserText) {
  const recentTurns = chats
    .filter((chat) => chat.role === 'user' || chat.role === 'ai')
    .slice(-8)
    .map((chat) => ({
      role: chat.role === 'ai' ? 'model' : 'user',
      parts: [{ text: chat.text || '' }]
    }));

  if (latestUserText) {
    recentTurns.push({
      role: 'user',
      parts: [{ text: latestUserText }]
    });
  }

  return recentTurns;
}

function PipiChanPage() {
  const location = useLocation();
  const navigate = useNavigate();
  const [message, setMessage] = useState('');
  const [image, setImage] = useState(null);
  const [preview, setPreview] = useState(null);
  const [loading, setLoading] = useState(false);
  const [longWait, setLongWait] = useState(false);
  const [chats, setChats] = useState([]);
  const [activeSessionId, setActiveSessionIdState] = useState(null);
  const [historyReady, setHistoryReady] = useState(false);
  const bottomRef = useRef(null);
  const waitTimerRef = useRef(null);
  const [titleShow, setTitleShow] = useState("block");

  const requestedSessionId = new URLSearchParams(location.search).get('sessionId');

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [chats, loading]);

  useEffect(() => {
    const sessions = loadAnalysisSessions();
    const requestedSession = requestedSessionId ? getSessionById(sessions, requestedSessionId) : null;
    const nextSession = requestedSession;

    if (nextSession) {
      setActiveSessionIdState(nextSession.id);
      setChats(nextSession.messages || []);
      setTitleShow((nextSession.messages || []).length > 0 ? 'hidden' : 'block');
      setActiveAnalysisSessionId(nextSession.id);
    } else {
      const newSession = createAnalysisSession();
      setActiveSessionIdState(newSession.id);
      setChats([]);
      setTitleShow('block');
      setActiveAnalysisSessionId(newSession.id);
    }

    setHistoryReady(true);
  }, [requestedSessionId]);

  useEffect(() => {
    if (!historyReady || !activeSessionId) {
      return;
    }

    if (chats.length === 0) {
      saveAnalysisSessions(
        loadAnalysisSessions().filter((session) => session.id !== activeSessionId)
      );
      setActiveAnalysisSessionId(activeSessionId);
      return;
    }

    const sessions = loadAnalysisSessions();
    const updatedSession = {
      id: activeSessionId,
      title: deriveAnalysisTitle(chats),
      updatedAt: new Date().toISOString(),
      messages: chats
    };

    const nextSessions = sessions.filter((session) => session.id !== activeSessionId);
    nextSessions.unshift(updatedSession);
    saveAnalysisSessions(nextSessions);
    setActiveAnalysisSessionId(activeSessionId);
  }, [chats, activeSessionId, historyReady]);

  const handleImage = (e) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      const dataUrl = String(reader.result || '');
      setImage(file);
      setPreview(dataUrl);
    };
    reader.readAsDataURL(file);
  };

  const clearImage = () => {
    setImage(null);
    setPreview(null);
  };

  const analyzeWithGemini = async () => {
    setTitleShow("hidden");
    if (!message && !image) return;

    const userText = message;
    const userPreview = preview;
    const userImageFile = image;
    const hasPriorAiResponse = chats.some((chat) => chat.role === 'ai');

    setChats(prev => [...prev, { role: 'user', text: userText, image: userPreview }]);
    setMessage('');
    setImage(null);
    setPreview(null);
    setLoading(true);
    setLongWait(false);
    if (waitTimerRef.current) {
      clearTimeout(waitTimerRef.current);
    }
    waitTimerRef.current = setTimeout(() => {
      setLongWait(true);
    }, 5000);

    try {
      const apiKey = import.meta.env.VITE_GEMINI_API_KEY;
      const models = [
        'gemini-3.1-flash-lite-preview',
        'gemini-3-flash-preview',
        'gemini-2.5-flash-lite',
        'gemini-2.5-flash'
      ];

      const parts = [];

      if (userPreview) {
        parts.push({
          inline_data: {
            mime_type: userImageFile?.type || 'image/png',
            data: userPreview.split(',')[1]
          }
        });
      }

      parts.push({
        text: `${AI_SYSTEM_PROMPT}\n\n${hasPriorAiResponse ? AI_FOLLOW_UP_PROMPT : AI_INITIAL_RESPONSE_PROMPT}\n\nCurrent user input: ${userText || 'No text provided'}`
      });

      const requestBody = {
        contents: [
          ...buildConversationHistory(chats, null),
          { role: 'user', parts }
        ],
        generationConfig: {
          temperature: 0.4,
          maxOutputTokens: 1024,
        }
      };
      let data = null;
      let lastError = null;

      for (const model of models) {
        const res = await fetch(
          `https://generativelanguage.googleapis.com/v1beta/models/${model}:generateContent?key=${apiKey}`,
          {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify(requestBody)
          }
        );

        if (res.ok) {
          data = await res.json();
          console.log('Gemini response:', JSON.stringify(data, null, 2));
          break;
        }

        let errData = null;
        try {
          errData = await res.json();
        } catch (parseError) {
          errData = null;
        }

        const errMessage = errData?.error?.message || '';
        const overloaded = res.status === 503 && /overloaded/i.test(errMessage);

        console.error('Gemini API error:', { model, status: res.status, message: errMessage || 'Unknown error' });

        if (!overloaded) {
          lastError = { status: res.status, message: errMessage || 'Unknown error' };
          break;
        }

        lastError = { status: res.status, message: errMessage || 'Model overloaded' };
      }

      if (!data) {
        console.error('Gemini fallback failed:', lastError);
        setChats(prev => [...prev, {
          role: 'ai',
          text: AI_FALLBACK_TEXT
        }]);
        return;
      }

      const candidates = data?.candidates;
      if (!candidates || candidates.length === 0) {
        setChats(prev => [...prev, { role: 'ai', text: AI_FALLBACK_TEXT }]);
        return;
      }

      const contentParts = candidates[0]?.content?.parts;
      if (!contentParts || contentParts.length === 0) {
        setChats(prev => [...prev, {
          role: 'ai',
          text: AI_FALLBACK_TEXT
        }]);
        return;
      }

      const text = contentParts.filter(p => p.text).map(p => p.text).join('');
      setChats(prev => [...prev, { role: 'ai', text: text || AI_FALLBACK_TEXT }]);

    } catch (err) {
      console.error('Fetch error:', err);
      setChats(prev => [...prev, { role: 'ai', text: AI_FALLBACK_TEXT }]);
    } finally {
      setLoading(false);
      if (waitTimerRef.current) {
        clearTimeout(waitTimerRef.current);
      }
      setLongWait(false);
    }
  };

  return (
    <div
      className="fixed inset-0 bg-cover bg-center bg-no-repeat flex flex-col"
      style={{ backgroundImage: `url(${oceanBg})` }}
    >
      {/* Back button */}
      <button
        onClick={() => navigate('/homepage')}
        className="absolute top-4 left-4 z-10 bg-white/80 backdrop-blur-sm text-sky-500 rounded-full p-2 shadow-md active:scale-95 transition"
      >
        <ArrowLeft size={20} />
      </button>

      <button
        onClick={() => navigate('/analysis-history')}
        className="absolute top-4 right-4 z-10 bg-white/80 backdrop-blur-sm text-sky-500 rounded-full px-4 py-2 text-sm font-semibold shadow-md active:scale-95 transition"
      >
        History
      </button>

      {/* Top centered title image */}
      <div className="absolute top-4 left-1/2 -translate-x-1/2 z-30 pointer-events-none">
        <img
          src={messageTitle}
          alt="Message Title"
          className={`mt-2 h-40 w-auto object-contain ${titleShow}`}
        />
      </div>

      {/* Chat messages scroll area */}
      <div className="flex-1 overflow-y-auto px-4 pt-28 pb-2 flex flex-col gap-3">
        {chats.map((chat, idx) => (
          <div
            key={idx}
            className={`flex ${chat.role === 'user' ? 'justify-end' : 'justify-start'}`}
          >
            {chat.role === 'user' ? (
              <div className="max-w-[75%] flex flex-col items-end gap-1">
                {chat.image && (
                  <img
                    src={chat.image}
                    alt="uploaded"
                    className="w-44 h-44 object-cover rounded-2xl rounded-br-sm border-2 border-white shadow-md"
                  />
                )}
                {chat.text ? (
                  <div className="bg-sky-500 text-white text-sm px-4 py-2 rounded-2xl rounded-br-sm shadow-md">
                    {chat.text}
                  </div>
                ) : null}
              </div>
            ) : (
              <AIBubble
                text={chat.text}
                showScore={chats.slice(0, idx + 1).filter((entry) => entry.role === 'ai').length === 1}
              />
            )}
          </div>
        ))}

        {loading && (
          <div className="flex justify-start">
            <div className="bg-white/90 px-4 py-3 rounded-2xl rounded-bl-sm shadow-md flex items-center gap-2">
              <Loader2 className="animate-spin text-sky-500" size={16} />
              <span className="text-sm text-gray-500">
                {longWait ? 'This is taking a bit longer. Please wait while PipiChan analyzes...' : 'PipiChan is analyzing...'}
              </span>
            </div>
          </div>
        )}

        <div ref={bottomRef} />
      </div>

      {/* Input area pinned to bottom */}
      <div
        className="px-4 pt-2"
        style={{ paddingBottom: 'calc(16px + env(safe-area-inset-bottom))' }}
      >
        {preview && (
          <div className="flex justify-end mb-2">
            <div className="relative w-16 h-16">
              <img
                src={preview}
                alt="preview"
                className="w-16 h-16 object-cover rounded-xl border-2 border-white shadow"
              />
              <button
                onClick={clearImage}
                className="absolute -top-1.5 -right-1.5 bg-red-500 text-white rounded-full w-5 h-5 flex items-center justify-center shadow"
              >
                <X size={10} />
              </button>
            </div>
          </div>
        )}

        <div className="bg-white rounded-full px-3 py-2 flex items-center gap-2 shadow-xl">
          <input
            value={message}
            onChange={(e) => setMessage(e.target.value)}
            onKeyDown={(e) => e.key === 'Enter' && analyzeWithGemini()}
            placeholder="Scan with PipiChan..."
            className="flex-1 outline-none px-2 text-sm"
          />

          <label className="cursor-pointer text-gray-400 hover:text-sky-500 transition">
            <ImagePlus size={20} />
            <input
              type="file"
              accept="image/*"
              className="hidden"
              onChange={handleImage}
            />
          </label>

          <button
            onClick={analyzeWithGemini}
            disabled={loading || (!message && !image)}
            className="bg-sky-500 text-white p-3 rounded-full disabled:opacity-50 disabled:cursor-not-allowed active:scale-95 transition"
          >
            {loading ? (
              <Loader2 className="animate-spin" size={18} />
            ) : (
              <Send size={18} />
            )}
          </button>
        </div>
      </div>
    </div>
  );
}

export default PipiChanPage;
