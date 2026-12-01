/* =========================================================
   Desafio 2 - Formulário com validação
   Campos validados: Nome completo, E-mail, CPF e Telefone
   ========================================================= */

const formulario = document.getElementById("form-inscricao");
const mensagemFormulario = document.getElementById("mensagem-formulario");

/* ---------------------------------------------------------
   Funções auxiliares
   --------------------------------------------------------- */

// Deixa só os números de um texto. Ex.: "123.456-78" -> "12345678"
function somenteNumeros(texto) {
  return texto.replace(/\D/g, "");
}

// Confere os dois dígitos verificadores do CPF
function cpfEhValido(cpf) {
  const numeros = somenteNumeros(cpf);

  if (numeros.length !== 11) return false;

  // CPFs com todos os dígitos iguais (111.111.111-11) passam na conta, mas não existem
  if (/^(\d)\1{10}$/.test(numeros)) return false;

  for (let posicao = 9; posicao <= 10; posicao++) {
    let soma = 0;
    for (let i = 0; i < posicao; i++) {
      soma += Number(numeros[i]) * (posicao + 1 - i);
    }
    const resto = (soma * 10) % 11;
    const digito = resto === 10 ? 0 : resto;
    if (digito !== Number(numeros[posicao])) return false;
  }

  return true;
}

/* ---------------------------------------------------------
   Regras de cada campo
   Cada regra recebe o valor digitado e devolve:
   - uma mensagem de erro (texto), quando algo está errado
   - "" (vazio), quando o valor está correto
   --------------------------------------------------------- */
const regras = {
  nome(valor) {
    const nome = valor.trim();

    if (nome === "") return "Informe seu nome completo.";
    if (!/^[A-Za-zÀ-ÖØ-öø-ÿ' ]+$/.test(nome)) {
      return "O nome deve conter apenas letras.";
    }
    if (nome.split(/\s+/).length < 2) {
      return "Informe nome e sobrenome.";
    }
    if (nome.length < 5) return "O nome deve ter pelo menos 5 letras.";
    return "";
  },

  email(valor) {
    const email = valor.trim();

    if (email === "") return "Informe seu e-mail.";
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(email)) {
      return "Digite um e-mail válido, por exemplo: nome@exemplo.com.";
    }
    return "";
  },

  cpf(valor) {
    const numeros = somenteNumeros(valor);

    if (numeros === "") return "Informe seu CPF.";
    if (numeros.length !== 11) return "O CPF deve ter 11 números.";
    if (!cpfEhValido(numeros)) return "CPF inválido. Confira os números digitados.";
    return "";
  },

  telefone(valor) {
    const numeros = somenteNumeros(valor);

    if (numeros === "") return "Informe seu telefone.";
    if (numeros.length < 10 || numeros.length > 11) {
      return "Digite o telefone com DDD, por exemplo: (98) 91234-5678.";
    }
    if (numeros.length === 11 && numeros[2] !== "9") {
      return "Número de celular inválido: depois do DDD ele deve começar com 9.";
    }
    return "";
  },
};

/* ---------------------------------------------------------
   Mostrar / esconder erros
   --------------------------------------------------------- */
function mostrarErro(campo, mensagem) {
  const container = campo.closest(".campo");
  const textoErro = document.getElementById(`erro-${campo.id}`);

  container.classList.add("campo--invalido");
  container.classList.remove("campo--valido");
  campo.setAttribute("aria-invalid", "true");
  textoErro.textContent = mensagem;
}

function limparErro(campo) {
  const container = campo.closest(".campo");
  const textoErro = document.getElementById(`erro-${campo.id}`);

  container.classList.remove("campo--invalido");
  container.classList.add("campo--valido");
  campo.removeAttribute("aria-invalid");
  textoErro.textContent = "";
}

// Valida um campo e devolve true (válido) ou false (inválido)
function validarCampo(campo) {
  const mensagem = regras[campo.id](campo.value);

  if (mensagem) {
    mostrarErro(campo, mensagem);
    return false;
  }

  limparErro(campo);
  return true;
}

/* ---------------------------------------------------------
   Eventos dos campos validados
   - ao sair do campo (blur): valida
   - ao digitar (input): se já tinha erro, revalida para o erro
     sumir assim que a pessoa corrigir
   --------------------------------------------------------- */
const camposValidados = Object.keys(regras).map((id) => document.getElementById(id));

camposValidados.forEach((campo) => {
  campo.addEventListener("blur", () => {
    // não acusa erro se a pessoa só passou pelo campo sem digitar nada
    if (campo.value.trim() !== "" || campo.closest(".campo--invalido")) {
      validarCampo(campo);
    }
  });

  campo.addEventListener("input", () => {
    if (campo.closest(".campo--invalido")) {
      validarCampo(campo);
    }
  });
});

/* ---------------------------------------------------------
   Envio do formulário
   --------------------------------------------------------- */
function mostrarMensagem(texto, tipo) {
  mensagemFormulario.textContent = texto;
  mensagemFormulario.className = `mensagem mensagem--${tipo}`;
  mensagemFormulario.hidden = false;
}

formulario.addEventListener("submit", (evento) => {
  evento.preventDefault();

  // valida todos (sem parar no primeiro) para mostrar todos os erros de uma vez
  const resultados = camposValidados.map(validarCampo);
  const primeiroInvalido = camposValidados[resultados.indexOf(false)];

  if (primeiroInvalido) {
    const total = resultados.filter((valido) => !valido).length;
    mostrarMensagem(
      total === 1
        ? "Há 1 campo com erro. Corrija-o para continuar."
        : `Há ${total} campos com erro. Corrija-os para continuar.`,
      "erro"
    );
    primeiroInvalido.focus();
    return;
  }

  mostrarMensagem("Tudo certo! Os dados foram preenchidos corretamente.", "sucesso");
});

// Botão "Cancelar": limpa os campos, os erros e a mensagem
formulario.addEventListener("reset", () => {
  camposValidados.forEach((campo) => {
    const container = campo.closest(".campo");
    container.classList.remove("campo--invalido", "campo--valido");
    campo.removeAttribute("aria-invalid");
    document.getElementById(`erro-${campo.id}`).textContent = "";
  });

  mensagemFormulario.hidden = true;
});
