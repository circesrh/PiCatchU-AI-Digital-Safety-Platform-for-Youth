import { useEffect, useState } from 'react';
import { ArrowLeft, Clock3, MessageSquareText, Plus } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import oceanBg from '../../assets/background.png';
import { loadAnalysisSessions } from './analysisChatStorage';

function formatTimestamp(value) {
    try {
        return new Date(value).toLocaleString();
    } catch {
        return 'Recently';
    }
}

function buildPreview(messages) {
    const scoreMessage = [...messages]
        .reverse()
        .find((message) => message.role === 'ai' && /suspicion score\s*:\s*\d+\s*\/\s*100/i.test(message.text || ''));

    if (scoreMessage?.text) {
        const scoreMatch = scoreMessage.text.match(/suspicion score\s*:\s*\d+\s*\/\s*100/i);
        if (scoreMatch) {
            return scoreMatch[0].replace(/\s+/g, ' ').trim();
        }
    }

    const lastTextMessage = [...messages].reverse().find((message) => message.text);
    if (lastTextMessage?.text) {
        const scoreMatch = lastTextMessage.text.match(/suspicion score\s*:\s*\d+\s*\/\s*100/i);
        if (scoreMatch) {
            return scoreMatch[0].replace(/\s+/g, ' ').trim();
        }
    }

    return 'No suspicion score yet.';
}

function AnalysisHistory() {
    const navigate = useNavigate();
    const [sessions, setSessions] = useState([]);

    useEffect(() => {
        const storedSessions = loadAnalysisSessions().sort(
            (left, right) => new Date(right.updatedAt).getTime() - new Date(left.updatedAt).getTime()
        );
        setSessions(storedSessions);
    }, []);

    return (
        <div
            className="fixed inset-0 bg-cover bg-center bg-no-repeat flex flex-col"
            style={{ backgroundImage: `url(${oceanBg})` }}
        >
            <button
                onClick={() => navigate(-1)}
                className="absolute top-4 left-4 z-10 bg-white/80 backdrop-blur-sm text-sky-500 rounded-full p-2 shadow-md active:scale-95 transition"
            >
                <ArrowLeft size={20} />
            </button>

            <div className="flex-1 overflow-y-auto px-4 pt-15 pb-6">
                <div className="mx-auto max-w-3xl space-y-4">
                    <div className="rounded-3xl border border-white/40 bg-white/70 backdrop-blur-xl px-4 py-4 shadow-lg">
                        <p className="text-md font-bold text-sky-700 text-center">Chat history</p>
                    </div>

                    {sessions.length === 0 ? (
                        <div className="rounded-3xl border border-white/40 bg-white/70 backdrop-blur-xl px-5 py-6 text-center shadow-lg">
                            <MessageSquareText className="mx-auto text-sky-500" size={28} />
                            <p className="mt-3 text-sm font-semibold text-gray-700">No saved chats yet</p>
                            <p className="mt-1 text-sm text-gray-500">Start an analysis first, then it will appear here automatically.</p>
                            <button
                                onClick={() => navigate('/analysis')}
                                className="mt-4 inline-flex items-center gap-2 rounded-full bg-sky-500 px-4 py-2 text-sm font-semibold text-white shadow-md active:scale-95 transition"
                            >
                                <Plus size={16} />
                                New chat
                            </button>
                        </div>
                    ) : (
                        <div className="rounded-3xl border border-white/40 bg-white/70 backdrop-blur-xl px-4 py-4 shadow-lg">
                            <button
                                onClick={() => navigate('/analysis')}
                                className="inline-flex w-full text-center justify-center items-center gap-2 rounded-full bg-sky-500 px-4 py-4 text-sm font-semibold text-white shadow-md active:scale-95 transition"
                            >
                                <Plus size={16} />
                                New chat
                            </button>
                        </div>
                    )}

                    {sessions.length > 0 && (
                        sessions.map((session) => (
                            <div
                                key={session.id}
                                className="rounded-3xl border border-white/50 bg-white/90 backdrop-blur-xl p-4 shadow-lg"
                                onClick={() => navigate(`/analysis?sessionId=${encodeURIComponent(session.id)}`)}
                            >
                                <div className="flex items-start justify-between gap-4">
                                    <div className="min-w-0 flex-1">
                                        <p className="text-base font-semibold text-gray-800 truncate">{session.title || 'New analysis'}</p>
                                        <div className="mt-1 flex items-center gap-2 text-xs text-gray-500">
                                            <Clock3 size={12} />
                                            <span>{formatTimestamp(session.updatedAt)}</span>
                                        </div>
                                        <p className="mt-3 text-sm leading-relaxed text-gray-600">{buildPreview(session.messages || [])}</p>
                                    </div>
                                </div>
                            </div>
                        ))
                    )}
                </div>
            </div>
        </div>
    );
}

export default AnalysisHistory;
