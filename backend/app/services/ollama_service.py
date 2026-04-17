import requests

def gerar_historia(data):
    prompt = f"""
Você é um contador de histórias para crianças.

Crie uma história de dormir com:

- Início envolvente
- Meio com pequena aventura leve
- Final calmo e relaxante

Inclua:
- Emoções
- Descrições visuais suaves
- Mensagem positiva


Nome: {data.nome}
Tema: {data.tema}
Idade: {data.idade}

História:
"""

    response = requests.post(
        "http://localhost:11434/api/generate",
        json={
            "model": "llama3:8b",
            "prompt": prompt,
            "stream": False
        }
    )

    try:
        response = requests.post(...)
        response.raise_for_status()
        return response.json()["response"]
    except Exception as e:
        return "Erro ao gerar história. Tente novamente."