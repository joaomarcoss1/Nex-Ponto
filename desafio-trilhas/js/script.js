/* =========================================================
   Desafio 2 - Formulário com validação
   Campos validados: Nome completo, CPF, E-mail e Telefone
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
   - a mensagem de erro, quando algo está errado
   - "" (vazio), quando o valor está correto
   --------------------------------------------------------- */
const regras = {
  nome(valor) {
    const nome = valor.trim();

    if (nome === "") return "Preencha o seu nome completo";
    if (!/^[A-Za-zÀ-ÖØ-öø-ÿ' ]+$/.test(nome)) {
      return "O nome deve conter apenas letras";
    }
    if (nome.split(/\s+/).length < 2) {
      return "Insira seu nome e sobrenome";
    }
    return "";
  },

  cpf(valor) {
    const numeros = somenteNumeros(valor);

    if (numeros === "") return "Preencha o seu CPF";
    if (numeros.length !== 11) return "O CPF deve ter 11 números";
    if (!cpfEhValido(numeros)) return "Insira um CPF válido";
    return "";
  },

  email(valor) {
    const email = valor.trim();

    if (email === "") return "Preencha o seu e-mail";
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(email)) {
      return "Insira um e-mail válido";
    }
    return "";
  },

  telefone(valor) {
    const numeros = somenteNumeros(valor);

    if (numeros === "") return "Preencha o seu telefone";
    // DDD + 8 dígitos (fixo) ou DDD + 9 dígitos começando com 9 (celular)
    const fixo = numeros.length === 10;
    const celular = numeros.length === 11 && numeros[2] === "9";
    if (!fixo && !celular) return "Insira um número de telefone válido";
    return "";
  },
};

/* ---------------------------------------------------------
   Mostrar / esconder erros
   --------------------------------------------------------- */
function mostrarErro(campo, mensagem) {
  campo.closest(".campo").classList.add("campo--invalido");
  campo.setAttribute("aria-invalid", "true");
  document.getElementById(`erro-${campo.id}`).textContent = mensagem;
}

function limparErro(campo) {
  campo.closest(".campo").classList.remove("campo--invalido");
  campo.removeAttribute("aria-invalid");
  document.getElementById(`erro-${campo.id}`).textContent = "";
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
   Máscaras: formatam o valor enquanto a pessoa digita
   --------------------------------------------------------- */
const mascaras = {
  // 000.000.000-00
  cpf(valor) {
    return somenteNumeros(valor)
      .slice(0, 11)
      .replace(/(\d{3})(\d)/, "$1.$2")
      .replace(/(\d{3})(\d)/, "$1.$2")
      .replace(/(\d{3})(\d{1,2})$/, "$1-$2");
  },

  // (00) 0000-0000 ou (00) 00000-0000
  telefone(valor) {
    const numeros = somenteNumeros(valor).slice(0, 11);

    if (numeros.length === 0) return "";
    if (numeros.length <= 2) return `(${numeros}`;
    if (numeros.length <= 6) return `(${numeros.slice(0, 2)}) ${numeros.slice(2)}`;
    if (numeros.length <= 10) {
      return `(${numeros.slice(0, 2)}) ${numeros.slice(2, 6)}-${numeros.slice(6)}`;
    }
    return `(${numeros.slice(0, 2)}) ${numeros.slice(2, 7)}-${numeros.slice(7)}`;
  },
};

/* ---------------------------------------------------------
   Eventos dos campos validados
   - ao digitar: aplica a máscara e, se o campo já estava com
     erro, valida de novo para o erro sumir assim que for corrigido
   - ao sair do campo (blur): valida
   --------------------------------------------------------- */
const camposValidados = Object.keys(regras).map((id) => document.getElementById(id));

camposValidados.forEach((campo) => {
  campo.addEventListener("input", () => {
    if (mascaras[campo.id]) {
      campo.value = mascaras[campo.id](campo.value);
    }
    if (campo.getAttribute("aria-invalid") === "true") {
      validarCampo(campo);
    }
    mensagemFormulario.hidden = true;
  });

  campo.addEventListener("blur", () => {
    // não acusa erro se a pessoa só passou pelo campo sem digitar nada
    if (campo.value.trim() !== "") {
      validarCampo(campo);
    }
  });
});

/* ---------------------------------------------------------
   Envio do formulário ("Fazer inscrição")
   --------------------------------------------------------- */
function mostrarMensagem(texto, tipo) {
  mensagemFormulario.textContent = texto;
  mensagemFormulario.className = `mensagem mensagem--${tipo}`;
  mensagemFormulario.hidden = false;
}

formulario.addEventListener("submit", (evento) => {
  evento.preventDefault();

  // valida todos os campos (sem parar no primeiro) para mostrar todos os erros de uma vez
  const resultados = camposValidados.map(validarCampo);
  const totalErros = resultados.filter((valido) => !valido).length;

  if (totalErros > 0) {
    // leva a pessoa até o primeiro campo com erro
    camposValidados[resultados.indexOf(false)].focus();
    mostrarMensagem(
      totalErros === 1
        ? "Corrija o campo destacado em vermelho para continuar."
        : `Corrija os ${totalErros} campos destacados em vermelho para continuar.`,
      "erro"
    );
    return;
  }

  mostrarMensagem("Tudo certo! Seus dados foram preenchidos corretamente.", "sucesso");
});

/* ---------------------------------------------------------
   Data de nascimento: fica cinza enquanto está vazia,
   igual ao texto de exemplo dos outros campos
   --------------------------------------------------------- */
const campoNascimento = document.getElementById("nascimento");

function atualizarCorDaData() {
  campoNascimento.classList.toggle("campo__entrada--vazio", campoNascimento.value === "");
}

campoNascimento.addEventListener("input", atualizarCorDaData);

/* ---------------------------------------------------------
   "Cancelar": limpa os campos, os erros e a mensagem
   --------------------------------------------------------- */
formulario.addEventListener("reset", () => {
  camposValidados.forEach(limparErro);
  mensagemFormulario.hidden = true;
  // o reset só apaga os valores depois deste evento, por isso o setTimeout
  setTimeout(atualizarCorDaData);
});
