const {
  setCors,
  getApiKey,
  getModelCandidates,
  callGeminiPrompt
} = require('./_gemini');

module.exports = async function handler(req, res) {
  setCors(res);
  if (req.method === 'OPTIONS') {
    return res.status(200).end();
  }

  const apiKey = getApiKey();
  const models = getModelCandidates();
  const probe = req.query && (req.query.probe === 'true' || req.query.probe === '1');

  const payload = {
    status: 'ok',
    service: 'SkillBridge AI Engine (Vercel Serverless)',
    model: models[0],
    fallbackModel: models[1] || null,
    gemini_configured: Boolean(apiKey)
  };

  if (probe) {
    if (!apiKey) {
      payload.probe = { ok: false, error: 'GEMINI_API_KEY is not configured' };
    } else {
      try {
        const result = await callGeminiPrompt('Reply with OK only.', apiKey);
        payload.probe = {
          ok: true,
          modelUsed: result.modelUsed,
          apiMode: result.apiMode,
          sample: result.text.trim().slice(0, 50)
        };
      } catch (err) {
        payload.probe = { ok: false, error: err.message };
      }
    }
  }

  return res.status(200).json(payload);
};
