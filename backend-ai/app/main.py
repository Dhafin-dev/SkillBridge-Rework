import logging
from fastapi import FastAPI, HTTPException
from fastapi.middleware.cors import CORSMiddleware
from .config import settings
from .schemas import (
    AIMatchRequest,
    AIMatchResponse,
    HealthResponse,
    StudentProfilePayload,
    ProjectDetailsPayload,
    AIBriefSynthesizeRequest,
    AIBriefSynthesizeResponse
)
from .gemini_service import evaluate_match, synthesize_project_brief, call_gemini_prompt

logging.basicConfig(level=logging.INFO)
logger = logging.getLogger("skillbridge.main")

app = FastAPI(
    title="SkillBridge AI Talent Matchmaking Engine",
    description="Microservice evaluasi kecocokan talenta mahasiswa & proyek UMKM bertenaga Google Gemini 3.8 Flash",
    version="2.0.0"
)

# Konfigurasi CORS Middleware
app.add_middleware(
    CORSMiddleware,
    allow_origins=settings.cors_origins,
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

@app.get("/", tags=["Root"])
def root():
    return {
        "service": "SkillBridge AI Talent Matchmaking Microservice",
        "version": "2.0.0",
        "model": settings.gemini_model,
        "docs": "/docs"
    }

@app.get("/health", response_model=HealthResponse, tags=["Health"])
@app.get("/api/health", response_model=HealthResponse, tags=["Health"])
def health_check(probe: bool = False):
    configured = bool(settings.gemini_api_key and settings.gemini_api_key != "your_gemini_api_key_here")
    probe_result = None
    if probe:
        if not configured:
            probe_result = {"ok": False, "error": "GEMINI_API_KEY not configured"}
        else:
            try:
                text, model_used, api_mode = call_gemini_prompt('Reply with JSON: {"ok": true}')
                probe_result = {"ok": True, "modelUsed": model_used, "apiMode": api_mode, "sample": text.strip()[:60]}
            except Exception as exc:
                probe_result = {"ok": False, "error": str(exc)}

    return HealthResponse(
        status="ok",
        service="SkillBridge AI Engine",
        model=settings.gemini_model,
        fallbackModel=settings.gemini_fallback_model,
        gemini_configured=configured,
        probe=probe_result
    )

@app.post("/api/ai-match", response_model=AIMatchResponse, tags=["AI Matchmaking"])
async def match_candidate(payload: AIMatchRequest):
    try:
        student = payload.studentProfile or payload.student_profile or StudentProfilePayload()
        project = payload.projectDetails or payload.project or ProjectDetailsPayload()

        # Normalisasi properti alternatif
        if not student.institution and student.university:
            student.institution = student.university
        if not project.tags and project.required_skills:
            project.tags = project.required_skills
        if not project.overview and project.description:
            project.overview = project.description
        
        result = await evaluate_match(student, project)
        return result
    except Exception as exc:
        logger.error(f"Error saat memproses matchmaking: {exc}")
        raise HTTPException(status_code=500, detail=f"Gagal memproses evaluasi AI: {str(exc)}")

@app.post("/api/synthesize-brief", response_model=AIBriefSynthesizeResponse, tags=["AI Brief Synthesizer"])
async def synthesize_brief(payload: AIBriefSynthesizeRequest):
    try:
        result = await synthesize_project_brief(payload)
        return result
    except Exception as exc:
        logger.error(f"Error saat menyusun brief AI: {exc}")
        raise HTTPException(status_code=500, detail=f"Gagal menyusun project brief AI: {str(exc)}")

if __name__ == "__main__":
    import uvicorn
    uvicorn.run("app.main:app", host=settings.host, port=settings.port, reload=True)
