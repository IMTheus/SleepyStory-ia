from pydantic import BaseModel

class StoryRequest(BaseModel):
    nome: str
    tema: str
    idade: int