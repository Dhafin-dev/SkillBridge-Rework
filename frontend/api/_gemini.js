/**
 * Shared Gemini API client & fallback helpers for SkillBridge Vercel Serverless Functions.
 * Uses native fetch (Node 18+) with zero external dependencies.
 */

const GEMINI_BASE = 'https://generativelanguage.googleapis.com/v1beta';

function setCors(res) {
  res.setHeader('Access-Control-Allow-Origin', '*');
  res.setHeader('Access-Control-Allow-Methods', 'GET, POST, OPTIONS');
  res.setHeader('Access-Control-Allow-Headers', 'Content-Type, Authorization');
}

function getApiKey() {
  const key = (process.env.GEMINI_API_KEY || process.env.GOOGLE_API_KEY || '').trim();
  if (!key || key === 'your_gemini_api_key_here') return '';
  return key;
}

function getModelCandidates() {
  const primary = (process.env.GEMINI_MODEL || 'gemini-3.8-flash').trim();
  const fallbacks = ['gemini-3.5-flash-lite'];
  return [primary, ...fallbacks.filter((m) => m !== primary)];
}

function extractTextFromInteraction(data) {
  if (!data) return '';
  if (typeof data.output_text === 'string' && data.output_text.trim()) {
    return data.output_text;
  }
  if (Array.isArray(data.steps)) {
    for (let i = data.steps.length - 1; i >= 0; i--) {
      const step = data.steps[i];
      if (step && step.type === 'model_output' && Array.isArray(step.content)) {
        const text = step.content
          .filter((c) => c && typeof c.text === 'string')
          .map((c) => c.text)
          .join('');
        if (text.trim()) return text;
      }
    }
  }
  return '';
}

function extractTextFromGenerateContent(data) {
  const parts = data?.candidates?.[0]?.content?.parts;
  if (!Array.isArray(parts)) return '';
  return parts.map((p) => p?.text || '').join('');
}

async function callGeminiPrompt(prompt, apiKey) {
  const models = getModelCandidates();
  const errors = [];

  for (const model of models) {
    // 1. Try Interactions API (recommended for Gemini 3.x)
    try {
      const res = await fetch(`${GEMINI_BASE}/interactions`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'x-goog-api-key': apiKey
        },
        body: JSON.stringify({ model, input: prompt }),
        signal: AbortSignal.timeout(15000)
      });

      if (res.ok) {
        const data = await res.json();
        const text = extractTextFromInteraction(data);
        if (text.trim()) {
          return { text, modelUsed: model, apiMode: 'interactions' };
        }
      } else {
        const errBody = await res.text();
        errors.push(`${model} [interactions ${res.status}]: ${errBody.slice(0, 200)}`);
        if (res.status === 503 || res.status === 404 || res.status === 429) {
          continue;
        }
      }
    } catch (err) {
      errors.push(`${model} [interactions]: ${err.message}`);
    }

    // 2. Fallback to generateContent endpoint
    try {
      const res = await fetch(`${GEMINI_BASE}/models/${encodeURIComponent(model)}:generateContent`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'x-goog-api-key': apiKey
        },
        body: JSON.stringify({
          contents: [{ parts: [{ text: prompt }] }],
          generationConfig: { responseMimeType: 'application/json' }
        }),
        signal: AbortSignal.timeout(15000)
      });

      if (res.ok) {
        const data = await res.json();
        const text = extractTextFromGenerateContent(data);
        if (text.trim()) {
          return { text, modelUsed: model, apiMode: 'generateContent' };
        }
      } else {
        const errBody = await res.text();
        errors.push(`${model} [generateContent ${res.status}]: ${errBody.slice(0, 200)}`);
      }
    } catch (err) {
      errors.push(`${model} [generateContent]: ${err.message}`);
    }
  }

  throw new Error(errors.join(' | ') || 'All Gemini models failed');
}

function parseJsonResponse(rawText) {
  const cleaned = String(rawText || '')
    .replace(/```json/gi, '')
    .replace(/```/g, '')
    .trim();
  const start = cleaned.indexOf('{');
  const end = cleaned.lastIndexOf('}');
  const jsonSlice = start !== -1 && end > start ? cleaned.slice(start, end + 1) : cleaned;
  return JSON.parse(jsonSlice);
}

function extractSkillOverlap(student, project) {
  const studentSkills = (student.skills || []).map((s) => String(s).trim()).filter(Boolean);
  const projectTags = (project.tags || project.required_skills || []).map((t) => String(t).trim()).filter(Boolean);

  const matched = [];
  const missing = [];
  for (const pt of projectTags) {
    const ptLow = pt.toLowerCase();
    if (studentSkills.some((ss) => ss.toLowerCase().includes(ptLow) || ptLow.includes(ss.toLowerCase()))) {
      matched.push(pt);
    } else {
      missing.push(pt);
    }
  }
  return { matched, missing };
}

