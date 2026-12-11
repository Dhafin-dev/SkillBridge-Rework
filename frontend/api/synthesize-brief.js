const {
  setCors,
  getApiKey,
  callGeminiPrompt,
  parseJsonResponse,
  buildBriefPrompt,
  heuristicBriefFallback
} = require('./_gemini');

module.exports = async function handler(req, res) {
  setCors(res);
  if (req.method === 'OPTIONS') {
    return res.status(200).end();
  }
  if (req.method !== 'POST') {
    return res.status(405).json({ detail: 'Method not allowed' });
  }

  const body = typeof req.body === 'string' ? JSON.parse(req.body || '{}') : (req.body || {});
  const payload = {
    business_name: body.business_name || 'Mitra UMKM',
    industry: body.industry || 'Kuliner & Retail',
    goal: body.goal || 'Transformasi Digital',
    problem_statement: body.problem_statement || 'Optimalisasi operasional',
    budget_range: body.budget_range || 'Rp 2.000.000 - Rp 3.000.000'
  };

  const apiKey = getApiKey();
  if (!apiKey) {
    return res.status(200).json(heuristicBriefFallback(payload, 'GEMINI_API_KEY not configured'));
  }

  try {
    const prompt = buildBriefPrompt(payload);
    const { text, modelUsed } = await callGeminiPrompt(prompt, apiKey);
    const data = parseJsonResponse(text);

    return res.status(200).json({
      title: String(data.title || `Proyek Transformasi Digital ${payload.business_name}`),
      category: String(data.category || 'Web Development'),
      description: String(data.description || `Pengembangan solusi digital untuk ${payload.business_name}.`),
      required_skills: Array.isArray(data.required_skills)
        ? data.required_skills.map(String)
        : ['Web Development', 'UI/UX', 'Problem Solving'],
      deliverables: Array.isArray(data.deliverables)
        ? data.deliverables.map(String)
        : ['Deliverable Utama', 'Dokumentasi Final'],
      timeline_weeks: parseInt(data.timeline_weeks ?? 4, 10) || 4,
      estimated_stipend: parseInt(data.estimated_stipend ?? 2500000, 10) || 2500000,
      modelUsed,
      isFallback: false
    });
  } catch (err) {
    console.warn('Gemini synthesize-brief failed, returning heuristic fallback:', err.message);
    return res.status(200).json(heuristicBriefFallback(payload, err.message));
  }
};
