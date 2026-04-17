const mensagensStatus = [
  "Pensando na melhor história",
  "Criando uma aventura mágica",
  "Imaginando personagens incríveis",
  "Montando um final feliz",
  "Escrevendo com carinho"
];

function animarStatus(elemento) {
  let i = 0;

  return setInterval(() => {
    elemento.innerText = mensagensStatus[i % mensagensStatus.length];
    elemento.classList.add("typing-dots");
    i++;
  }, 4000);
}

async function escreverTexto(texto, elemento) {
  if (!texto) return;

  elemento.innerText = "";

  for (let i = 0; i < texto.length; i++) {
    elemento.innerText += texto[i];

    await new Promise(resolve =>
      setTimeout(resolve, Math.random() * 25 + 10)
    );
  }
}

async function gerar() {
  const btn = document.getElementById("btn");
  const resultado = document.getElementById("resultado");
  const status = document.getElementById("status");

  const nome = document.getElementById("nome").value.trim();
  const tema = document.getElementById("tema").value.trim();
  const idade = document.getElementById("idade").value;

  if (!nome || !tema || !idade) {
    status.innerText = "Preencha todos os campos";
    return;
  }

  btn.disabled = true;
  btn.innerText = "Criando...";
  resultado.innerText = "";
  status.innerText = "Iniciando magia";

 
  const interval = animarStatus(status);

  try {
    const res = await fetch("http://localhost:8000/story", {
      method: "POST",
      headers: {
        "Content-Type": "application/json"
      },
      body: JSON.stringify({ nome, tema, idade })
    });

    if (!res.ok) {
      throw new Error("Erro na API");
    }

    const data = await res.json();

    clearInterval(interval);
    status.classList.remove("typing-dots");
    status.innerText = "História pronta";

    await escreverTexto(data.historia, resultado);

  } catch (error) {
    clearInterval(interval);
    status.classList.remove("typing-dots");
    status.innerText = "Erro ao gerar história";

    console.error("Erro detalhado:", error);
  }

  btn.disabled = false;
  btn.innerText = "Criar História";
}

document.getElementById("btn").addEventListener("click", gerar);