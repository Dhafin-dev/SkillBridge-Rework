const {
  setCors,
  getApiKey,
  callGeminiPrompt,
  parseJsonResponse,
  extractSkillOverlap,
  buildMatchPrompt,
  heuristicMatchFallback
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
  const student = body.studentProfile || body.student_profile || {};
  const project = body.projectDetails || body.project || {};

  if (!student.institution && student.university) {
    student.institution = student.university;
  }
  if (!project.tags && project.required_skills) {
    project.tags = project.required_skills;
  }
  if (!project.overview && project.description) {
    project.overview = project.description;
  }

  const apiKey = getApiKey();
  if (!apiKey) {
    return res.status(200).json(heuristicMatchFallback(student, project, 'GEMINI_API_KEY not configured'));
  }

  try {
    const prompt = buildMatchPrompt(student, project);
    const { text, modelUsed } = await callGeminiPrompt(prompt, apiKey);
    const data = parseJsonResponse(text);
    const { matched, missing } = extractSkillOverlap(student, project);

    const score = Math.min(Math.max(parseInt(data.matchPercent ?? 85, 10) || 85, 30), 99);
    const rationale = String(
      data.rationale || 'Kandidat memiliki kompetensi yang selaras dengan sasaran proyek UMKM.'
    );
    const nextSteps = Array.isArray(data.recommendedNextSteps) && data.recommendedNextSteps.length
      ? data.recommendedNextSteps.map(String)
      : [
          'Jadwalkan alignment call melalui chat.',
          'Tinjau portofolio mahasiswa.',
          'Konfirmasi timeline penyelesaian.'
        ];
    const rec = score >= 75 ? 'Sangat Direkomendasikan' : (score >= 55 ? 'Direkomendasikan' : 'Perlu Penyesuaian');

    return res.status(200).json({
      matchPercent: score,
      match_score: score,
      rationale,
      reasoning: rationale,
      matched_skills: matched,
      missing_skills: missing,
      recommendation: rec,
      recommendedNextSteps: nextSteps,
      modelUsed,
      isFallback: false
    });
  } catch (err) {
    console.warn('Gemini ai-match failed, returning heuristic fallback:', err.message);
    return res.status(200).json(heuristicMatchFallback(student, project, err.message));
  }
};