function buildMatchPrompt(student, project) {
  const skillsStr = (student.skills || []).length ? student.skills.join(', ') : 'General Web Development';
  const tagsList = project.tags?.length ? project.tags : (project.required_skills || []);
  const tagsStr = tagsList.length ? tagsList.join(', ') : 'General Tech Project';
  const institution = student.institution || student.university || 'Perguruan Tinggi';
  const overview = project.overview || project.description || '';

  return `Anda adalah SkillBridge AI Talent Matching Engine untuk platform kolaborasi mahasiswa dan UMKM di Indonesia.
Evaluasi tingkat kesesuaian dan kecocokan antara profil kandidat mahasiswa berikut dengan kebutuhan proyek industri UMKM.

PROFIL KANDIDAT MAHASISWA:
- Nama: ${student.name || 'Kandidat Mahasiswa'}
- Institusi: ${institution}
- Keahlian Teknis: ${skillsStr}
- Skor Portofolio: ${student.portfolioScore ?? 85} / 100
- Proyek Selesai: ${student.projectsCompleted ?? 0}

RINCIAN PROYEK UMKM:
- Judul Proyek: ${project.title || 'Proyek Industri UMKM'}
- Nama Perusahaan UMKM: ${project.companyName || 'Mitra UMKM'}
- Kategori Proyek: ${project.category || 'Teknologi & Digital'}
- Tag Keahlian yang Dibutuhkan: ${tagsStr}
- Gambaran Umum: ${overview}

Berikan penilaian objektif dalam format JSON murni TANPA markdown formatting (tanpa \`\`\`json):
{
  "matchPercent": integer antara 60 sampai 99,
  "rationale": "2 sampai 3 kalimat jelas dalam bahasa Indonesia yang menjelaskan mengapa kandidat ini cocok untuk proyek UMKM ini berdasarkan keahlian dan portofolionya",
  "recommendedNextSteps": [
    "Langkah rekomendasi 1 konkret untuk pemilik UMKM (misal: jadwalkan wawancara singkat 15 menit via chat)",
    "Langkah rekomendasi 2 (misal: periksa studi kasus portofolio terkait)",
    "Langkah rekomendasi 3 (misal: diskusikan ketersediaan jadwal)"
  ]
}`;
}

function buildBriefPrompt(req) {
  return `Anda adalah Konsultan Proyek dan Product Manager berpengalaman untuk SkillBridge, platform kolaborasi industri UMKM dan talenta mahasiswa di Indonesia.
Tugas Anda adalah mengubah masukan kebutuhan UMKM menjadi Project Brief yang terstruktur, profesional, dan siap dikerjakan oleh mahasiswa berprestasi.

INFORMASI DARI UMKM:
- Nama Bisnis: ${req.business_name}
- Sektor Industri: ${req.industry || 'Kuliner & Retail'}
- Sasaran / Target Proyek: ${req.goal}
- Masalah yang Dihadapi: ${req.problem_statement}
- Ekspektasi Anggaran / Uang Saku: ${req.budget_range || 'Sesuai rekomendasi'}

Buatlah Project Brief dalam format JSON murni TANPA markdown formatting (tanpa \`\`\`json):
{
  "title": "Judul proyek yang spesifik, profesional, dan menarik (maksimal 8 kata)",
  "category": "Pilih salah satu: Web Development | UI/UX Design | Digital Marketing | Branding & Creative | Data & Analytics",
  "description": "3-4 kalimat deskripsi lengkap yang merangkum latar belakang, ruang lingkup pengerjaan, dan dampak bisnis bagi UMKM",
  "required_skills": ["Keahlian 1", "Keahlian 2", "Keahlian 3", "Keahlian 4"],
  "deliverables": [
    "Luaran konkret 1 (misal: Riset & Wireframe UI)",
    "Luaran konkret 2 (misal: Implementasi Prototipe Responsif)",
    "Luaran konkret 3 (misal: Dokumentasi Penggunaan & Penyerahan Aset)"
  ],
  "timeline_weeks": integer antara 2 sampai 6,
  "estimated_stipend": integer angka bulat dalam Rupiah (antara 1500000 sampai 3500000)
}`;
}

function heuristicMatchFallback(student, project, reason = '') {
  const { matched, missing } = extractSkillOverlap(student, project);
  const totalReq = matched.length + missing.length;
  const ratio = totalReq > 0 ? matched.length / totalReq : 0.75;
  const score = Math.min(Math.max(Math.round(60 + ratio * 35), 55), 98);
  const inst = student.institution || student.university || 'Perguruan Tinggi';
  const matchedStr = matched.slice(0, 3).join(', ') || 'kemampuan teknis dasar';
  const rationale = `Kandidat ${student.name || 'Mahasiswa'} dari ${inst} menunjukkan keselarasan yang baik terutama pada keahlian ${matchedStr}. Dengan latar belakang keahlian dan dedikasi portofolio yang relevan, kandidat memiliki kapasitas yang siap menyelesaikan brief ini.`;
  const rec = score >= 75 ? 'Sangat Direkomendasikan' : (score >= 55 ? 'Direkomendasikan' : 'Perlu Penyesuaian');

  return {
    matchPercent: score,
    match_score: score,
    rationale,
    reasoning: rationale,
    matched_skills: matched,
    missing_skills: missing,
    recommendation: rec,
    recommendedNextSteps: [
      'Jadwalkan wawancara singkat 15 menit melalui In-App Chat SkillBridge untuk menyelaraskan ekspektasi.',
      'Tinjau contoh karya relevan pada portofolio kandidat mahasiswa.',
      'Konfirmasi kesiapan waktu mahasiswa terhadap target durasi proyek UMKM.'
    ],
    modelUsed: `${getModelCandidates()[0]} (fallback)`,
    isFallback: true,
    fallbackReason: reason || undefined
  };
}

