// Cloudflare Pages Function: POST /api/analyze (used only if deployed with Pages)
import { handleAnalyze } from '../../server/analyze.js';

export const onRequestPost = ({ request, env }) => handleAnalyze(request, env);
