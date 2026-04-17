from fastapi import APIRouter
from app.services.ollama_service import gerar_historia
from app.models.story_model import StoryRequest


router = APIRouter()


@router.post("/story")
def criar_historia(data: StoryRequest):
    historia = gerar_historia(data)
    return {"historia": historia}