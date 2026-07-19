const ANALYSIS_SESSIONS_KEY = 'pichat-analysis-sessions';
const ANALYSIS_ACTIVE_SESSION_KEY = 'pichat-analysis-active-session';

function createSessionId() {
    return globalThis.crypto?.randomUUID?.() ?? `session-${Date.now()}-${Math.random().toString(16).slice(2)}`;
}

export function loadAnalysisSessions() {
    try {
        const raw = localStorage.getItem(ANALYSIS_SESSIONS_KEY);
        const parsed = raw ? JSON.parse(raw) : [];
        return Array.isArray(parsed) ? parsed : [];
    } catch {
        return [];
    }
}

export function saveAnalysisSessions(sessions) {
    localStorage.setItem(ANALYSIS_SESSIONS_KEY, JSON.stringify(sessions));
}

export function getActiveAnalysisSessionId() {
    return localStorage.getItem(ANALYSIS_ACTIVE_SESSION_KEY);
}

export function setActiveAnalysisSessionId(sessionId) {
    localStorage.setItem(ANALYSIS_ACTIVE_SESSION_KEY, sessionId);
}

export function createAnalysisSession(messages = []) {
    return {
        id: createSessionId(),
        title: 'New analysis',
        updatedAt: new Date().toISOString(),
        messages
    };
}

export function deriveAnalysisTitle(messages) {
    const firstUserMessage = messages.find((message) => message.role === 'user');
    if (!firstUserMessage) {
        return 'New analysis';
    }

    if (firstUserMessage.text?.trim()) {
        const cleanText = firstUserMessage.text.trim().replace(/\s+/g, ' ');
        return cleanText.length > 42 ? `${cleanText.slice(0, 39)}...` : cleanText;
    }

    if (firstUserMessage.image) {
        return 'Image scan';
    }

    return 'New analysis';
}

export function getSessionById(sessions, sessionId) {
    return sessions.find((session) => session.id === sessionId) || null;
}