function heuristicBriefFallback(req, reason = '') {
  const corpus = `${req.goal || ''} ${req.problem_statement || ''} ${req.industry || ''}`.toLowerCase();
  let category = 'Web Development';
  let title = `Pengembangan Platform Web Katalog & Pemesanan ${req.business_name}`;
  let skills = ['HTML/CSS', 'JavaScript', 'Responsive Design', 'API Integration'];
  let deliverables = [
    'Struktur sitemap dan arsitektur halaman web responsif',
    'Implementasi frontend katalog produk dan integrasi pemesanan',
    'Panduan serah terima kode dan deploy ke hosting'
  ];
  let stipend = 2800000;

  if (['ui', 'ux', 'desain tampilan', 'figma', 'wireframe', 'redesain'].some((k) => corpus.includes(k))) {
    category = 'UI/UX Design';
    title = `Redesain Pengalaman Pengguna (UI/UX) untuk ${req.business_name}`;
    skills = ['Figma', 'UI/UX Design', 'Wireframing', 'User Research'];
    deliverables = [
      'Laporan riset kebutuhan pengguna & analisis kompetitor',
      'Wireframe antarmuka (low-fidelity & high-fidelity) di Figma',
      'Prototipe interaktif & design system komponen'
    ];
    stipend = 2200000;
  } else if (['data', 'analisis', 'penjualan', 'laporan', 'excel', 'dashboard'].some((k) => corpus.includes(k))) {
    category = 'Data & Analytics';
    title = `Pengembangan Dashboard Analisis Penjualan & Pelanggan ${req.business_name}`;
    skills = ['Python', 'SQL', 'Data Visualization', 'Spreadsheet Analytics'];
    deliverables = [
      'Pembersihan dan standardisasi dataset transaksi historis',
      'Dashboard analitik penjualan interaktif',
      'Panduan interpretasi tren data untuk strategi bisnis'
    ];
    stipend = 2500000;
  } else if (['brand', 'logo', 'kemasan', 'identitas', 'packaging', 'feed'].some((k) => corpus.includes(k))) {
    category = 'Branding & Creative';
    title = `Penyusunan Brand Identity & Visual Assets untuk ${req.business_name}`;
    skills = ['Graphic Design', 'Brand Guidelines', 'Adobe Illustrator', 'Copywriting'];
    deliverables = [
      'Buku panduan identitas visual (Brand Guidelines)',
      'Paket aset grafis kemasan dan materi promosi digital',
      'Template konten media sosial siap pakai'
    ];
    stipend = 2000000;
  } else if (['marketing', 'iklan', 'seo', 'konten', 'promosi', 'sosmed'].some((k) => corpus.includes(k))) {
    category = 'Digital Marketing';
    title = `Strategi Digital Marketing & Kampanye Pertumbuhan ${req.business_name}`;
    skills = ['Digital Marketing', 'SEO/SEM', 'Content Strategy', 'Social Media Analytics'];
    deliverables = [
      'Rencana kalender konten 30 hari dan pilar konten',
      'Setup kampanye iklan digital dan optimasi SEO lokal',
      'Laporan evaluasi performa konversi kampanye'
    ];
    stipend = 2000000;
  }

  return {
    title,
    category,
    description: `Proyek kolaborasi untuk ${req.business_name} di sektor ${req.industry || 'UMKM'} yang berfokus pada ${String(req.goal || '').trim().replace(/\.$/, '')}. Inisiatif ini dirancang untuk mengatasi tantangan operasional: ${String(req.problem_statement || '').trim().replace(/\.$/, '')}, guna menghadirkan solusi digital yang terukur dan berdampak nyata bagi pertumbuhan bisnis.`,
    required_skills: skills,
    deliverables,
    timeline_weeks: 4,
    estimated_stipend: stipend,
    modelUsed: `${getModelCandidates()[0]} (fallback)`,
    isFallback: true,
    fallbackReason: reason || undefined
  };
}

module.exports = {
  setCors,
  getApiKey,
  getModelCandidates,
  callGeminiPrompt,
  parseJsonResponse,
  extractSkillOverlap,
  buildMatchPrompt,
  buildBriefPrompt,
  heuristicMatchFallback,
  heuristicBriefFallback
};
