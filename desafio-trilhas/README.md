# Desafio 2 — Formulário com Validação (Programa Trilhas)

Página de inscrição do Programa Trilhas construída com **HTML**, **CSS** e **JavaScript** puro, seguindo o [design do Figma](https://www.figma.com/design/UDdhOBV1CdKDK6renT1FCb/Desafio-2---Trilhas-3?node-id=0-1).

## Integrantes da dupla

| Nome | GitHub |
|---|---|
| NOME DO INTEGRANTE 1 | [@usuario1](https://github.com/usuario1) |
| NOME DO INTEGRANTE 2 | [@usuario2](https://github.com/usuario2) |

## Prévia

| Desktop | Validação | Celular |
|---|---|---|
| ![Página no desktop](docs/preview-desktop.png) | ![Mensagens de erro abaixo dos campos](docs/preview-erros.png) | ![Página no celular](docs/preview-celular.png) |

## Como abrir

Não precisa instalar nada nem estar conectado à internet: basta abrir o arquivo `index.html` no navegador. A fonte Poppins já vem dentro do projeto, em `assets/fonts`.

> Se você baixou o projeto em `.zip`, **extraia antes** (botão direito → "Extrair tudo"). Se abrir o `index.html` direto de dentro do zip, o navegador não encontra o CSS, o JS nem as imagens.

## Estrutura

```
desafio-2-trilhas/
├── index.html                    # estrutura da página e do formulário
├── assets/
│   ├── ilustracao.svg            # ilustração exportada do Figma
│   ├── logo-trilhas-inova.svg    # logo exportado do Figma
│   ├── favicon.svg               # ícone da aba do navegador
│   └── fonts/                    # fonte Poppins (400, 500 e 600) + licença
├── docs/                         # imagens de prévia usadas neste README
├── css/style.css                 # estilos, estados de erro e responsividade
└── js/script.js                  # validação e máscaras
```

## Fidelidade ao Figma

Todos os valores vieram do Style Guide e do frame "Formulário" do Figma:

- **Fonte:** Poppins (títulos 600, textos 400, botões 500).
- **Cores:** azul `#2135A6`, laranja `#E43A12` / `#F3541C` / `#F67841`, textos `#292524` / `#57534E` / `#8F8881`, borda `#D6D3D1` e erro `#DC2626`.
- **Layout:** coluna do formulário com 656px e padding de 64px; painel azul com a ilustração e o logo do lado direito, fixo na tela enquanto o formulário rola.
- **Campos:** 48px de altura, raio de 8px, borda de 1px. No erro, a borda fica com 2px em vermelho e a mensagem aparece logo abaixo, como no exemplo do campo E-mail do Figma.
- **Espaçamentos:** 4px entre label, campo e erro; 24px entre os campos; 48px entre os blocos.

## Campos validados

| Campo | Regras | Mensagens de erro |
|---|---|---|
| **Nome completo** | obrigatório; apenas letras; nome e sobrenome | "Preencha o seu nome completo", "O nome deve conter apenas letras", "Insira seu nome e sobrenome" |
| **CPF** | obrigatório; 11 números; dígitos verificadores válidos | "Preencha o seu CPF", "O CPF deve ter 11 números", "Insira um CPF válido" |
| **E-mail** | obrigatório; formato `nome@dominio.com` | "Preencha o seu e-mail", "Insira um e-mail válido" |
| **Telefone** | obrigatório; DDD + 8 números (fixo) ou DDD + 9 números começando com 9 (celular) | "Preencha o seu telefone", "Insira um número de telefone válido" |

### Como a validação funciona

- A mensagem de erro aparece **logo abaixo do campo**, e a borda do campo fica vermelha.
- O campo é validado quando a pessoa **sai dele**. Se ele já estiver com erro, a validação também roda **enquanto a pessoa corrige**, e o erro some assim que o valor fica certo.
- Ao clicar em **Fazer inscrição**, os quatro campos são conferidos de uma vez, aparece um aviso com o total de erros e o cursor vai para o primeiro campo errado.
- **Cancelar** limpa o formulário e os erros.
- CPF e telefone recebem máscara automática enquanto a pessoa digita.

### Acessibilidade

- Cada campo tem `label`. A mensagem de erro fica ligada ao campo por `aria-describedby` e é lida por leitores de tela (`aria-live`).
- Campos com erro recebem `aria-invalid="true"`.
- A página funciona só com o teclado, e o foco fica visível.

## Responsividade

- **Desktop:** duas colunas, como no Figma.
- **Tablet e celular (até 768px):** a ilustração vai para o topo e o formulário ocupa a largura toda.
- **Celular pequeno (até 480px):** os botões ficam empilhados.
