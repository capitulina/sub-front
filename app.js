const API_URL = "http://localhost:8080/evento";

const campos = ["titulo", "descricao", "data", "local","email"];

const lista = document.getElementById("lista");
const formulario = document.getElementById("formulario");
const mensagem = document.getElementById("mensagem");

function mostrarMensagem(texto) {
  mensagem.textContent = texto;
}

async function listar() {
  const resposta = await fetch(API_URL);
  if (!resposta.ok) {
    mostrarMensagem("Não foi possível carregar a lista.");
    return;
  }

  const itens = await resposta.json();
  lista.innerHTML = "";

  itens.forEach((item) => {
    const linha = document.createElement("li");
    const texto = document.createElement("span");
    texto.textContent = campos.map((campo) => item[campo]).join(" | ");

    const botao = document.createElement("button");
    botao.type = "button";
    botao.textContent = "Deletar";
    botao.addEventListener("click", () => deletar(item.id));

    linha.appendChild(texto);
    linha.appendChild(botao);
    lista.appendChild(linha);
  });
}

async function criar(evento) {
  evento.preventDefault();

  const dados = {};
  campos.forEach((campo) => {
    dados[campo] = document.getElementById(campo).value;
  });

  const resposta = await fetch(API_URL, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(dados)
  });

  if (!resposta.ok) {
    mostrarMensagem("Não foi possível criar.");
    return;
  }

  formulario.reset();
  mostrarMensagem("Criado.");
  await listar();
}

async function deletar(id) {
  const resposta = await fetch(`${API_URL}?id=${id}`, {
    method: "DELETE"
  });

  if (!resposta.ok) {
    mostrarMensagem("Não foi possível deletar.");
    return;
  }

  mostrarMensagem("Deletado.");
  await listar();
}

formulario.addEventListener("submit", criar);
listar();
