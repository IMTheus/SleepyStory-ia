# SleepyStory AI

Aplicação web que gera histórias de dormir personalizadas utilizando **IA local** com Ollama (Llama 3).

O projeto foi desenvolvido com foco em aprendizado prático de integração com modelos de linguagem (LLMs), arquitetura backend e experiência do usuário.

---

##  Funcionalidades

- Geração de histórias personalizadas (nome, tema, idade)
- Uso de IA local (sem depender de APIs externas)
- Interface moderna e minimalista
- Feedback de status (IA "pensando")
- Animação de escrita (efeito máquina de escrever)

---

##  Tecnologias utilizadas

### Backend
- Python
- FastAPI
- Requests
- Pydantic

### Frontend
- HTML
- CSS 
- JavaScript 

### IA
- Ollama
- Modelo: `llama3:8b`

---

## 📁 Estrutura do projeto


sleepyStory
│
├── backend/
│ └── app/
│ ├── main.py # Ponto de entrada da aplicação (FastAPI)
│ │
│ ├── routes/
│ │ └── story.py # Endpoint /story
│ │
│ ├── services/
│ │ └── ollama_service.py # Integração com o Ollama (IA)
│ │
│ └── models/
│ └── story_model.py # Schema de validação (Pydantic)
│
├── frontend/
│ ├── index.html # Interface do usuário
│ ├── style.css # Estilização (UI moderna)
│ └── script.js # Lógica do frontend
│
├── README.md
└── .gitignore



---

##  Como rodar o projeto

###  1. Instalar o Ollama

Baixe e instale o Ollama:

👉 https://ollama.com

---

###  2. Baixar o modelo

No terminal:

```bash
ollama pull llama3:8b

---

### 3. Rodar o backend

cd backend
uvicorn app.main:app --reload

### 4. Rodar o frontend

frontend/index.html